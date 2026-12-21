// Two languages: English in the HTML, Ukrainian from a dictionary. The choice is kept in
// localStorage (and can be forced with ?lang=uk); switching reloads so split headings re-measure.
const KEY = 'lang';
const param = new URLSearchParams(location.search).get('lang');
if (param === 'uk' || param === 'en') { try { localStorage.setItem(KEY, param); } catch {} }
let stored = null;
try { stored = localStorage.getItem(KEY); } catch {}
export const lang = param === 'uk' || param === 'en' ? param : stored === 'en' ? 'en' : 'uk';

// t({ en, uk }) picks the current language; plain strings pass through
export const t = (v) => (v && typeof v === 'object' ? v[lang] ?? v.en : v);

// [data-t="key"] gets innerHTML from the dictionary; [data-t-attr="alt:key; aria-label:key"] sets attributes
export function applyDict(dict) {
  document.documentElement.lang = lang;
  if (lang === 'en') return;
  document.querySelectorAll('[data-t]').forEach((el) => {
    const v = dict[el.dataset.t];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-t-attr]').forEach((el) => {
    el.dataset.tAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && dict[key] != null) el.setAttribute(attr, dict[key]);
    });
  });
  if (dict['meta.title']) document.title = dict['meta.title'];
  const desc = document.querySelector('meta[name="description"]');
  if (desc && dict['meta.description']) desc.setAttribute('content', dict['meta.description']);
}

// Buttons [data-lang="en|uk"] switch the language
export function langSwitch() {
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      try { localStorage.setItem(KEY, b.dataset.lang); } catch {}
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      url.searchParams.set('lang', b.dataset.lang); location.replace(url.toString());
    });
  });
}
