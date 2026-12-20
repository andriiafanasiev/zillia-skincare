// Shared storefront chrome: header, mobile menu, cart drawer, footer and toast.
import { lang, t, langSwitch } from './lib/i18n.js';
import { byId, categories, FREE_SHIPPING } from './data.js';
import { pack } from './pack.js';
import { cart, totals } from './store.js';

export const money = (n) => `${n.toLocaleString('uk-UA')} ₴`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export { esc };

export const icons = {
  bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
};

export const logo = (cls = '') => `<span class="logo ${cls}">Zillia</span>`;

const nav = [
  { href: 'shop.html', label: { en: 'Shop all', uk: 'Усі товари' } },
  { href: 'shop.html?cat=serum', label: { en: 'Serums', uk: 'Сироватки' } },
  { href: 'index.html#routine', label: { en: 'Routines', uk: 'Ритуали' } },
  { href: 'index.html#inside', label: { en: 'What’s inside', uk: 'Що всередині' } },
];

export function card(p) {
  const out = p.stock === 0;
  const low = p.stock > 0 && p.stock < 10;
  const tag = out
    ? `<span class="tag tag-out">${t({ en: 'Back soon', uk: 'Скоро буде' })}</span>`
    : low
      ? `<span class="tag">${t({ en: `Only ${p.stock} left`, uk: `Залишилось ${p.stock}` })}</span>`
      : p.badge === 'best'
        ? `<span class="tag tag-best">${t({ en: 'Best seller', uk: 'Бестселер' })}</span>`
        : p.badge === 'new'
          ? `<span class="tag">${t({ en: 'New', uk: 'Новинка' })}</span>`
          : p.badge === 'set'
            ? `<span class="tag">${t({ en: 'Set', uk: 'Набір' })}</span>`
            : '';
  return `<article class="card">
    <a href="product.html?id=${p.id}" class="card-photo" style="--tile:${p.tile}" aria-label="${esc(t(p.name))}">${pack(p, 520)}</a>
    ${tag}
    ${out ? '' : `<button class="quick-add" data-add="${p.id}" aria-label="${t({ en: 'Add to bag', uk: 'Додати в кошик' })}: ${esc(t(p.name))}">${icons.plus}</button>`}
    <div class="card-label">
      <a href="product.html?id=${p.id}" class="card-name">${t(p.name)}</a>
      <div class="card-meta"><span>${money(p.price)}</span>${p.old ? `<s>${money(p.old)}</s>` : ''}<span class="card-active">${t(p.active)}</span></div>
    </div>
  </article>`;
}

/* ---------- Toast ---------- */
let toastTimer;
export function toast(html) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.innerHTML = `<div class="flex items-center gap-3 bg-moss py-2.5 pl-3 pr-5 text-[14px] text-paper shadow-xl">${html}</div>`;
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

export function addToCart(id, qty = 1, btn) {
  const p = byId(id);
  if (!p || p.stock === 0) return;
  cart.add(id, qty);
  if (btn) {
    btn.classList.add('added');
    const prev = btn.innerHTML;
    if (btn.classList.contains('quick-add')) btn.innerHTML = icons.check;
    setTimeout(() => {
      btn.classList.remove('added');
      if (btn.classList.contains('quick-add')) btn.innerHTML = prev;
    }, 1400);
  }
  const c = document.querySelector('[data-cart-count]');
  if (c) {
    c.classList.remove('bump');
    void c.offsetWidth;
    c.classList.add('bump');
  }
  toast(`<span class="thumb h-9 w-9" style="--tile:${p.tile}">${pack(p, 120)}</span><span>${t({ en: 'Added to bag', uk: 'Додано в кошик' })}</span><button class="ml-2 underline underline-offset-4" data-open-cart>${t({ en: 'View', uk: 'Переглянути' })}</button>`);
}

