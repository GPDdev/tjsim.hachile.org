import { t } from './i18n.js';
import { activities, contests, courses, endings, events, friends, majors, stats, terms } from './campus.js';
import {
  availableActivities, backupCourses, contestChance, contestList, core, coreCredits,
  eligibility, estimate, examOptions, gradePoint, loadCredits, meeting, offerings,
  plans, requiredCredits, rushWidth, turnsPerTerm, waitlistChance
} from './game.js';

const sprites = 'play book cup mute audio full shrink home heart flask people tea case pen star cap lock die save'.split(' ');

export function icon(id) {
  const position = sprites.indexOf(id) * 100 / (sprites.length - 1);
  return `<i class="sprite" aria-hidden="true" style="background-position:${position}% center"></i>`;
}

export function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function avatar(id) {
  return `<span class="portrait" aria-hidden="true" style="background-position:${(id % 3) * 50}% ${id < 3 ? 0 : 100}%"></span>`;
}

export function button(label, act, sprite = '', kind = '', value = '', extra = '') {
  return `<button type="button" class="pixel ${kind}" data-act="${act}" data-value="${value}" ${extra}>
    ${sprite ? icon(sprite) : ''}<span>${label}</span></button>`;
}

export function utility(label, act, sprite) {
  const art = act === 'guide' ? '<span class="help" aria-hidden="true">?</span>' : icon(sprite);
  return `<button class="pixel square" type="button" data-act="${act}" aria-label="${label}" title="${label}">${art}</button>`;
}

export function menu(save) {
  const underway = save && save.phase !== 'ending';
  return `${underway ? button(t('继续游戏'), 'continue', 'play', 'gold main-play') : button(t('开始游戏'), 'new', 'play', 'gold main-play')}
    <div class="submenu">
      ${underway ? button(t('新游戏'), 'new', 'pen') : button(t('游戏指南'), 'guide', 'book')}
      ${button(t('结局图鉴'), 'collection', 'cup')}
    </div>${underway ? `<p class="resume">${escapeText(save.name)} / ${t(terms[save.term])} / ${t('已自动存档')}</p>` : ''}`;
}

export function panel(title, content, sprite = 'book') {
  return `<div class="window-head"><h2 id="modal-title">${icon(sprite)}${title}</h2>
    <button class="close" aria-label="${t('关闭')}" data-act="close" type="button">×</button></div>
    <div class="window-body">${content}</div>`;
}

export function guide() {
  return panel(t('游戏指南'), `<div class="guide">
    <p>${t('本游戏由学生独立制作，部分插图由 AI 生成。课程、成绩和升学规则为虚构设定，请以校方通知为准。浏览器保存进度，清除站点数据会移除本机存档。')}</p>
    <h3>${t('一张校园卡，八个学期')}</h3>
    <p>${t('每学期开学选 1 到 2 门选修课。必修课每学期 15 学分，毕业需要 144 学分，平均每学期至少再修 3 学分。')}</p>
    <h3>${t('热门课怎么抢？')}</h3>
    <p>${t('白色指针进入绿色区域时，点击「抢课」或按空格。也可以直接抽签。没抢到的课可以免费补选。')}</p>
    <h3>${t('四次行动，怎么安排？')}</h3>
    <p>${t('每学期有 4 次行动，校园事件不消耗次数。学业每学期重置，科研、实践和人缘会积累。压力超过 42 会影响考试，放松和社团活动都能减压。')}</p>
    <h3>${t('考试与保研')}</h3>
    <p>${t('综合成绩 90 分及以上计 4.00，60 分计 1.00，低于 60 分扣 4 学分并需要补修。大三下结算后，满足绩点 3.50、108 学分、无待补修，且科研达 45 或获奖 2 次，即可选择保研。')}</p>
    <h3>${t('相遇与毕业')}</h3>
    <p>${t('同一位同学的好感达到 60 后可表白。大四的去向和四年经历会共同决定毕业结局。图鉴里能查看每种结局的提示。')}</p>
    <p class="note">${t('游戏自动保存在当前浏览器。角色、课程、分数与推免规则均为游戏设定，本作由玩家独立制作。')}</p>
  </div>`);
}

