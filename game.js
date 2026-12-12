import { activities, courses, contests, endings, events, friends, majors, stats, terms } from './campus.js';

export const requiredCredits = 144;
export const turnsPerTerm = 4;
export const coreCredits = 15;
export const backupCourses = [17, 18];
export const waitlistChance = 0.6;
export const rushWidth = 30;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const pick = (list, random) => list[Math.floor(random() * list.length)];

function requireChoice(condition) {
  if (!condition) throw new Error('这个选项现在不可用。');
}

function log(s, title, text, effect = {}) {
  const delta = {};
  for (const [key, amount] of Object.entries(effect)) {
    const before = s[key];
    s[key] = clamp(before + amount, 0, 100);
    if (s[key] !== before) delta[key] = s[key] - before;
  }
  s.journal.push({ term: s.term, title, text, delta });
}

function nextTerm(s, random) {
  s.phase = 'courses';
  s.study = 24;
  s.stress = Math.max(0, s.stress - 32);
  s.turns = turnsPerTerm;
  s.eventAt = 1 + Math.floor(random() * 3);
  s.selected = [];
  s.enrolled = [];
  s.queue = [];
  s.participated = [];
  s.event = null;
  s.rushCenter = 0;
}

export function enroll(name, portrait, major, random = Math.random) {
  name = name.trim();
  requireChoice(name && name.length <= 16 && [0, 1].includes(portrait) && majors[major]);
  const s = {
    name, portrait, major, term: 0, credits: 0, failures: 0, prep: 0,
    plan: '', ending: '', research: 0, practice: 0, social: 0, stress: 0,
    affection: friends.map(() => 0), partner: -1, dates: 0,
    journal: [], reports: [], awards: [], seenEvents: []
  };
  nextTerm(s, random);
  log(s, '新生报到', '拖着行李穿过校门，你收到了第一张同济校园卡。', majors[major].bonus);
  return s;
}

export function gradePoint(s) {
  if (!s.reports.length) return 0;
  const points = s.reports.reduce((sum, report) => sum + report.gp * report.load, 0);
  const credits = s.reports.reduce((sum, report) => sum + report.load, 0);
  return Number((points / credits).toFixed(2));
}

export function core(s) {
  const subject = majors[s.major].course;
  return ['高等数学', '大学英语', ['{0}基础', subject], ['{0}专题', subject], '跨学科项目',
    '专业综合实践', '毕业设计开题', '毕业设计与答辩'][s.term];
}

export function offerings(s) {
  const base = s.term * 2;
  return [base % 9, (base + 1) % 9, (base + 2) % 9, 9 + s.term, 9 + (s.term + 3) % 8];
}

export function loadCredits(ids) {
  return ids.reduce((sum, id) => sum + courses[id].credits, coreCredits);
}

function startRushOrLife(s, random) {
  if (s.queue.length) {
    s.phase = 'rush';
    s.rushCenter = 28 + Math.floor(random() * 45);
    return;
  }
  s.phase = 'life';
  const effects = {};
  for (const id of s.enrolled) {
    for (const [key, value] of Object.entries(courses[id].effect)) {
      effects[key] = (effects[key] || 0) + value;
    }
  }
  const names = s.enrolled.map(id => courses[id].name);
  const list = names.length === 2 ? ['{0}、{1}', ...names] : names[0];
  log(s, '课表已确定', ['选修了{0}，本学期共 {1} 学分。{2}', list, loadCredits(s.enrolled),
    s.term === 0 ? '新学期开始了！选一项活动试试吧。' : ''], effects);
}

export function contestList(s) {
  return [0, 1, 2].map(i => (s.term + i * 2) % contests.length);
}

export function contestChance(s, id) {
  const [first, second] = contests[id].skills;
  const pressure = Math.max(0, s.stress - 60) / 2;
  return Math.round(clamp(20 + s[first] * 0.65 + s[second] * 0.35 - pressure, 10, 95));
}

function compete(s, id, random) {
  requireChoice(contestList(s).includes(id) && !s.participated.includes(id));
  const contest = contests[id];
  const chance = contestChance(s, id);
  const score = random() * 100;
  s.participated.push(id);
  let result = '没能获奖，但学到了不少新招。';
  if (score < chance) {
    const prize = score < chance * 0.2 ? '一等奖' : score < chance * 0.55 ? '二等奖' : '三等奖';
    s.awards.push({ term: s.term, name: contest.name, prize });
    result = ['你们拿到了{0}！', prize];
  }
  const [first, second] = contest.skills;
  log(s, contest.name, ['{0}{1}', contest.story, result], { [first]: 8, [second]: 5, stress: 12 });
}

export function meeting(s, id) {
  const person = friends[id];
  const bond = s.affection[id];
  if (s.partner === id) {
    return { story: person.together[s.dates % person.together.length], action: '一起度过周末' };
  }
  if (bond >= 60) return { story: person.ask, action: '说出我的心意' };
  return { story: bond ? person.closer : person.meet, action: bond ? '一起散步' : '认识一下' };
}

