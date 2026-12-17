import { t } from './lib/i18n.js';
import { products, byId, categories, concerns, img, FREE_SHIPPING } from './data.js';
import { mountChrome, card, money, icons, addToCart } from './chrome.js';

const p = byId(new URLSearchParams(location.search).get('id')) || products[0];
const cat = categories.find((c) => c.id === p.cat);
document.title = `${t(p.name)}: Zillia`;
const related = products.filter((x) => x.id !== p.id && x.stock > 0 && (x.cat === p.cat || x.concerns.some((c) => p.concerns.includes(c)))).slice(0, 4);
const out = p.stock === 0;


document.querySelector('[data-page]').innerHTML = `
<nav class="wrap pt-6 text-[14px] text-ink/55" aria-label="${t({ en: 'Breadcrumbs', uk: 'Навігація' })}">
  <a href="shop.html" class="hover:text-ink">${t({ en: 'Shop', uk: 'Магазин' })}</a> <span aria-hidden="true">/</span>
  <a href="shop.html?cat=${cat.id}" class="hover:text-ink">${t(cat.name)}</a>
</nav>
<section class="wrap grid gap-8 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
  <div class="grid grid-cols-2 gap-3 lg:self-start">
    <div class="relative col-span-2 aspect-[5/4] overflow-hidden rounded-[22px] bg-clay">${p.badge === 'best' ? `<span class="tag tag-best !left-4 !top-4">★ ${t({ en: 'Best seller', uk: 'Бестселер' })}</span>` : ''}<img src="${img(p.photo, 1024)}" alt="${t(p.name)}" class="absolute inset-[8%] h-[84%] w-[84%] object-contain drop-shadow-[0_24px_22px_rgb(50_60_30/0.18)]" fetchpriority="high"></div>
    ${p.gallery.map((g) => `<div class="relative aspect-square overflow-hidden rounded-[18px] bg-clay"><img src="${img(g, 512)}" alt="" loading="lazy" class="absolute inset-[10%] h-[80%] w-[80%] object-contain"></div>`).join('')}
    <div class="col-span-2 aspect-[5/4] overflow-hidden rounded-[22px] bg-sage"><img src="${img(p.model, 1024)}" alt="" loading="lazy" class="h-full w-full object-cover object-top"></div>
  </div>
  <div class="reveal lg:sticky lg:top-24 lg:self-start lg:pt-4">
    <span class="eyebrow">${t(cat.name)}</span>
    <h1 class="display mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">${t(p.name)}</h1>
    <div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y hair py-4 text-[15px]">
      <span><span class="muted">${t({ en: 'Active', uk: 'Актив' })}:</span> <b class="font-medium text-moss">${t(p.active)}</b></span>
      <span><span class="muted">${t({ en: 'Volume', uk: 'Об’єм' })}:</span> <b class="font-medium text-moss">${p.vol}</b></span>
    </div>
    <p class="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-[#5d6b49]">${t(p.short)}</p>
    <ul class="mt-6 flex flex-wrap gap-2">${p.concerns.map((c) => `<li><a class="chip inline-flex h-8 items-center text-[13px]" href="shop.html?concern=${c}">${t(concerns.find((x) => x.id === c).name)}</a></li>`).join('')}</ul>

    <div class="mt-8 rounded-[22px] bg-mist p-5">
      <div class="flex items-center justify-between">
        <span class="flex items-baseline gap-2"><span class="font-[family-name:var(--font-display)] text-[2rem] leading-none text-moss">${money(p.price)}</span>${p.old ? `<s class="text-[15px] text-[#8c977a]">${money(p.old)}</s>` : ''}</span>
        <span class="flex items-center gap-2 text-right text-[14px] ${out ? 'text-[#8c4a1c]' : p.stock < 10 ? 'text-amber' : 'text-moss'}"><span class="h-2 w-2 rounded-full bg-current"></span>${out ? t({ en: 'Out of stock, back in January', uk: 'Немає в наявності, буде в січні' }) : p.stock < 10 ? t({ en: `Only ${p.stock} left`, uk: `Залишилось ${p.stock} шт.` }) : t({ en: 'In stock, ships today', uk: 'В наявності, відправимо сьогодні' })}</span>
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
    ? `<section class="wrap mt-24 lg:mt-32"><h2 class="display mb-8 text-[clamp(2.2rem,4.4vw,3.8rem)]">${t({ en: 'Pairs well with', uk: 'Добре поєднується з' })}</h2>
  <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">${related.map((x) => card(x)).join('')}</div></section>`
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
