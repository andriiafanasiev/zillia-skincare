import { t } from './lib/i18n.js';
import { products, byId, img, routines, concerns, looks } from './data.js';
import { mountChrome, card, money, icons, addToCart } from './chrome.js';
import { cart } from './store.js';

const hero = byId('vitamin-c-serum');
const best = products.filter((p) => p.best).concat(products.filter((p) => !p.best && p.stock > 0)).slice(0, 8);
const tile = (p, cls = '') =>
  `<a href="product.html?id=${p.id}" class="group relative block overflow-hidden rounded-[18px] bg-sage ${cls}" aria-label="${t(p.name)}"><img src="${img(p.photo, 512)}" alt="" loading="lazy" class="absolute inset-[10%] h-[80%] w-[80%] object-contain drop-shadow-[0_16px_14px_rgb(50_60_30/0.18)] transition-transform duration-700 group-hover:-translate-y-1.5"></a>`;

const values = [
  ['M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4', { en: 'Honest labels', uk: 'Чесні етикетки' }, { en: 'The active ingredient and its percentage are printed on the front.', uk: 'Активний інгредієнт і його відсоток надруковані спереду.' }],
  ['M7 4h10M9 4v6l-4 9a1 1 0 0 0 .9 1.5h12.2a1 1 0 0 0 .9-1.5l-4-9V4', { en: 'pH checked', uk: 'Перевірка pH' }, { en: 'Every batch of 400 bottles is measured before it is poured.', uk: 'Кожну партію з 400 флаконів вимірюємо перед розливом.' }],
  ['M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z', { en: 'Gentle by default', uk: 'М’які за замовчуванням' }, { en: 'No added fragrance in anything that stays on the face.', uk: 'Без ароматизаторів у всьому, що залишається на обличчі.' }],
  ['M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4', { en: 'Refill and return', uk: 'Поверніть флакон' }, { en: 'Bring empty glass back and get 10% off the next one.', uk: 'Принесіть порожнє скло й отримайте −10% на наступний.' }],
];

