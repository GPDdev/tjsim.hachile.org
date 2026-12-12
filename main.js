import { endings, friends, majors } from './campus.js';
import { enroll, gradePoint, readableSave, step } from './game.js';
import { button, classmates, collection, competitions, dateScene, gameView, guide, menu,
  panel, records, registration, utility } from './views.js';
import { chime, toggleMusic } from './sound.js';

const app = document.querySelector('#app');
const splash = app.innerHTML;
const popup = document.querySelector('#popup');
const utilities = document.querySelector('.utilities');
const toast = document.querySelector('.toast');
const saveKey = 'tjsim:game:v1';
const names = ['许知行', '江小满', '季星河', '沈一舟', '宋晚晴', '顾南乔', '陈向阳', '苏晓桐'];
let game = null;
let atTitle = true;
let unlocked = [];
let audioOn = false;
let canSave = true;
let toastTimer;
let animation;
let needle = 0;

function notify(text) {
  toast.textContent = text;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (Array.isArray(data?.unlocked)) {
      unlocked = endings.filter(e => data.unlocked.includes(e.id)).map(e => e.id);
    }
    game = readableSave(data?.game) ? data.game : null;
  } catch {
    notify('未能读取存档，可以开始新游戏。');
  }
}

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify({ game, unlocked }));
    canSave = true;
  } catch {
    canSave = false;
    notify('无法写入浏览器存档，请保持本页打开。');
  }
}

function renderUtilities() {
  const help = (!atTitle || (game && game.phase !== 'ending')) ? utility('游戏指南', 'guide') : '';
  const sound = utility(audioOn ? '关闭音乐' : '开启音乐', 'music', audioOn ? 'audio' : 'mute');
  const fullscreen = document.fullscreenElement ? utility('退出全屏', 'fullscreen', 'shrink') : utility('全屏', 'fullscreen', 'full');
  utilities.innerHTML = help + sound + (document.fullscreenEnabled ? fullscreen : '');
  utilities.querySelector('[data-act="music"]').setAttribute('aria-pressed', String(audioOn));
}

function titleScreen() {
  cancelAnimationFrame(animation);
  atTitle = true;
  document.body.className = 'at-title';
  document.body.dataset.scene = 'gate';
  app.innerHTML = splash;
  app.querySelector('.main-menu').innerHTML = menu(game);
  if (!canSave) {
    const resume = app.querySelector('.resume');
    if (resume) resume.textContent = '本局仅在当前页面中保留';
  }
  renderUtilities();
  window.scrollTo(0, 0);
}

function modal(markup) {
  popup.innerHTML = markup;
  if (!popup.open) popup.showModal();
  popup.querySelector('.window-body').scrollTop = 0;
  popup.querySelector('.close').focus({ preventScroll: true });
}

function randomName(previous) {
  const choices = names.filter(n => n !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}

function animateRush() {
  const cursor = app.querySelector('.cursor');
  const started = performance.now();
  const period = matchMedia('(prefers-reduced-motion: reduce)').matches ? 3600 : 1550;
  function tick(now) {
    const fraction = ((now - started) % (period * 2)) / period;
    needle = 100 * (1 - Math.abs(1 - fraction));
    cursor.style.left = needle + '%';
    animation = requestAnimationFrame(tick);
  }
  tick(started);
}

function play(keepPosition = false) {
  cancelAnimationFrame(animation);
  atTitle = false;
  document.body.className = 'playing';
  const scenes = { courses: 'library', rush: 'library', miss: 'library', exam: 'library', plan: 'night', ending: 'summer' };
  document.body.dataset.scene = scenes[game.phase] || (game.term % 2 ? 'spring' : 'autumn');
  app.innerHTML = gameView(game);
  if (!canSave) app.querySelector('.game').insertAdjacentHTML('afterbegin', '<p class="temporary">当前浏览器无法保存，请保持本页打开</p>');
  renderUtilities();
  if (!keepPosition) window.scrollTo(0, 0);
  if (game.phase === 'rush') animateRush();
}

function advance(action, value) {
  const before = game;
  game = step(game, action, value);
  if (game.ending && !unlocked.includes(game.ending)) unlocked.push(game.ending);
  save();
  play(action === 'toggle');
  if (before.phase === 'rush') {
    const won = game.phase !== 'miss';
    notify(won ? '抢课成功，已加入课表！' : '名额已满，快去补选吧！');
    if (won) chime(true);
  }
  if (game.awards.length > before.awards.length || game.phase === 'ending' || action === 'confess') chime(true);
}

async function poster() {
  const s = game;
  const image = new Image();
  image.src = 'assets/summer.webp';
  await image.decode();
  await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 960;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff5dc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, 1080, 608);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#203157';
  ctx.font = '48px Ark, sans-serif';
  ctx.fillText(endings.find(e => e.id === s.ending).title, 540, 696, 980);
  ctx.font = '32px sans-serif';
  ctx.fillText(`${s.name}　/　${majors[s.major].name}`, 540, 765, 990);
  ctx.fillText(`绩点 ${gradePoint(s).toFixed(2)}　　学分 ${s.credits}　　竞赛获奖 ${s.awards.length} 次`, 540, 824);
  ctx.font = '24px Ark, sans-serif';
  ctx.fillStyle = '#45618a';
  ctx.fillText('同济大学模拟器　/　tjsim.hachile.org', 540, 909);
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = '同济四年-纪念卡.png';
  link.click();
}