/* ---------- Header, footer, drawer ---------- */
function headerHtml() {
  return `
  <header data-header class="top">
    <a href="index.html" aria-label="Zillia, ${t({ en: 'home', uk: 'головна' })}">${logo()}</a>
    <nav class="top-nav" aria-label="Main">${nav.map((n) => `<a href="${n.href}">${t(n.label)}</a>`).join('')}</nav>
    <div class="top-right">
      <div class="lang hidden sm:flex" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="uk">UA</button></div>
      <button class="bag-btn" data-open-cart aria-label="${t({ en: 'Open bag', uk: 'Відкрити кошик' })}">${t({ en: 'Bag', uk: 'Кошик' })} <span class="cart-count" data-cart-count>0</span></button>
      <button class="menu-btn" data-menu-btn aria-expanded="false" aria-label="${t({ en: 'Menu', uk: 'Меню' })}"><i></i><i></i></button>
    </div>
    <div data-menu hidden class="top-menu">
      <nav aria-label="Mobile">${nav.map((n) => `<a href="${n.href}">${t(n.label)}</a>`).join('')}</nav>
      <div class="lang" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="uk">UA</button></div>
    </div>
  </header>`;
}

function footerHtml() {
  return `
  <footer class="foot">
    <div class="wrap foot-grid">
      <div class="foot-crm">
        <p>${t({ en: 'Place an order and watch it land in the shop’s CRM', uk: 'Оформіть замовлення і подивіться, як воно падає в CRM магазину' })}</p>
        <a href="admin.html" class="btn btn-sand">${t({ en: 'Open the CRM', uk: 'Відкрити CRM' })}</a>
      </div>
      <ul>${categories.map((c) => `<li><a href="shop.html?cat=${c.id}">${t(c.name)}</a></li>`).join('')}</ul>
      <ul>
        <li>${t({ en: `Free delivery over ${money(FREE_SHIPPING)}`, uk: `Безкоштовна доставка від ${money(FREE_SHIPPING)}` })}</li>
        <li>${t({ en: 'Nova Poshta, 1–3 days', uk: 'Нова Пошта, 1–3 дні' })}</li>
        <li>${t({ en: 'Card or cash on delivery', uk: 'Картка або оплата при отриманні' })}</li>
        <li>${t({ en: '14 days to return', uk: '14 днів на повернення' })}</li>
        <li><a href="tel:+380441234567">+380 44 123 45 67</a></li>
      </ul>
    </div>
    <p class="foot-word" aria-hidden="true">Zillia</p>
    <div class="wrap foot-note">
      <p>© 2026 Zillia. ${t({ en: 'Demo website: a fictional brand, no real orders are sent. Packaging mockups from Unsplash.', uk: 'Демо-сайт: вигаданий бренд, реальні замовлення не надсилаються. Мокапи пакування з Unsplash.' })}</p>
      <p>${t({ en: 'Design and development', uk: 'Дизайн і розробка' })}: <a href="https://andriiafanasiev.github.io/portfolio/">${t({ en: 'Andrii Levchenko', uk: 'Андрій Левченко' })}</a></p>
    </div>
  </footer>`;
}

function drawerHtml() {
  return `
  <div class="drawer" data-drawer aria-hidden="true">
    <div class="drawer-bg" data-close-cart></div>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div class="flex items-center justify-between border-b hair px-6 py-5">
        <h2 id="cart-title" class="display text-2xl">${t({ en: 'Your bag', uk: 'Ваш кошик' })}</h2>
        <button class="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5" data-close-cart aria-label="${t({ en: 'Close', uk: 'Закрити' })}">${icons.close}</button>
      </div>
      <div class="flex-1 overflow-y-auto px-6" data-cart-lines></div>
      <div class="border-t hair px-6 py-5" data-cart-foot></div>
    </aside>
  </div>`;
}