document.querySelector('[data-page]').innerHTML = `
<section class="wrap pt-3">
  <div class="hero flex min-h-[640px] flex-col lg:min-h-[700px]">
    <div class="relative z-10 flex max-w-[600px] flex-1 flex-col p-6 pb-0 sm:p-10 lg:p-14">
      <span class="eyebrow reveal">${t({ en: 'Small-batch skincare from Lviv', uk: 'Догляд малими партіями зі Львова' })}</span>
      <h1 class="display reveal mt-5 text-[clamp(2.9rem,6.4vw,5.6rem)]" style="animation-delay:.05s">${t({ en: 'Skincare that tells you what’s inside', uk: 'Догляд, що чесно каже, що всередині' })}</h1>
      <p class="reveal mt-5 max-w-[40ch] text-[17px] leading-relaxed text-[#717f5d]" style="animation-delay:.1s">${t({ en: 'Every bottle prints its active ingredient and percentage on the front. No hidden blends, no fragrance in serums, delivery across Ukraine in 1–3 days.', uk: 'На кожному флаконі спереду вказано активний інгредієнт і його відсоток. Без прихованих сумішей і ароматизаторів у сироватках, доставка по Україні за 1–3 дні.' })}</p>
      <div class="reveal mt-7 flex flex-wrap gap-2.5" style="animation-delay:.15s">
        <a href="shop.html" class="btn btn-ink">${t({ en: 'Shop now', uk: 'Обрати догляд' })}</a>
        <a href="#routine" class="btn btn-line">${t({ en: 'Build a routine', uk: 'Скласти ритуал' })}</a>
      </div>
      <a href="product.html?id=${hero.id}" class="hero-label reveal mb-6 mt-10 grid w-full max-w-[340px] grid-cols-[96px_1fr] gap-4 p-2.5 transition-shadow hover:shadow-lg sm:mb-10 lg:mb-14 lg:mt-12" style="animation-delay:.3s">
        <span class="relative grid aspect-square place-items-center rounded-[10px] bg-clay"><span class="tag tag-best !left-1.5 !top-1.5 !px-2 !py-0.5 !text-[10px]">★ ${t({ en: 'Best seller', uk: 'Бестселер' })}</span><img src="${img(hero.photo, 256)}" alt="" class="h-[78%] object-contain pt-3"></span>
        <span class="flex min-w-0 flex-col py-1 pr-1">
          <span class="card-name !mt-0 !text-[1.15rem]">${t(hero.name)}</span>
          <span class="mt-1 line-clamp-2 text-[13px] leading-snug text-[#717f5d]">${t(hero.short)}</span>
          <span class="card-meta !mt-auto pt-1"><span>${money(hero.price)}</span><s>${money(hero.old)}</s></span>
        </span>
      </a>
    </div>
    <img src="${img(looks.hero, 1024)}" alt="${t({ en: 'Woman with glowing skin', uk: 'Жінка з сяючою шкірою' })}" class="hero-model pointer-events-none relative ml-auto mt-[-40px] max-h-[420px] lg:absolute lg:mt-0 lg:max-h-none" fetchpriority="high">
  </div>
</section>

<section class="wrap mt-24 text-center lg:mt-32">
  <span class="eyebrow">${t({ en: 'Why Zillia', uk: 'Чому Zillia' })}</span>
  <p class="display-soft mx-auto mt-5 max-w-[30ch] text-[clamp(1.6rem,2.8vw,2.4rem)]">${t({ en: 'We think good skin should not depend on reading the small print. So we put the important part in big letters on the front.', uk: 'Ми вважаємо, що гарна шкіра не має залежати від дрібного шрифту. Тому головне пишемо великими літерами спереду.' })}</p>
  <div class="mx-auto mt-12 grid max-w-[620px] grid-cols-[1fr_1.15fr_1fr] items-end gap-2 sm:gap-3">
    ${tile(byId('repair-oil'), 'aspect-[4/3.4]')}
    <div class="aspect-[4/4.2] overflow-hidden rounded-[18px] bg-sage"><img src="${img(looks.intro, 512)}" alt="" loading="lazy" class="h-full w-full object-cover object-top"></div>
    ${tile(byId('foam-cleanser'), 'aspect-[4/3.4]')}
  </div>
</section>

<section class="wrap mt-24 lg:mt-32" aria-labelledby="best-title">
  <div class="text-center">
    <span class="eyebrow">${t({ en: 'Best sellers', uk: 'Бестселери' })}</span>
    <h2 id="best-title" class="display mx-auto mt-4 max-w-[16ch] text-[clamp(2.2rem,4.4vw,3.8rem)]">${t({ en: 'Most loved, most reordered', uk: 'Найулюбленіше й найчастіше повторне' })}</h2>
  </div>
  <div class="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">${best.map((p) => card(p)).join('')}</div>
  <div class="mt-8 text-center"><a href="shop.html" class="btn btn-line">${t({ en: `See all ${products.length} products`, uk: `Усі ${products.length} засобів` })}</a></div>
</section>

<section class="wrap mt-24 lg:mt-32">
  <dl class="grid gap-x-10 gap-y-10 border-t hair pt-12 sm:grid-cols-2 lg:grid-cols-4">
    ${values
      .map(
        ([d, h, p]) => `<div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="text-moss" aria-hidden="true"><path d="${d}"/></svg>
        <dt class="display mt-6 text-[1.6rem]">${t(h)}</dt><dd class="muted mt-2 max-w-[30ch] text-[15px] leading-relaxed">${t(p)}</dd></div>`,
      )
      .join('')}
  </dl>
</section>

<section id="routine" class="wrap mt-24 scroll-mt-24 lg:mt-32" aria-labelledby="routine-title">
  <div class="rounded-[22px] bg-mist p-5 sm:p-8 lg:p-12">
    <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <span class="eyebrow">${t({ en: 'Routine', uk: 'Ритуал' })}</span>
        <h2 id="routine-title" class="display mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)]">${t({ en: 'Four steps, morning and night', uk: 'Чотири кроки зранку й увечері' })}</h2>
        <p class="muted mt-4 max-w-[48ch] text-[16px]">${t({ en: 'The routine our cosmetologist recommends most often. Add it in one tap and swap anything in the bag.', uk: 'Ритуал, який наша косметологиня радить найчастіше. Додайте його одним натиском і замініть що завгодно в кошику.' })}</p>
      </div>
      <div class="seg self-start bg-clay md:self-auto" role="tablist" aria-label="${t({ en: 'Time of day', uk: 'Час доби' })}">
        <button role="tab" aria-selected="true" data-r="am">${t({ en: 'Morning', uk: 'Ранок' })}</button>
        <button role="tab" aria-selected="false" data-r="pm">${t({ en: 'Evening', uk: 'Вечір' })}</button>
      </div>
    </div>
    <div data-routine class="mt-10"></div>
  </div>
</section>

<section class="wrap mt-24 lg:mt-32" aria-labelledby="concern-title">
  <div class="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
    <div class="overflow-hidden rounded-[22px] bg-sage"><img src="${img(looks.ritual[0], 1024)}" alt="" loading="lazy" class="aspect-[4/4.4] h-full w-full object-cover"></div>
    <div class="flex flex-col justify-center">
      <span class="eyebrow">${t({ en: 'Shop by concern', uk: 'За потребою шкіри' })}</span>
      <h2 id="concern-title" class="display mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)]">${t({ en: 'Start from what bothers you', uk: 'Почніть з того, що турбує' })}</h2>
      <ul class="mt-8 border-t hair">${concerns
        .map((c) => {
          const n = products.filter((p) => p.concerns.includes(c.id)).length;
          return `<li class="border-b hair"><a href="shop.html?concern=${c.id}" class="group flex items-center justify-between gap-4 py-4">
            <span class="display text-[clamp(1.4rem,2.2vw,1.9rem)] transition-transform duration-500 group-hover:translate-x-1.5">${t(c.name)}</span>
            <span class="flex items-center gap-4 text-[14px] text-[#717f5d]"><span>${t({ en: `${n} products`, uk: `${n} засобів` })}</span><span class="grid h-10 w-10 place-items-center rounded-full bg-clay text-moss transition-colors group-hover:bg-moss group-hover:text-paper">${icons.arrow}</span></span>
          </a></li>`;
        })
        .join('')}</ul>
    </div>
  </div>
</section>

<section class="wrap mt-24 lg:mt-32">
  <div class="hero grid items-center lg:grid-cols-2">
    <div class="relative z-10 p-6 sm:p-10 lg:p-14">
      <span class="eyebrow">${t({ en: 'Get started', uk: 'Почніть зараз' })}</span>
      <h2 class="display mt-4 max-w-[14ch] text-[clamp(2.2rem,4.4vw,3.8rem)]">${t({ en: 'Minus 10% on your first order', uk: 'Мінус 10% на перше замовлення' })}</h2>
      <p class="muted mt-4 max-w-[38ch] text-[16px]">${t({ en: 'Leave your email and we’ll send the code, plus one short letter a month about what actually works.', uk: 'Залиште email, і ми надішлемо код, а далі один короткий лист на місяць про те, що справді працює.' })}</p>
      <form class="mt-7 flex max-w-[420px] gap-2" data-sub novalidate>
        <label class="sr-only" for="sub-email">Email</label>
        <input id="sub-email" type="email" required autocomplete="email" placeholder="name@email.com" class="input h-12 rounded-full border-0 bg-paper">
        <button class="btn btn-ink h-12 shrink-0">${t({ en: 'Get the code', uk: 'Отримати код' })}</button>
      </form>
      <p class="mt-3 h-5 text-[14px] text-moss" data-sub-msg aria-live="polite"></p>
    </div>
    <img src="${img(looks.news, 1024)}" alt="" loading="lazy" class="h-full max-h-[460px] w-full object-cover object-left lg:max-h-none">
  </div>
</section>
`;