const dialogs = {
  new: () => registration(randomName(), game && game.phase !== 'ending'),
  guide,
  collection: () => collection(unlocked, atTitle && game?.phase === 'ending'),
  records: () => records(game),
  contest: () => competitions(game),
  date: () => game.partner < 0 ? classmates(game) : dateScene(game, game.partner),
  meet: id => dateScene(game, id),
  breakup: id => panel('好好告别', `<p class="story">要和${friends[id].name}分开吗？这次交谈会消耗 1 次行动，之后你们仍是朋友。</p>
    <div class="bar">${button('再想想', 'close')}${button('决定分开', 'part', '', 'gold', id)}</div>`, 'heart')
};

async function handleAction(target) {
  const action = target.dataset.act;
  const value = action === 'plan' ? target.dataset.value : Number(target.dataset.value);
  chime();
  if (Object.hasOwn(dialogs, action)) {
    modal(dialogs[action](value));
    return;
  }
  switch (action) {
    case 'music':
      audioOn = toggleMusic();
      renderUtilities();
      chime();
      return;
    case 'fullscreen':
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      return;
    case 'close':
      popup.close();
      return;
    case 'roll': {
      const field = popup.querySelector('#nickname');
      field.value = randomName(field.value);
      field.setCustomValidity('');
      return;
    }
    case 'continue':
      if (popup.open) popup.close();
      play();
      return;
    case 'home':
      titleScreen();
      return;
    case 'download':
      await poster();
      return;
  }
  if (popup.open) popup.close();
  const gameAction = { spend: 'date', compete: 'contest' }[action] || action;
  advance(gameAction, action === 'tap' ? needle : value);
}

document.addEventListener('click', event => {
  const target = event.target.closest('button[data-act]');
  if (!target || target.disabled || !target.isConnected) return;
  handleAction(target).catch(error => {
    console.error(error);
    notify('操作未完成，请再试一次。');
  });
});

popup.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  const name = form.elements.nickname;
  if (!name.value.trim()) {
    name.setCustomValidity('请填写昵称');
    name.reportValidity();
    return;
  }
  game = enroll(name.value, Number(form.elements.portrait.value), Number(form.elements.major.value));
  save();
  popup.close();
  chime(true);
  play();
});
popup.addEventListener('input', event => {
  if (event.target.name === 'nickname') event.target.setCustomValidity('');
});

document.addEventListener('keydown', event => {
  if (popup.open) return;
  if (!atTitle && game.phase === 'rush' && event.code === 'Space') {
    event.preventDefault();
    if (!event.repeat) advance('tap', needle);
  }
});
document.addEventListener('fullscreenchange', renderUtilities);
window.addEventListener('storage', event => {
  if (event.key !== saveKey) return;
  popup.close();
  load();
  titleScreen();
  notify('已同步其他标签页的进度。');
});

const leaves = document.querySelector('.leaves');
for (let i = 0; i < 14; i++) {
  const leaf = document.createElement('i');
  leaf.style.left = (i * 37) % 110 - 10 + '%';
  leaf.style.animationDelay = -(i * 3.29) + 's';
  leaf.style.animationDuration = 10 + i % 7 + 's';
  leaves.append(leaf);
}
load();
titleScreen();
