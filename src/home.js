import { t } from './lib/i18n.js';
import { products, byId, routines, concerns } from './data.js';
import { mountChrome, card, money, addToCart } from './chrome.js';
import { pack } from './pack.js';
import { cart } from './store.js';

const best = products.filter((p) => p.best).concat(products.filter((p) => !p.best && p.stock > 0)).slice(0, 8);
// The whole line in the opening, one product per bottle shape
const lineup = ['ceramide-cream', 'spf-50', 'foam-cleanser', 'clarifying-toner', 'vitamin-c-serum', 'eye-serum', 'barrier-essence'].map(byId);
const share = (p) => (/^[\d.,]+%$/.test(p.pct) ? parseFloat(p.pct.replace(',', '.')) : 0);
const actives = products.filter(share).sort((a, b) => share(b) - share(a));

document.querySelector('[data-page]').innerHTML = `
<section class="opening" data-opening>
  <p class="opening-word" aria-hidden="true"><span>Zillia</span></p>
  <div class="opening-line">${lineup.map((p, i) => `<a href="product.html?id=${p.id}" class="stand stand-${p.shape[0]}" style="--i:${i}" aria-label="${t(p.name)}">${pack(p, 420)}<span class="stand-tip">${t(p.name)}<b>${money(p.price)}</b></span></a>`).join('')}</div>
  <div class="opening-foot">
    <h1>${t({ en: 'Skincare that tells you what’s inside', uk: 'Догляд, що чесно каже, що всередині' })}</h1>
    <div class="flex gap-1.5"><a href="shop.html" class="btn btn-ink">${t({ en: 'Shop all twelve', uk: 'Усі дванадцять' })}</a><a href="#routine" class="btn btn-line">${t({ en: 'Build a routine', uk: 'Скласти ритуал' })}</a></div>
  </div>
</section>

<section id="inside" class="inside" aria-labelledby="inside-title">
  <div class="wrap inside-head">
    <h2 id="inside-title" class="display">${t({ en: 'This much of the bottle does the work', uk: 'Стільки у флаконі справді працює' })}</h2>
    <p>${t({ en: 'The bars are to scale: the full width of the screen is the whole bottle, the coloured part is the active ingredient. We print the same number on the front.', uk: 'Смуги в масштабі: уся ширина екрана це цілий флакон, а кольорова частина це активний інгредієнт. Те саме число друкуємо спереду.' })}</p>
  </div>
  <ol data-bars>${actives
    .map(
      (p) => `<li><a href="product.html?id=${p.id}" style="--v:${share(p)}%;--lab:${p.label === '#f4efe9' ? '#c98f63' : p.label}"><i></i><b>${p.pct}</b><span>${t(p.active).replace(/\s[\d.]+%$/, '')}</span><em>${t(p.name)}</em></a></li>`,
    )
    .join('')}</ol>
</section>

<section class="wrap sec" aria-labelledby="best-title">
  <div class="sec-head"><h2 id="best-title" class="display">${t({ en: 'Reordered most', uk: 'Замовляють знову' })}</h2><a href="shop.html" class="btn btn-ink">${t({ en: `All ${products.length} products`, uk: `Усі ${products.length} засобів` })}</a></div>
  <div class="cards">${best.map((p) => card(p)).join('')}</div>
</section>

<section id="routine" class="routine" data-time="am" aria-labelledby="routine-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 id="routine-title" class="display" data-routine-title></h2>
      <div class="seg" role="tablist" aria-label="${t({ en: 'Time of day', uk: 'Час доби' })}">
        <button role="tab" aria-selected="true" data-r="am">${t({ en: 'Morning', uk: 'Ранок' })}</button>
        <button role="tab" aria-selected="false" data-r="pm">${t({ en: 'Evening', uk: 'Вечір' })}</button>
      </div>
    </div>
    <div data-routine></div>
  </div>
</section>

<section class="wrap sec" aria-labelledby="concern-title">
  <h2 id="concern-title" class="lead-line">${t({ en: 'Or start from what bothers you', uk: 'Або почніть з того, що турбує' })}</h2>
  <ul class="concerns">${concerns
    .map((c) => {
      const list = products.filter((p) => p.concerns.includes(c.id) && p.stock > 0);
      return `<li><a href="shop.html?concern=${c.id}"><span class="display">${t(c.name)}</span><span class="concern-packs" aria-hidden="true">${list.slice(0, 3).map((p) => pack(p, 160)).join('')}</span><small>${t({ en: `${list.length} products`, uk: `${list.length} ${list.length < 5 ? 'засоби' : 'засобів'}` })}</small></a></li>`;
    })
    .join('')}</ul>
</section>

<section class="letter">
  <div class="wrap letter-grid">
    <p class="letter-fig" aria-hidden="true">−10%</p>
    <div>
      <h2 class="lead-line">${t({ en: 'Off your first order', uk: 'На перше замовлення' })}</h2>
      <p class="mt-3 max-w-[38ch] text-[17px]">${t({ en: 'Leave your email and we’ll send the code, plus one short letter a month about what actually works.', uk: 'Залиште email, і ми надішлемо код, а далі один короткий лист на місяць про те, що справді працює.' })}</p>
      <form class="letter-form" data-sub novalidate>
        <label class="sr-only" for="sub-email">Email</label>
        <input id="sub-email" type="email" required autocomplete="email" placeholder="name@email.com">
        <button class="btn btn-ink">${t({ en: 'Get the code', uk: 'Отримати код' })}</button>
      </form>
      <p class="mt-3 min-h-6 text-[16px] font-medium" data-sub-msg aria-live="polite"></p>
    </div>
  </div>
</section>
`;

mountChrome();

// Bars grow when the list comes into view
const bars = document.querySelector('[data-bars]');
new IntersectionObserver(([e], io) => e.isIntersecting && (bars.classList.add('is-in'), io.disconnect()), { rootMargin: '0px 0px -25% 0px' }).observe(bars);

// The wordmark and the bottles drift apart a little with the pointer
const opening = document.querySelector('[data-opening]');
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches)
  opening.addEventListener('pointermove', (e) => opening.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3)));

// Routine: morning on peach, evening on black
const section = document.querySelector('.routine');
const box = document.querySelector('[data-routine]');
function renderRoutine(key) {
  const steps = routines[key].map((s) => ({ ...s, p: byId(s.id) }));
  const sum = steps.reduce((s, x) => s + x.p.price, 0);
  section.dataset.time = key;
  document.querySelector('[data-routine-title]').textContent = key === 'am' ? t({ en: 'Before coffee', uk: 'До кави' }) : t({ en: 'After the day', uk: 'Після дня' });
  box.innerHTML = `<ol class="shelf">${steps
    .map((s, i) => `<li style="--i:${i}"><a href="product.html?id=${s.p.id}">${pack(s.p, 420)}</a><p><b>${t(s.step)}</b>${t(s.p.name)}<span>${money(s.p.price)}</span></p></li>`)
    .join('')}</ol>
  <div class="shelf-foot"><p><b>${money(sum)}</b> ${t({ en: 'for all four, delivery is free', uk: 'за всі чотири, доставка безкоштовна' })}</p>
    <button class="btn" data-add-routine="${key}">${t({ en: 'Add all four to bag', uk: 'Додати всі чотири' })}</button></div>`;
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