export function collection(unlocked, canReview) {
  const rows = endings.map((end, i) => {
    const found = unlocked.includes(end.id);
    return `<details class="collectible ${found ? 'found' : ''}">
      <summary>${icon(found ? 'cup' : 'lock')}<span><small>NO. ${String(i + 1).padStart(2, '0')}</small>
      <strong>${found ? t(end.title) : t('未解锁')}</strong></span></summary>
      <p>${found ? t(end.story) : t(end.hint)}</p></details>`;
  }).join('');
  return panel(`${t('结局图鉴')}　${unlocked.length}/${endings.length}`, `<p class="hint">${t('点击查看结局或解锁条件。满足多个自由结局时，按图鉴顺序优先解锁。')}</p><div class="collection">${rows}</div>
    ${canReview ? `<button class="text-button" data-act="continue">${t('回看上一局的毕业纪念卡')}</button>` : ''}`, 'cup');
}

export function registration(name, existing) {
  const faces = [0, 1].map(id => `<label class="face-option"><input type="radio" name="portrait" value="${id}" ${id === 0 ? 'checked' : ''} aria-label="${t('头像')} ${id + 1}">${avatar(id)}</label>`).join('');
  const options = majors.map((m, id) => `<label class="option"><input type="radio" name="major" value="${id}" ${id === 0 ? 'checked' : ''}>
    <strong>${t(m.name)}</strong><small>${effectText(m.bonus)}</small></label>`).join('');
  return panel(t('新生报到'), `<form id="registration">
    <p class="welcome">${t('九月，你拖着行李来到四平路 1239 号。')}<br>${t('先来领取你的第一张校园卡吧！')}</p>
    <div class="registration-row">
      <fieldset class="faces"><legend>${t('选择头像')}</legend><div>${faces}</div></fieldset>
      <label class="name-field" for="nickname">${t('姓名或昵称')}<span><input id="nickname" required maxlength="16" autocomplete="off" name="nickname" value="${escapeText(name)}" placeholder="${t('写下你的名字')}">${utility(t('随机名字'), 'roll', 'die')}</span></label>
    </div>
    <fieldset><legend>${t('专业方向')}</legend><div class="majors">${options}</div></fieldset>
    ${existing ? `<p class="warning">${t('领取新校园卡会替换当前进度，已解锁的结局会保留。')}</p>` : ''}
    <button class="pixel gold wide" type="submit">${icon('cap')}${t('领取校园卡')}</button>
  </form>`, 'cap');
}

function effectText(effect) {
  return Object.entries(effect).map(([key, number]) => `${t(stats[key])}${number > 0 ? '+' : ''}${number}`).join('　');
}

function effects(effect) {
  return Object.entries(effect).map(([key, number]) => {
    const good = key === 'stress' ? number < 0 : number > 0;
    return `<span class="${good ? 'plus' : 'minus'}">${t(stats[key])} ${number > 0 ? '+' : ''}${number}</span>`;
  }).join('');
}

function metrics(s) {
  return `<div class="metrics">
    <div><b>${s.reports.length ? gradePoint(s).toFixed(2) : '—'}</b><small>${t('绩点')}</small></div>
    <div><b>${s.credits}<small>/${requiredCredits}</small></b><small>${t('学分')}</small></div>
    <div><b>${s.awards.length}</b><small>${t('获奖')}</small></div>
  </div>`;
}

function profile(s) {
  const bars = Object.entries(stats).map(([key, label]) => `<div class="stat ${key}">
    <span>${t(label)}</span><div class="track"><i style="width:${s[key]}%"></i></div><b>${s[key]}</b></div>`).join('');
  const target = plans(s).find(plan => plan.id === s.plan);
  let goal = t('推免进度') + ' ' + eligibility(s).filter(([, yes]) => yes).length + '/3';
  if (target) goal = t(target.name) + (target.id === 'exam' ? ` ${s.prep}/3` : '');
  return `<aside class="card profile">
    <div class="personal">${avatar(s.portrait)}<div><strong>${escapeText(s.name)}</strong><span>${t(majors[s.major].name)}</span></div></div>
    ${metrics(s)}
    <div class="bars">${bars}</div>
    ${s.partner !== -1 ? `<div class="bond">${icon('heart')} ${t('恋人')} / ${t(friends[s.partner].name)}</div>` : ''}
    ${s.failures ? `<div class="warning">${t('待补修')} ${s.failures}</div>` : ''}
    ${button(goal, 'records', 'cap', 'wide goal')}
  </aside>`;
}

function heading(title, sprite, detail = '') {
  return `<div class="heading"><h2>${icon(sprite)}${title}</h2>${detail ? `<span>${detail}</span>` : ''}</div>`;
}

