import test from 'node:test';
import assert from 'node:assert/strict';
import { courses, endings, events, stats } from '../campus.js';
import {
  backupCourses, contestList, eligibility, enroll, gradePoint, offerings, plans,
  readableSave, requiredCredits, step, turnsPerTerm
} from '../game.js';
import { gameView, records } from '../views.js';
import { checked } from '../cloud-save.js';

const first = () => 0;
const last = () => 0.99999;
const freshman = () => enroll('小济', 0, 0, first);
const choose = (s, ...ids) => step(ids.reduce((a, id) => step(a, 'toggle', id), s), 'submit', null, first);

test('enrollment and course limits do not mutate the previous save', () => {
  assert.throws(() => enroll('  ', 0, 0));
  const s = freshman();
  assert.throws(() => step(s, 'submit'));
  assert.throws(() => step(s, 'toggle', 17));
  const pair = step(step(s, 'toggle', 0), 'toggle', 1);
  assert.throws(() => step(pair, 'toggle', 2));
  assert.deepEqual(step(pair, 'toggle', 0).selected, [1]);
  assert.deepEqual(s.selected, []);
  assert.equal(readableSave({ ...s, phase: 'rush' }), false);
  assert.equal(readableSave({ ...s, phase: 'event' }), false);
  assert.equal(readableSave({ ...s, journal: [] }), false);
  assert.ok(gameView(enroll('<b>&', 1, 3)).includes('&lt;b&gt;&amp;'));
});

test('a damaged cloud save is rejected before local progress is replaced', () => {
  const game = choose(freshman(),1);
  for (const changes of [
    { partner:100 }, { selected:[99] }, { reports:[{ gp:2 }] },
    { journal:[{ ...game.journal[0],delta:null }] },
    { journal:[{ ...game.journal[0],text:'<b>Invalid</b>' }] }
  ]) assert.throws(() => checked({game:{...game,...changes},unlocked:[]}));
});

test('two popular electives can be won by timing and lottery', () => {
  let s = choose(freshman(), 9, 12);
  assert.equal(s.phase, 'rush');
  s = step(s, 'tap', s.rushCenter, first);
  assert.equal(s.phase, 'rush');
  s = step(s, 'lottery', null, first);
  assert.equal(s.phase, 'life');
  assert.deepEqual(s.enrolled, [9, 12]);
  assert.equal(s.research, 17);
  assert.equal(s.social, 12);
});

test('missed electives get unique replacements without receiving original bonuses', () => {
  let s = step(choose(freshman(), 9, 12), 'tap', 0);
  assert.equal(s.phase, 'miss');
  assert.throws(() => step(s, 'backup', 9));
  s = step(s, 'backup', 17);
  s = step(s, 'lottery', null, last);
  assert.equal(s.phase, 'miss');
  assert.throws(() => step(s, 'backup', 17));
  s = step(s, 'backup', 18);
  assert.deepEqual(s.enrolled, backupCourses);
  assert.equal(s.social, 4);
  assert.equal(s.research, 5);
});

test('a contest can only be entered once per term and events cost no actions', () => {
  let s = choose(freshman(), 0);
  const id = contestList(s)[0];
  s = step(s, 'contest', id, first);
  assert.equal(s.awards.length, 1);
  assert.equal(s.phase, 'event');
  assert.throws(() => step(s, 'study'));
  s = step(s, 'choice', 1);
  assert.equal(s.turns, turnsPerTerm - 1);
  assert.throws(() => step(s, 'contest', id));
  s = step(s, 'contest', contestList(s)[1], last);
  assert.equal(s.awards.length, 1);
});

test('courtship, confession and a voluntary breakup', () => {
  let s = choose(freshman(), 1);
  assert.throws(() => step(s, 'confess', 1));
  s = step(step(s, 'date', 1), 'choice', 0);
  s = step(s, 'date', 1);
  assert.equal(s.affection[1], 60);
  s = step(s, 'confess', 1);
  assert.equal(s.partner, 1);
  assert.throws(() => step(s, 'date', 0));
  s = step(s, 'part', 1);
  assert.equal(s.partner, -1);
  assert.equal(s.phase, 'exam');
});

