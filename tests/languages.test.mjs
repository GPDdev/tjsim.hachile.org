import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { languages, languagePicker } from '../i18n.js';
import { enroll, step } from '../game.js';
import { activities, contests, courses, endings, events, friends, majors, stats, terms } from '../campus.js';
import english from '../locales/en.js';

const base = new URL('../', import.meta.url);
const source = file => readFileSync(new URL(file, base), 'utf8');
const slots = s => (s.match(/\{\d+\}/g) || []).sort();
const literals = file => Array.from(source(file).matchAll(/\bt\('([^']+)'/g), match => match[1]);
const data = JSON.stringify({ activities, contests, courses, endings, events, friends, majors, stats, terms });
const gameTexts = Array.from(data.matchAll(/"([^"]*\p{Script=Han}[^"]*)"/gu), m => m[1]);
const names = source('main.js').match(/const names = \[([^\]]+)\]/)[1].split(', ').map(s => s.slice(1, -1));

test('entry pages match their templates and use only same-site language links', () => {
  execFileSync(process.execPath, ['tools/pages.mjs', '--check'], { cwd: base });
  const picker = languagePicker();
  assert.equal(picker.match(/<a /g).length, 8);
  for (const [code, [, tag]] of Object.entries(languages)) {
    const path = code === 'zh' ? '' : code + '/';
    assert.ok(picker.includes(`href="/${path}"`));
    const page = source(path + 'index.html');
    assert.ok(page.includes(`lang="${tag}"`));
    assert.doesNotMatch(page + picker, /href="https?:/);
  }
});

for (const code of Object.keys(languages).filter(code => code !== 'zh')) {
  test(code + ' covers interface, events, routes, names and placeholders', async () => {
    const messages = (await import('../locales/' + code + '.js')).default;
    assert.deepEqual(Object.keys(messages).sort(), Object.keys(english).sort());
    for (const key of [...literals('views.js'), ...literals('main.js'), ...gameTexts, ...names]) {
      assert.ok(messages[key], key);
    }
    for (const [key, value] of Object.entries(messages)) {
      assert.equal(typeof value, 'string');
      assert.ok(value.trim());
      assert.deepEqual(slots(value), slots(key), key);
      assert.doesNotMatch(value, /[<>]/);
      if (!['fz', 'ja'].includes(code)) assert.doesNotMatch(value, /\p{Script=Han}/u);
    }
    for (const name of names) assert.equal(enroll(messages[name], 0, 0).name, messages[name]);
  });
}

test('a saved course list and diary render in another language without changing progress', async () => {
  const s = step(step(step(enroll('Tester', 1, 0), 'toggle', 0), 'toggle', 2), 'submit');
  const saved = JSON.stringify(s);
  for (const code of Object.keys(languages)) {
    globalThis.location = { pathname: '/' + code + '/' };
    const { t } = await import('../i18n.js?test=' + code);
    const text = t(s.journal.at(-1).text);
    assert.ok(text.includes('20'));
    assert.ok(text.includes(t('数学思维')));
    assert.ok(text.includes(t('创客工坊')));
    assert.doesNotMatch(text, /undefined|\{\d+\}/);
    assert.equal(JSON.stringify(s), saved);
  }
  delete globalThis.location;
});