function date(s, id, kind) {
  requireChoice(friends[id] && (s.partner === -1 || s.partner === id));
  const person = friends[id];
  const current = meeting(s, id);
  if (kind === 'part') {
    requireChoice(s.partner === id);
    s.partner = -1;
    s.dates = 0;
    s.affection[id] = 20;
    log(s, '好好告别', ['你和{0}聊了很久，决定退回朋友的位置。', person.name], { stress: 8 });
    return;
  }
  if (kind === 'confess') {
    requireChoice(s.partner === -1 && s.affection[id] >= 60);
    s.partner = id;
    s.affection[id] = 80;
    log(s, ['和{0}在一起了', person.name], person.yes, { stress: -22, social: 6 });
    return;
  }
  const partner = s.partner === id;
  if (partner) s.dates++;
  const old = s.affection[id];
  s.affection[id] = Math.min(100, old + (partner ? 10 : 30));
  const change = s.affection[id] - old;
  const title = partner ? '约会' : '相遇';
  const story = !partner && old >= 60 ? '今天没有表白，你们又在食堂聊了很久。' : current.story;
  log(s, ['{0} / {1}{2}', title, person.name, change ? [' 好感 +{0}', change] : ''], story, { social: 6, stress: -14 });
}

export function availableActivities(s) {
  const ids = ['study', 'research', 'contest', 'date', 'practice', 'social', 'rest'];
  if (s.failures) ids.push('retake');
  if (s.plan === 'exam') ids.push('prep');
  return ids;
}

function useTurn(s, kind, id, random) {
  requireChoice(s.turns > 0);
  if (kind === 'contest') {
    compete(s, id, random);
  } else if (['date', 'part', 'confess'].includes(kind)) {
    date(s, id, kind);
  } else {
    requireChoice(availableActivities(s).includes(kind));
    const activity = activities[kind];
    let text = pick(activity.stories, random);
    if (kind === 'practice' && s.practice < 20) {
      text = ['你和队友做出了{0}。第一版还有很多问题，但总算迈出了第一步。', majors[s.major].project];
    }
    if (kind === 'retake') {
      s.failures--;
      s.credits += 4;
    }
    if (kind === 'prep') s.prep++;
    log(s, activity.name, text, activity.effect);
  }

  s.turns--;
  if (turnsPerTerm - s.turns === s.eventAt) {
    const pool = events.map((event, i) => i).filter(i => {
      const e = events[i];
      return !s.seenEvents.includes(i) && s.term >= (e.first ?? 0) && s.term <= (e.last ?? 7)
        && (e.season == null || s.term % 2 === e.season)
        && (!e.won || s.awards.length) && (!e.dating || s.partner !== -1);
    });
    if (pool.length) {
      s.event = pick(pool, random);
      s.seenEvents.push(s.event);
      s.phase = 'event';
    }
  }
  if (!s.turns) s.phase = 'exam';
}

export function examOptions(s) {
  const defense = s.term === 7;
  return [
    { label: defense ? '沉着答辩' : '稳扎稳打', extra: 3, stress: -8 },
    { label: defense ? '通宵打磨演示' : '通宵冲刺', extra: 9, stress: 22 },
    { label: defense ? '请同学模拟提问' : '组团复习', extra: Math.min(10, 1 + Math.floor(s.social / 9)), stress: 2 }
  ];
}

export function estimate(s, option) {
  const stress = clamp(s.stress + option.stress, 0, 100);
  const bonus = s.term === 7 ? Math.max(s.research, s.practice) * 0.07 : s.research * 0.04;
  return Math.round(65 + s.study * 0.3 + bonus + option.extra - Math.max(0, stress - 42) * 0.36);
}

function sitExam(s, id, random) {
  const option = examOptions(s)[id];
  requireChoice(option);
  const score = clamp(estimate(s, option) + Math.floor(random() * 7) - 3, 0, 100);
  const load = loadCredits(s.enrolled);
  const earned = score < 60 ? load - 4 : load;
  const gp = score < 60 ? 0 : Math.min(4, (score - 50) / 10);
  s.reports.push({ score, gp, load, earned, courses: [...s.enrolled], core: core(s) });
  s.credits += earned;
  if (score < 60) s.failures++;
  s.phase = 'report';
  log(s, s.term === 7 ? '毕业答辩' : '期末成绩', ['综合成绩 {0} 分，获得 {1} 学分。{2}', score, earned,
    score < 60 ? '有一门 4 学分课程需要补修。' : ''], { stress: option.stress });
}

export function eligibility(s) {
  const gpa = gradePoint(s);
  return [
    ['累计绩点至少 3.50', gpa >= 3.5],
    ['已获 108 学分且无待补修课程', s.credits >= 108 && !s.failures],
    ['科研达到 45 或竞赛获奖 2 次', s.research >= 45 || s.awards.length >= 2]
  ];
}