function courseChoice(s) {
  const rows = offerings(s).map(id => {
    const course = courses[id];
    const selected = s.selected.includes(id);
    const disabled = !selected && s.selected.length === 2;
    return `<button class="row course" data-act="toggle" data-value="${id}" aria-pressed="${selected}" ${disabled ? 'disabled' : ''}>
      <span class="tick"></span><span><strong>${t(course.name)}</strong>${course.hot ? `<em class="hot">${t('抢课')}</em>` : ''}</span>
      <small>${effectText(course.effect)}</small><b>${course.credits} ${t('学分')}</b></button>`;
  }).join('');
  const hot = s.selected.filter(id => courses[id].hot).length;
  return `${heading(t('学期选课'), 'book', `${t('已选')} ${s.selected.length} / 2`)}
    <p class="hint">${t('必修包含《{0}》等 {1} 学分。再选 1 到 2 门，建议每学期至少修满 18 学分。',core(s),coreCredits)}</p>
    <div class="options">${rows}</div>
    <div class="bar"><b>${t('预计 {0} 学分', loadCredits(s.selected))}</b>
      ${button(hot ? t('进入抢课') : t('确认课表'), 'submit', '', 'gold', '', s.selected.length ? '' : 'disabled')}</div>`;
}

function rush(s) {
  const current = courses[s.queue[0]];
  return `${heading(t('热门课抢选'), 'star', t('剩余 {0}', s.queue.length))}
    <div class="rush-game">
      <h3>${t(current.name)}</h3><p>${current.credits} ${t('学分')}　${effectText(current.effect)}</p>
      <div class="gauge" aria-label="${t('抢课进度条')}">
        <i class="zone" style="left:${s.rushCenter - rushWidth / 2}%; width:${rushWidth}%"></i><i class="cursor"></i>
      </div>
      <p class="hint">${t('指针进入绿色区域时，点击抢课或按空格键。')}</p>
      ${button(t('抢课！'), 'tap', 'play', 'gold rush-button')}
      <button class="text-button" data-act="lottery">${t('改用候补抽签（{0}% 成功率）', Math.round(waitlistChance * 100))}</button>
    </div>`;
}

function fallback(s) {
  const choices = backupCourses.filter(i => !s.enrolled.includes(i)).map(id =>
    `<button class="row" data-act="backup" data-value="${id}"><strong>${t(courses[id].name)}</strong>
       <small>${effectText(courses[id].effect)}</small><b>${t('补选 2 学分')}</b></button>`).join('');
  return `${heading(t('补选课程'), 'book')}
    <p class="story">${t('《{0}》的名额已经抢光了。以下课程还有空位，选一门补上吧。', courses[s.queue[0]].name)}</p>
    <div class="options">${choices}</div>`;
}

function latest(s) {
  const entry = s.journal.at(-1);
  return `<div class="latest" role="status"><strong>${t(entry.title)}</strong><p>${t(entry.text)}</p><div class="changes">${effects(entry.delta)}</div></div>`;
}

function life(s) {
  const actions = availableActivities(s).map(id => {
    const data = activities[id];
    let name, sprite, detail;
    if (id === 'date') {
      name = s.partner === -1 ? t('心动邀约') : t('恋人时光');
      sprite = 'heart';
      detail = s.partner === -1 ? t('相识、约会、表白') : t('与{0}见面',friends[s.partner].name);
    } else if (id === 'contest') {
      name = t('参加竞赛');
      sprite = 'cup';
      detail = t('可参加 {0} 项',3 - s.participated.length);
    } else {
      name = t(data.name);
      sprite = data.icon;
      detail = effectText(data.effect);
    }
    return `<button class="row action" data-act="${id}" ${id === 'contest' && s.participated.length === 3 ? 'disabled' : ''}>
      ${icon(sprite)}<span><strong>${name}</strong><small>${detail}</small></span></button>`;
  }).join('');
  return `${heading(t('校园生活'), 'cap', `${t('剩余行动')} ${s.turns} / ${turnsPerTerm}`)}
    ${latest(s)}
    <div class="actions">${actions}</div>
    <p class="footnote">${s.stress > 42 ? t('压力偏高，会影响期末成绩。试试放松一下。') : t('每项活动消耗 1 次行动，行动用完后进入期末。')}</p>`;
}

