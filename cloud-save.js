import { readableSave, turnsPerTerm } from './game.js';
import { contests, courses, endings, events, friends, terms } from './campus.js';
import { gameView, records } from './views.js';

const index = (list, value) => Number.isInteger(value) && value >= 0 && value < list.length;
const courseList = list => Array.isArray(list) && list.length <= 2 && list.every(id => index(courses,id));
const message = value => typeof value === 'string' || Number.isFinite(value) ||
  (Array.isArray(value) && typeof value[0] === 'string' && value.every(message));

// Check the entire remote record before replacing any local progress.
export function checked(data) {
  const g = data?.game;
  if (!readableSave(g) || !Array.isArray(data.unlocked) || !g.name.trim() || g.name.length > 16 ||
      !index(terms,g.term) || !Number.isInteger(g.major) ||
      ![g.turns,g.credits,g.prep,g.failures,g.dates,g.eventAt,g.rushCenter].every(Number.isFinite) ||
      g.turns < 0 || g.turns > turnsPerTerm || (g.phase === 'life' && !g.turns) ||
      (g.partner !== -1 && !index(friends,g.partner)) ||
      g.affection.length !== friends.length || !g.affection.every(Number.isFinite) ||
      ![g.selected,g.queue,g.enrolled].every(courseList) ||
      !g.participated.every(id => index(contests,id)) || !g.seenEvents.every(id => index(events,id)) ||
      (g.phase === 'event' && !index(events,g.event)) ||
      g.reports.length > terms.length || g.reports.some(r => !courseList(r?.courses) ||
        ![r.gp,r.load,r.earned,r.score].every(Number.isFinite) || !message(r.core)) ||
      g.awards.some(r => !index(terms,r?.term) || !message(r.name) || !message(r.prize)) ||
      g.journal.some(r => !index(terms,r?.term) || !message(r.title) || !message(r.text) ||
        !r.delta || typeof r.delta !== 'object' || !Object.values(r.delta).every(Number.isFinite))) {
    throw Error('Invalid save');
  }
  // Journal entries are rendered as markup. Only the separately escaped player name may contain tags.
  const { name, ...rest } = g;
  if (/[<>]/.test(JSON.stringify(rest))) throw Error('Invalid save text');
  gameView(g);
  records(g);
  return {game:g, unlocked:endings.filter(e => data.unlocked.includes(e.id)).map(e=>e.id)};
}