export function plans(s) {
  const eligible = eligibility(s).every(([, passed]) => passed);
  const summer = eligible && gradePoint(s) >= 3.75 && s.research >= 70 && s.awards.length > 0;
  return [
    { id: 'stay', name: '留校保研', needs: '满足上方全部推免条件', available: eligible },
    { id: 'away', name: '外校推免', needs: '另需绩点 3.75、科研 70、获奖 1 次', available: summer },
    { id: 'exam', name: '考研深造', needs: '大四考研复习 3 次，绩点 3.00' },
    { id: 'job', name: '参加秋招', needs: '毕业时实践达到 60' },
    { id: 'venture', name: '和朋友创业', needs: '毕业时实践和人缘各达 50' },
    { id: 'service', name: '志愿服务', needs: '毕业时人缘达到 60' },
    { id: 'free', name: '自由探索', needs: '让经历决定你的故事' }
  ];
}

export function endingFor(s) {
  if (s.credits < requiredCredits || s.failures) return 'extra';
  if (s.plan === 'stay' || s.plan === 'away') return s.plan;
  if (s.plan === 'exam' && s.prep >= 3 && gradePoint(s) >= 3) return 'exam';
  if (s.plan === 'job' && s.practice >= 60) return 'job';
  if (s.plan === 'venture' && s.practice >= 50 && s.social >= 50) return 'venture';
  if (s.plan === 'service' && s.social >= 60) return 'service';
  if (s.partner !== -1) return 'love';
  if (s.awards.length >= 4) return 'champion';
  if (s.research >= 72) return 'lab';
  if (s.social >= 75) return 'friends';
  return 'summer';
}

function finishTerm(s, random) {
  if (s.term === 7) {
    s.ending = endingFor(s);
    s.phase = 'ending';
  } else if (s.term === 5 && !s.plan) {
    s.phase = 'plan';
  } else {
    s.term++;
    nextTerm(s, random);
  }
}

// Only a complete transition is returned. The caller can persist it as one snapshot.
export function step(previous, action, arg, random = Math.random) {
  const s = structuredClone(previous);
  switch (s.phase) {
    case 'courses': {
      if (action === 'toggle') {
        requireChoice(offerings(s).includes(arg));
        const index = s.selected.indexOf(arg);
        if (index >= 0) s.selected.splice(index, 1);
        else {
          requireChoice(s.selected.length < 2);
          s.selected.push(arg);
        }
        break;
      }
      requireChoice(action === 'submit' && s.selected.length);
      s.enrolled = s.selected.filter(i => !courses[i].hot);
      s.queue = s.selected.filter(i => courses[i].hot);
      startRushOrLife(s, random);
      break;
    }
    case 'rush': {
      requireChoice(action === 'tap' || action === 'lottery');
      const won = action === 'tap' ? Math.abs(arg - s.rushCenter) <= rushWidth / 2 : random() < waitlistChance;
      const course = s.queue[0];
      log(s, won ? '抢课成功' : '名额已满', [won ? '{0}已加入课表。' : '{0}没有抢到，可以补选。', courses[course].name]);
      if (won) {
        s.enrolled.push(s.queue.shift());
        startRushOrLife(s, random);
      } else s.phase = 'miss';
      break;
    }
    case 'miss':
      requireChoice(action === 'backup' && backupCourses.includes(arg) && !s.enrolled.includes(arg));
      s.queue.shift();
      s.enrolled.push(arg);
      startRushOrLife(s, random);
      break;
    case 'life':
      useTurn(s, action, arg, random);
      break;
    case 'event': {
      const e = events[s.event];
      requireChoice(action === 'choice' && e.choices[arg]);
      const [label, effect] = e.choices[arg];
      log(s, e.title, label, effect);
      s.event = null;
      s.phase = 'life';
      break;
    }
    case 'exam':
      requireChoice(action === 'exam');
      sitExam(s, arg, random);
      break;
    case 'report':
      requireChoice(action === 'next');
      finishTerm(s, random);
      break;
    case 'plan': {
      const plan = plans(s).find(item => item.id === arg);
      requireChoice(action === 'plan' && plan && plan.available !== false);
      s.plan = arg;
      log(s, '大四去向', ['{0} / {1}{2}', plan.name, plan.needs, '']);
      finishTerm(s, random);
      break;
    }
    default:
      throw new Error('这一局已经结束。');
  }
  return s;
}

export function readableSave(s) {
  if (!s || !terms[s.term] || !majors[s.major] || typeof s.name !== 'string' || ![0, 1].includes(s.portrait)) return false;
  if (!['courses', 'rush', 'miss', 'life', 'event', 'exam', 'report', 'plan', 'ending'].includes(s.phase)) return false;
  const arrays = ['reports', 'journal', 'awards', 'affection', 'selected', 'queue', 'enrolled', 'participated', 'seenEvents'];
  if (!arrays.every(key => Array.isArray(s[key])) || !s.journal.length) return false;
  if (s.phase === 'event' && !events[s.event]) return false;
  if (['miss', 'rush'].includes(s.phase) && !courses[s.queue[0]]?.hot) return false;
  if (s.phase === 'ending' && !endings.some(e => e.id === s.ending)) return false;
  if (s.phase === 'report' && !s.reports.length) return false;
  return Object.keys(stats).every(key => Number.isFinite(s[key]));
}