mountChrome();

// Routine tabs
const box = document.querySelector('[data-routine]');
function renderRoutine(key) {
  const steps = routines[key];
  const sum = steps.reduce((s, x) => s + byId(x.id).price, 0);
  box.innerHTML = `<ol class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">${steps
    .map((s, i) => {
      const p = byId(s.id);
      return `<li class="flex flex-col overflow-hidden rounded-[18px] bg-paper">
        ${tile(p, 'aspect-square !rounded-none !bg-clay')}
        <div class="flex flex-1 flex-col p-4">
          <span class="text-[13px] text-[#717f5d]">${i + 1}. ${t(s.step)}</span>
          <a href="product.html?id=${p.id}" class="card-name !text-[1.25rem]">${t(p.name)}</a>
          <span class="mt-auto pt-2 text-[15px] text-moss">${money(p.price)}</span>
        </div>
      </li>`;
    })
    .join('')}</ol>
  <div class="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
    <p class="text-[15px] text-[#717f5d]">${t({ en: 'Whole routine', uk: 'Увесь ритуал' })}: <b class="font-medium text-moss">${money(sum)}</b>. ${t({ en: 'Delivery is free.', uk: 'Доставка безкоштовна.' })}</p>
    <button class="btn btn-ink" data-add-routine="${key}">${t({ en: 'Add all four to bag', uk: 'Додати всі чотири в кошик' })}</button>
  </div>`;
}
renderRoutine('am');
document.querySelectorAll('[data-r]').forEach((b) =>
  b.addEventListener('click', () => {
    document.querySelectorAll('[data-r]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderRoutine(b.dataset.r);
  }),
);
box.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add-routine]');
  if (!b) return;
  const steps = routines[b.dataset.addRoutine];
  steps.slice(0, -1).forEach((s) => cart.add(s.id));
  addToCart(steps.at(-1).id, 1);
});

// Newsletter (demo)
const form = document.querySelector('[data-sub]');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const el = form.querySelector('input');
  const ok = /^\S+@\S+\.\S{2,}$/.test(el.value.trim());
  el.setAttribute('aria-invalid', String(!ok));
  document.querySelector('[data-sub-msg]').textContent = ok
    ? t({ en: 'Your code: HELLO10. Add it to the order comment at checkout.', uk: 'Ваш код: HELLO10. Вкажіть його в коментарі до замовлення.' })
    : t({ en: 'Check the email, it looks incomplete', uk: 'Перевірте email, він виглядає неповним' });
});