export function renderCart() {
  const lines = cart.items();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  document.querySelectorAll('[data-cart-count]').forEach((c) => (c.textContent = count));
  const box = document.querySelector('[data-cart-lines]');
  const foot = document.querySelector('[data-cart-foot]');
  if (!box) return;
  if (!lines.length) {
    box.innerHTML = `<div class="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
      <p class="display text-2xl">${t({ en: 'Your bag is empty', uk: 'Кошик порожній' })}</p>
      <p class="muted max-w-[28ch] text-[15px]">${t({ en: 'Start with a cleanser and an SPF, the two steps that matter most.', uk: 'Почніть з засобу для вмивання і SPF, це два найважливіші кроки.' })}</p>
      <a href="shop.html" class="btn btn-ink mt-2">${t({ en: 'Go to shop', uk: 'До каталогу' })}</a></div>`;
    foot.innerHTML = '';
    return;
  }
  const { subtotal, shipping, total } = totals(lines);
  const left = FREE_SHIPPING - subtotal;
  box.innerHTML = `<ul class="divide-y divide-ink/10">${lines
    .map((l) => {
      const p = byId(l.id);
      return `<li class="flex gap-4 py-5">
        <a href="product.html?id=${p.id}" class="thumb h-24 w-20" style="--tile:${p.tile}">${pack(p, 160)}</a>
        <div class="flex min-w-0 flex-1 flex-col">
          <a href="product.html?id=${p.id}" class="text-[15px] font-medium leading-snug">${t(p.name)}</a>
          <span class="muted text-[13px]">${p.vol}</span>
          <div class="mt-auto flex items-center justify-between pt-2">
            <div class="qty"><button data-qty="${p.id}" data-d="-1" aria-label="${t({ en: 'Less', uk: 'Менше' })}">${icons.minus}</button><span>${l.qty}</span><button data-qty="${p.id}" data-d="1" aria-label="${t({ en: 'More', uk: 'Більше' })}">${icons.plus}</button></div>
            <span class="font-medium">${money(p.price * l.qty)}</span>
          </div>
        </div>
      </li>`;
    })
    .join('')}</ul>`;
  foot.innerHTML = `
    <p class="text-[13px]">${left > 0 ? t({ en: `Add ${money(left)} more for free delivery`, uk: `Ще ${money(left)} до безкоштовної доставки` }) : t({ en: 'Delivery is free', uk: 'Доставка безкоштовна' })}</p>
    <div class="bar mt-2"><i style="width:${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%"></i></div>
    <dl class="mt-5 space-y-1.5 text-[15px]">
      <div class="flex justify-between"><dt class="muted">${t({ en: 'Subtotal', uk: 'Товари' })}</dt><dd>${money(subtotal)}</dd></div>
      <div class="flex justify-between"><dt class="muted">${t({ en: 'Delivery', uk: 'Доставка' })}</dt><dd>${shipping ? money(shipping) : t({ en: 'Free', uk: 'Безкоштовно' })}</dd></div>
      <div class="flex justify-between pt-1 text-lg font-medium"><dt>${t({ en: 'Total', uk: 'Разом' })}</dt><dd>${money(total)}</dd></div>
    </dl>
    <a href="checkout.html" class="btn btn-ink mt-5 w-full">${t({ en: 'Checkout', uk: 'Оформити замовлення' })}</a>`;
}

let lastFocus;
export function openCart() {
  const d = document.querySelector('[data-drawer]');
  lastFocus = document.activeElement;
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => d.querySelector('[data-close-cart].rounded-full')?.focus(), 50);
}
function closeCart() {
  const d = document.querySelector('[data-drawer]');
  d.classList.remove('open');
  d.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocus?.focus?.();
}

export function mountChrome() {
  document.body.insertAdjacentHTML('afterbegin', headerHtml());
  document.body.insertAdjacentHTML('beforeend', footerHtml() + drawerHtml());
  document.documentElement.lang = lang;
  langSwitch();
  renderCart();
  cart.onChange(renderCart);

  const head = document.querySelector('[data-header]');
  const onScroll = () => head.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const mb = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');
  mb.addEventListener('click', () => {
    const open = mb.getAttribute('aria-expanded') !== 'true';
    mb.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    head.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) return addToCart(add.dataset.add, 1, add);
    if (e.target.closest('[data-open-cart]')) return openCart();
    if (e.target.closest('[data-close-cart]')) return closeCart();
    const q = e.target.closest('[data-qty]');
    if (q) {
      const line = cart.items().find((l) => l.id === q.dataset.qty);
      cart.set(q.dataset.qty, Math.min(9, (line?.qty || 0) + Number(q.dataset.d)));
    }
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.querySelector('[data-drawer].open')) closeCart();
  });
}
