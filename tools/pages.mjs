// Generate the seven static entry points from the Simplified Chinese page.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { languages } from '../i18n.js';

const root = new URL('../', import.meta.url);
const source = (await readFile(new URL('index.html', root), 'utf8')).replaceAll('\r\n', '\n');
const titles = {
  fz: ['同濟大學', '模擬器'],
  en: ['TONGJI UNIVERSITY', 'SIMULATOR'],
  ja: ['同済大学', 'シミュレーター'],
  ko: ['퉁지대학교', '시뮬레이터'],
  de: ['TONGJI-UNI', 'SIMULATOR'],
  fr: ['UNIVERSITÉ TONGJI', 'SIMULATEUR'],
  it: ['UNIVERSITÀ TONGJI', 'SIMULATORE']
};
for (const [code, [first, second]] of Object.entries(titles)) {
  const dict = (await import('../locales/' + code + '.js')).default;
  const title = dict['同济大学模拟器'];
  const settings = { fz: '遊戲設定', en: 'Game settings', ja: 'ゲーム設定', ko: '게임 설정',
    de: 'Einstellungen', fr: 'Paramètres', it: 'Impostazioni' };
  const description = dict['回到大一报到那天，重新选择你的大学四年。'];
  const asian = ['fz', 'ja', 'ko'].includes(code);
  const logo = `<h1 class="title-art intl ${asian ? 'compact' : 'stacked'}" aria-label="${title}">
        <b class="wordmark" aria-hidden="true"><strong>${first}</strong> <em>${second}</em></b>${asian ? '\n        <span lang="en">TONGJI UNIVERSITY SIMULATOR</span>' : ''}
      </h1>`;
  const page = source
    .replace('lang="zh-CN"', `lang="${languages[code][1]}"`)
    .replace('aria-label="游戏设置"', `aria-label="${settings[code]}"`)
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="../">')
    .replace(/<title>.+?<\/title>/, `<title>${title}</title>`)
    .replace(/(name="description" content=")[^"]+/, '$1' + description)
    .replace('content="同济大学模拟器"', `content="${title}"`)
    .replace('回到大一报到那天，重新选择你的大学四年。', description)
    .replace('  <link rel="preload" as="image" href="assets/logo.webp">\n', '')
    .replace(/<h1 class="title-art">[\s\S]*?<\/h1>/, logo)
    .replace('请启用 JavaScript 开始游戏。', dict['请启用 JavaScript 开始游戏。'])
    .replace('非官方校园游戏', dict['非官方校园游戏']);
  const dir = new URL(code + '/', root);
  const path = new URL('index.html', dir);
  if (process.argv.includes('--check')) {
    const existing = await readFile(path, 'utf8');
    if (existing.replaceAll('\r\n', '\n') !== page.replaceAll('\r\n', '\n')) {
      throw Error('Regenerate ' + code + '/index.html with node tools/pages.mjs');
    }
  } else {
    await mkdir(dir, { recursive: true });
    await writeFile(path, page);
  }
}