test('GPA is weighted by load, and awards can qualify in place of research', () => {
  const s = { ...freshman(), credits: 108, awards: [{}, {}],
    reports: [{ load: 20, gp: 4 }, { load: 18, gp: 3 }] };
  assert.equal(gradePoint(s), 3.53);
  assert.ok(eligibility(s).every(([, ok]) => ok));
  assert.equal(plans(s).find(p => p.id === 'away').available, false);
  assert.equal(eligibility({ ...s, failures: 1 })[1][1], false);
  assert.equal(eligibility({ ...s, awards: [] })[2][1], false);
  assert.throws(() => step({ ...s, phase: 'plan' }, 'plan', 'away'));
});

test('failed subjects require an action to recover the missing credits', () => {
  const s = { ...choose(freshman(), 1), phase: 'exam', stress: 100, study: 24 };
  const report = step(s, 'exam', 0, first);
  assert.equal(report.failures, 1);
  assert.equal(report.credits, 13);
  const next = choose(step(report, 'next', null, first), 2);
  const done = step(next, 'retake');
  assert.equal(done.credits, 17);
  assert.equal(done.failures, 0);
  assert.equal(done.turns, turnsPerTerm - 1);
});

// Full runs use only choices offered by the engine, with deterministic random draws.
function playThrough(target) {
  const route = ['stay', 'away', 'exam', 'job', 'venture', 'service'].includes(target) ? target : 'free';
  const schedule = {
    stay: ['study', 'study', 'research', 'rest'],
    away: ['study', 'research', 'contest', 'rest'],
    exam: ['study', 'study', 'rest', 'rest'],
    job: ['practice', 'study', 'rest', 'practice'],
    venture: ['practice', 'study', 'rest', 'social'],
    service: ['social', 'study', 'rest', 'social'],
    love: ['date', 'date', 'confess', 'study'],
    champion: ['study', 'contest', 'study', 'rest'],
    lab: ['research', 'study', 'rest', 'research'],
    friends: ['study', 'rest', 'social', 'social']
  };
  let s = freshman();
  function act(action, id) {
    const saved = JSON.parse(JSON.stringify(s));
    assert.ok(readableSave(saved), s.phase);
    assert.equal(checked({game:saved,unlocked:[]}).game, saved);
    assert.ok(gameView(saved).includes('class="game"'));
    s = step(saved, action, id, first);
    for (const key of Object.keys(stats)) assert.ok(s[key] >= 0 && s[key] <= 100, key);
  }
  for (let term = 0; term < 8; term++) {
    assert.equal(s.term, term);
    const ordinary = offerings(s).filter(id => !courses[id].hot);
    if (target === 'extra') act('toggle', ordinary.find(id => courses[id].credits === 2));
    else for (const id of ordinary.slice(0, 2)) act('toggle', id);
    act('submit');
    const activities = target === 'love' && term > 0 ? ['date', 'study', 'study', 'rest']
      : target === 'exam' && term >= 6 ? ['prep', 'prep', 'study', 'rest']
      : schedule[target] ?? ['study', 'study', 'rest', 'rest'];
    for (const action of activities) {
      act(action, action === 'contest' ? contestList(s)[0] : 0);
      if (s.phase === 'event') {
        const e = events[s.event];
        assert.ok(!e.won || s.awards.length);
        assert.ok(!e.dating || s.partner !== -1);
        assert.ok(e.season == null || e.season === term % 2);
        act('choice', 1);
      }
    }
    act('exam', 0);
    act('next');
    if (term === 5) act('plan', route);
  }
  assert.equal(s.phase, 'ending');
  assert.equal(s.reports.length, 8);
  assert.equal(new Set(s.seenEvents).size, 8);
  assert.equal(s.credits >= requiredCredits, target !== 'extra');
  assert.ok(gameView(s).includes(endings.find(e => e.id === target).title), s.ending);
  assert.ok(records(s).includes('毕业答辩'));
  return s.ending;
}

for (const ending of endings) {
  test('four years / ' + ending.title, () => assert.equal(playThrough(ending.id), ending.id));
}
