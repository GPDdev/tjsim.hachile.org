export const languages = {
  zh: ['简体中文', 'zh-CN'], fz: ['繁體中文', 'zh-TW'], en: ['English', 'en'],
  ja: ['日本語', 'ja'], ko: ['한국어', 'ko'], de: ['Deutsch', 'de'],
  fr: ['Français', 'fr'], it: ['Italiano', 'it']
};

const route = globalThis.location?.pathname.split('/')[1];
export const lang = Object.hasOwn(languages, route) ? route : 'zh';
const messages = lang === 'zh' ? {} : (await import('./locales/' + lang + '.js')).default;

// Journal records store source keys and arguments, never the language of a particular run.
export function t(key, ...args) {
  if (Array.isArray(key)) return t(key[0], ...key.slice(1));
  if (typeof key !== 'string') return key;
  const template = messages[key] ?? key;
  return template.replace(/\{(\d+)\}/g, (_, i) => t(args[i]));
}

export function languagePicker() {
  return '<div class="locale-picker">' + Object.entries(languages).map(([code, [label, tag]]) =>
    `<a href="/${code === 'zh' ? '' : code + '/'}" lang="${tag}" hreflang="${tag}"${lang === code ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('') + '</div>';
}