export function competitions(s) {
  const choices = contestList(s).map(id => {
    const contest = contests[id];
    const joined = s.participated.includes(id);
    const [primary, secondary] = contest.skills;
    return `<button class="row" data-act="compete" data-value="${id}" ${joined ? 'disabled' : ''}>
      <span><strong>${t(contest.name)}</strong><small>${t('主要看{0}，其次看{1}', stats[primary], stats[secondary])}</small></span>
      <b>${joined ? t('已参赛') : t('获奖率 {0}%',contestChance(s, id))}</b></button>`;
  }).join('');
  return panel(t('报名竞赛'), `<p class="hint">${t('每次参赛消耗 1 次行动，增加 12 压力，同时锻炼两项能力。得奖会计入推免评选。')}</p><div class="options">${choices}</div>`, 'cup');
}

export function classmates(s) {
  const choices = friends.map((person, id) => `<button class="row" data-act="meet" data-value="${id}">
    ${avatar(person.avatar)}<span><strong>${t(person.name)}</strong><small>${t(person.hobby)}</small></span>
    <b class="pink">${t('好感')} ${s.affection[id]}</b></button>`).join('');
  return panel(t('心动邀约'), `<p class="hint">${t('和同学相处能提升好感。达到 60 后，再次见面就可以表白。')}</p><div class="options">${choices}</div>`, 'heart');
}

export function dateScene(s, id) {
  const person = friends[id];
  const isPartner = s.partner === id;
  const confess = !isPartner && s.affection[id] >= 60;
  const info = meeting(s, id);
  const actions = button(t(info.action), confess ? 'confess' : 'spend', 'heart', 'gold wide', id);
  return panel(t(person.name), `<div class="scene night"><div>${avatar(person.avatar)}</div></div>
    <div class="bar"><b>${t(person.hobby)}</b><b class="pink">${t('好感')} ${s.affection[id]} / 100</b></div>
    <p class="story">${t(info.story)}</p><p class="hint">${t('见面消耗 1 次行动。')}</p>${actions}
    ${isPartner ? `<button class="text-button" data-act="breakup" data-value="${id}">${t('谈谈分开的事')}</button>` : ''}
    ${confess ? `<button class="text-button" data-act="spend" data-value="${id}">${t('再做一阵子朋友')}</button>` : ''}`, 'heart');
}

function eventView(s) {
  const event = events[s.event];
  const choices = event.choices.map(([name, effect], id) => `<button class="row" data-act="choice" data-value="${id}">
      <strong>${t(name)}</strong><span class="changes">${effects(effect)}</span></button>`).join('');
  return `${heading(t('校园偶遇'), 'star', t('不消耗行动'))}
    ${latest(s)}<h3 class="story-title">${t(event.title)}</h3>
    <p class="story">${t(event.text)}</p><div class="options">${choices}</div>`;
}

function exam(s) {
  const choices = examOptions(s).map((option, id) => {
    const expected = estimate(s, option);
    const lower = Math.min(100, expected - 3);
    const upper = Math.min(100, expected + 3);
    return `<button class="row" data-act="exam" data-value="${id}"><strong>${t(option.label)}</strong>
      <span class="changes">${effects({ stress: option.stress })}</span><b>${t('预计 {0}–{1} 分',lower,upper)}</b></button>`;
  }).join('');
  return `${heading(s.term === 7 ? t('毕业答辩') : t('期末考试'), 'pen')}
    ${latest(s)}
    <p class="story">${s.term === 7 ? t('最后一次走进答辩教室。科研与实践也会为你的表现加分。') : t('考前最后一晚，你打算怎么过？')} ${t('学业越高，基础分越高。压力超过 42 分会影响发挥。')}</p>
    <div class="options">${choices}</div>`;
}

function report(s) {
  const current = s.reports.at(-1);
  const name = s.term === 7 ? t('查看结局') : s.term === 5 ? t('推免与去向') : t('进入{0}',terms[s.term + 1]);
  return `${heading(t('学期成绩单'), 'book', t(terms[s.term]))}
    <div class="score"><b>${current.score}</b> / 100 <span>${t('学期绩点')} ${current.gp.toFixed(2)}</span></div>
    <div class="transcript"><div><span>${t('必修课')} / ${t(current.core)}</span><b>${coreCredits} ${t('学分')}</b></div>
      ${current.courses.map(id => `<div><span>${t(courses[id].name)}</span><b>${courses[id].credits} ${t('学分')}</b></div>`).join('')}
      ${current.score < 60 ? `<p class="warning">${t('本学期有一门课程未通过，扣除 4 学分。请在之后的学期安排补修。')}</p>` : ''}
      <div><strong>${t('本学期实得')}</strong><strong>${current.earned} ${t('学分')}</strong></div>
    </div>
    <p class="hint">${t('累计绩点 {0}，共修得 {1} 学分。',gradePoint(s).toFixed(2),s.credits)} ${s.term < 7 ? t('假期将减少 32 点压力。') : ''}</p>
    ${button(name, 'next', 'play', 'gold wide')}`;
}

