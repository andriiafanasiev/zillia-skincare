import { t } from './lib/i18n.js';
import { products, categories, concerns } from './data.js';
import { mountChrome, card } from './chrome.js';

const params = new URLSearchParams(location.search);
const state = { cat: params.get('cat') || 'all', concern: params.get('concern') || '', sort: 'popular' };

document.querySelector('[data-page]').innerHTML = `
<section class="wrap pb-6 pt-8 lg:pt-12">
  <span class="eyebrow">${t({ en: 'Shop', uk: 'Магазин' })}</span>
  <h1 class="display mt-4 text-[clamp(2.8rem,6vw,5rem)]" data-title></h1>
  <p class="muted mt-4 max-w-[52ch] text-[16px]" data-lead></p>
</section>
<div class="sticky top-16 z-30 border-y hair bg-paper/90 backdrop-blur-md lg:top-[72px]">
  <div class="wrap flex items-center gap-3 py-3">
    <div class="scroll-x -mx-1 flex flex-1 gap-2 overflow-x-auto px-1" role="group" aria-label="${t({ en: 'Category', uk: 'Категорія' })}">
      <button class="chip" data-cat="all">${t({ en: 'All', uk: 'Усі' })}</button>
      ${categories.map((c) => `<button class="chip" data-cat="${c.id}">${t(c.name)}</button>`).join('')}
    </div>
    <label class="sr-only" for="sort">${t({ en: 'Sort', uk: 'Сортування' })}</label>
    <select id="sort" class="chip hidden bg-transparent pr-8 sm:block">
      <option value="popular">${t({ en: 'Popular first', uk: 'Спершу популярні' })}</option>
      <option value="cheap">${t({ en: 'Price: low to high', uk: 'Від дешевих' })}</option>
      <option value="pricey">${t({ en: 'Price: high to low', uk: 'Від дорогих' })}</option>
    </select>
  </div>
</div>
<section class="wrap pt-6">
  <div class="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="${t({ en: 'Skin concern', uk: 'Проблема шкіри' })}">
    <span class="mr-1 text-[14px] text-ink/55">${t({ en: 'Concern', uk: 'Що турбує' })}:</span>
    ${concerns.map((c) => `<button class="chip h-9 text-[13px]" data-concern="${c.id}">${t(c.name)}</button>`).join('')}
  </div>
  <p class="mb-6 text-[14px] text-ink/55" data-count aria-live="polite"></p>
  <div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4" data-grid></div>
</section>`;

mountChrome();

const grid = document.querySelector('[data-grid]');
function render() {
  const cat = categories.find((c) => c.id === state.cat);
  const con = concerns.find((c) => c.id === state.concern);
  document.querySelector('[data-title]').textContent = cat ? t(cat.name) : t({ en: 'All skincare', uk: 'Увесь догляд' });
  document.querySelector('[data-lead]').textContent = con
    ? t({ en: `Formulas picked for: ${t(con.name).toLowerCase()}.`, uk: `Засоби, підібрані для: ${t(con.name).toLowerCase()}.` })
    : t({ en: 'Twelve formulas, each with one clear job. Filter by step or by what your skin needs.', uk: 'Дванадцять формул, у кожної одне чітке завдання. Фільтруйте за кроком догляду або за потребою шкіри.' });
  document.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
  document.querySelectorAll('[data-concern]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.concern === state.concern)));

  let list = products.filter((p) => (state.cat === 'all' || p.cat === state.cat) && (!state.concern || p.concerns.includes(state.concern)));
  const rank = (p) => (p.stock === 0 ? 2 : p.best ? 0 : 1);
  if (state.sort === 'popular') list = [...list].sort((a, b) => rank(a) - rank(b));
  if (state.sort === 'cheap') list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'pricey') list = [...list].sort((a, b) => b.price - a.price);

  document.querySelector('[data-count]').textContent = t({ en: `${list.length} products`, uk: `Знайдено: ${list.length}` });
  grid.innerHTML = list.length
    ? list.map((p, i) => card(p, { eager: i < 4 })).join('')
    : `<div class="col-span-full rounded-[20px] bg-mist px-6 py-16 text-center">
        <p class="display text-2xl">${t({ en: 'Nothing in this combination', uk: 'У такому поєднанні нічого немає' })}</p>
        <button class="btn btn-line mt-6" data-reset>${t({ en: 'Clear the concern filter', uk: 'Скинути фільтр' })}</button></div>`;

  const url = new URL(location.href);
  url.searchParams.delete('cat');
  url.searchParams.delete('concern');
  if (state.cat !== 'all') url.searchParams.set('cat', state.cat);
  if (state.concern) url.searchParams.set('concern', state.concern);
  history.replaceState(null, '', url);
}

document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-cat]');
  if (c) {
    state.cat = c.dataset.cat;
    return render();
  }
  const k = e.target.closest('[data-concern]');
  if (k) {
    state.concern = state.concern === k.dataset.concern ? '' : k.dataset.concern;
    return render();
  }
  if (e.target.closest('[data-reset]')) {
    state.concern = '';
    render();
  }
});
document.getElementById('sort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  render();
});
render();
