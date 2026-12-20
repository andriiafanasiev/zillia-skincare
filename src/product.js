import { t } from './lib/i18n.js';
import { products, byId, categories, concerns, FREE_SHIPPING } from './data.js';
import { pack } from './pack.js';
import { mountChrome, card, money, icons, addToCart } from './chrome.js';

const p = byId(new URLSearchParams(location.search).get('id')) || products[0];
const cat = categories.find((c) => c.id === p.cat);
document.title = `${t(p.name)}: Zillia`;
const related = products.filter((x) => x.id !== p.id && x.stock > 0 && (x.cat === p.cat || x.concerns.some((c) => p.concerns.includes(c)))).slice(0, 4);
const out = p.stock === 0;

document.querySelector('[data-page]').innerHTML = `
<section class="pdp">
  <div class="pdp-stage" data-stage style="--tile:${p.tile};--fig:${['#1a1716', '#a8431f'].includes(p.tile) ? '#e2b392' : '#141211'}">
    <p class="pdp-fig" style="--n:${p.pct.length}" aria-hidden="true">${p.pct}</p>
    ${pack(p, 1000)}
  </div>
  <div class="pdp-info">
    <nav class="text-[15px] muted" aria-label="${t({ en: 'Breadcrumbs', uk: 'Навігація' })}"><a href="shop.html" class="hover:text-ink">${t({ en: 'Shop', uk: 'Магазин' })}</a> / <a href="shop.html?cat=${cat.id}" class="hover:text-ink">${t(cat.name)}</a></nav>
    <h1 class="display mt-4 text-[clamp(3.4rem,7vw,7rem)]">${t(p.name)}</h1>
    <div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y hair py-4 text-[15px]">
      <span><span class="muted">${t({ en: 'Active', uk: 'Актив' })}:</span> <b class="font-medium text-moss">${t(p.active)}</b></span>
      <span><span class="muted">${t({ en: 'Volume', uk: 'Об’єм' })}:</span> <b class="font-medium text-moss">${p.vol}</b></span>
    </div>
    <p class="mt-6 max-w-[48ch] text-[17px] leading-relaxed ">${t(p.short)}</p>
    <ul class="mt-6 flex flex-wrap gap-2">${p.concerns.map((c) => `<li><a class="chip inline-flex h-8 items-center text-[13px]" href="shop.html?concern=${c}">${t(concerns.find((x) => x.id === c).name)}</a></li>`).join('')}</ul>

    <div class="buy mt-8">
      <div class="flex items-center justify-between">
        <span class="flex items-baseline gap-2"><span class="display whitespace-nowrap text-[3.4rem]">${money(p.price)}</span>${p.old ? `<s class="whitespace-nowrap text-[15px] muted">${money(p.old)}</s>` : ''}</span>
        <span class="flex items-center gap-2 text-right text-[14px] ${out ? 'text-amber' : p.stock < 10 ? 'text-amber' : 'text-moss'}"><span class="h-2 w-2 rounded-full bg-current"></span>${out ? t({ en: 'Out of stock, back in January', uk: 'Немає в наявності, буде в січні' }) : p.stock < 10 ? t({ en: `Only ${p.stock} left`, uk: `Залишилось ${p.stock} шт.` }) : t({ en: 'In stock, ships today', uk: 'В наявності, відправимо сьогодні' })}</span>
      </div>
      <div class="mt-5 flex gap-3">
        <div class="qty h-12" ${out ? 'hidden' : ''}><button data-q="-1" aria-label="${t({ en: 'Less', uk: 'Менше' })}">${icons.minus}</button><span data-qn>1</span><button data-q="1" aria-label="${t({ en: 'More', uk: 'Більше' })}">${icons.plus}</button></div>
        <button class="btn btn-ink h-12 flex-1" data-buy ${out ? 'disabled' : ''}>${out ? t({ en: 'Sold out', uk: 'Розпродано' }) : t({ en: 'Add to bag', uk: 'Додати в кошик' })}</button>
      </div>
      <p class="mt-4 text-[13px] text-ink/55">${t({ en: `Free delivery over ${money(FREE_SHIPPING)}. Pay by card or cash on delivery.`, uk: `Безкоштовна доставка від ${money(FREE_SHIPPING)}. Оплата карткою або при отриманні.` })}</p>
    </div>

    <div class="mt-8 border-t hair">
      <details class="acc border-b hair" open><summary>${t({ en: 'How to use', uk: 'Як використовувати' })}<span class="plus">${icons.plus}</span></summary><p class="pb-5 text-[15px] leading-relaxed text-ink/75">${t(p.use)}</p></details>
      <details class="acc border-b hair"><summary>${t({ en: 'Full ingredient list', uk: 'Повний склад' })}<span class="plus">${icons.plus}</span></summary><p class="pb-5 text-[14px] leading-relaxed text-ink/70">${p.inci}</p></details>
      <details class="acc border-b hair"><summary>${t({ en: 'Delivery and returns', uk: 'Доставка й повернення' })}<span class="plus">${icons.plus}</span></summary><p class="pb-5 text-[15px] leading-relaxed text-ink/75">${t({ en: 'Orders placed before 16:00 leave the same day with Nova Poshta and arrive in 1–3 days. Unopened products can be returned within 14 days.', uk: 'Замовлення до 16:00 відправляємо Новою Поштою в той самий день, доставка 1–3 дні. Невідкриті засоби можна повернути протягом 14 днів.' })}</p></details>
    </div>
  </div>
</section>
${
  related.length
    ? `<section class="wrap mt-24 lg:mt-32"><h2 class="display mb-8 text-[clamp(3.4rem,8vw,8rem)]">${t({ en: 'Pairs well with', uk: 'Добре поєднується з' })}</h2>
  <div class="cards">${related.map((x) => card(x)).join('')}</div></section>`
    : ''
}`;

mountChrome();

let qty = 1;
const qn = document.querySelector('[data-qn]');
document.querySelectorAll('[data-q]').forEach((b) =>
  b.addEventListener('click', () => {
    qty = Math.max(1, Math.min(9, qty + Number(b.dataset.q)));
    qn.textContent = qty;
  }),
);
const buy = document.querySelector('[data-buy]');
buy.addEventListener('click', () => {
  addToCart(p.id, qty, buy);
  buy.innerHTML = `${icons.check} ${t({ en: 'In your bag', uk: 'У кошику' })}`;
  setTimeout(() => (buy.textContent = t({ en: 'Add to bag', uk: 'Додати в кошик' })), 1600);
});

// The bottle leans towards the pointer, the figure behind it moves the other way
const stage = document.querySelector('[data-stage]');
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches)
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    stage.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