function requirements(s) {
  return `<ul class="checklist">${eligibility(s).map(([label, met]) =>
    `<li class="${met ? 'met' : ''}">${met ? '✓' : '□'}　${t(label)}</li>`).join('')}</ul>`;
}

function direction(s) {
  return `${heading(t('推免与毕业去向'), 'cap')}
    ${requirements(s)}
    <p class="hint">${t('选择一条大四路线。推免录取后仍需修满毕业学分。其他路线若未达标，将根据校园经历结算。')}</p>
    <div class="actions plans">${plans(s).map(item => `<button class="row" data-act="plan" data-value="${item.id}" ${item.available === false ? 'disabled' : ''}>
    <span><strong>${t(item.name)}</strong><small>${t(item.needs)}</small></span></button>`).join('')}</div>`;
}

export function records(s) {
  const target = plans(s).find(p => p.id === s.plan);
  const classes = s.enrolled.map(id => courses[id].name);
  const transcript = s.reports.map((r, i) => `<div><span>${t(terms[i])}　${r.score} / 100</span><b>${r.gp.toFixed(2)} GPA　${r.earned} ${t('学分')}</b></div>`).join('');
  const wins = s.awards.map(a => `<li>${t(terms[a.term])}　${t(a.name)} / ${t(a.prize)}</li>`).join('');
  const entries = [...s.journal].reverse().map(entry => `<li><small>${t(terms[entry.term])}</small><strong>${t(entry.title)}</strong><p>${t(entry.text)}</p></li>`).join('');
  const requirementsView = target ? `<p>${t(target.name)} / ${t(target.needs)}${target.id === 'exam' ? ` (${s.prep}/3)` : ''}</p>` : requirements(s);
  return panel(t('我的档案'), `<div class="records">${metrics(s)}
    <h3>${target ? t('毕业去向') : t('推免条件（大三下评定）')}</h3>${requirementsView}
    <h3>${t('本学期课表')}</h3><p>${t('必修课')} / ${t(core(s))}${classes.length ? ' + ' + classes.map(c => t(c)).join(', ') : ''}</p>
    <h3>${t('成绩与奖项')}</h3><div class="transcript">${transcript || t('暂无期末成绩')}</div><ul>${wins}</ul>
    <h3>${t('校园手记')}</h3><ol class="journal">${entries}</ol>
    </div>`, 'book');
}

function graduation(s) {
  const ending = endings.find(item => item.id === s.ending);
  const dedication = s.partner >= 0 ? friends[s.partner].farewell : '';
  return `<section class="card diploma">
    <div class="graduate-art"></div>
    <div class="conclusion">
      <small>${t('结局')} ${String(endings.indexOf(ending) + 1).padStart(2, '0')} / ${endings.length}　${escapeText(s.name)}　${t(majors[s.major].name)}</small>
      <h2>${t(ending.title)}</h2><p>${t(ending.story)}</p>
      ${dedication ? `<p class="pink">${t(dedication)}</p>` : ''}
      ${metrics(s)}
      <div class="bar">${button(t('结局图鉴'), 'collection', 'cup')}${button(t('保存纪念卡'), 'download', 'save', 'gold')}</div>
      <button class="text-button" data-act="home">${t('回到标题画面')}</button>
    </div></section>`;
}

export function gameView(s) {
  const screens = { life, courses: courseChoice, rush, miss: fallback, event: eventView, report, exam, plan: direction };
  const season = s.term % 2 ? t('春季学期') : t('秋季学期');
  const content = s.phase === 'ending'
    ? graduation(s)
    : `<div class="desk">${profile(s)}<section class="card board">${screens[s.phase](s)}</section></div>`;
  return `<div class="game">
    <header class="hud">${utility(t('回到标题画面'), 'home', 'home')}
      <div class="semester"><strong>${s.phase === 'ending' ? t('毕业季') : t(terms[s.term])}</strong><span>${season}</span>
        <div class="timeline" aria-label="${t('第 {0} 学期', s.term + 1)}">${terms.map((_, i) => `<i class="${i <= s.term ? 'filled' : ''}"></i>`).join('')}</div>
      </div>
      ${utility(t('我的档案'), 'records', 'book')}
    </header>${content}</div>`;
}
