// Local data layer. The shop and the CRM share one browser: the cart and every order live in
// localStorage, so an order placed on the site shows up in the admin panel straight away.
// Swapping this file for API calls is all it takes to put a real backend behind both.
import { products, byId, FREE_SHIPPING, SHIPPING } from './data.js';

const CART = 'zillia.cart';
const ORDERS = 'zillia.orders';

const read = (k, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

/* ---------- Cart ---------- */
const cartListeners = new Set();
export const cart = {
  items: () => read(CART, []).filter((l) => byId(l.id)),
  count: () => cart.items().reduce((s, l) => s + l.qty, 0),
  add(id, qty = 1) {
    const items = cart.items();
    const line = items.find((l) => l.id === id);
    if (line) line.qty = Math.min(line.qty + qty, 9);
    else items.push({ id, qty });
    cart.save(items);
  },
  set(id, qty) {
    const items = cart.items().map((l) => (l.id === id ? { ...l, qty } : l)).filter((l) => l.qty > 0);
    cart.save(items);
  },
  clear: () => cart.save([]),
  save(items) {
    write(CART, items);
    cartListeners.forEach((f) => f());
  },
  onChange: (f) => cartListeners.add(f),
};

export function totals(lines) {
  const subtotal = lines.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : SHIPPING;
  return { subtotal, shipping, total: subtotal + shipping };
}

/* ---------- Orders ---------- */
export const STATUSES = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];

// Seed: 26 orders spread over the last two weeks, newest first. Deterministic, so every
// visitor sees the same believable history.
const first = ['Олена', 'Марія', 'Ірина', 'Анна', 'Катерина', 'Юлія', 'Софія', 'Дарина', 'Вікторія', 'Наталія', 'Тетяна', 'Оксана', 'Аліна', 'Христина', 'Богдана', 'Андрій', 'Максим', 'Ольга', 'Діана', 'Людмила'];
const last = ['Коваленко', 'Бондаренко', 'Ткаченко', 'Шевчук', 'Кравчук', 'Мельник', 'Олійник', 'Савченко', 'Руденко', 'Лисенко', 'Гончар', 'Петренко', 'Мороз', 'Павленко', 'Кравець', 'Марченко'];
const cities = [
  ['Київ', 'Відділення №34, вул. Антоновича, 52'],
  ['Львів', 'Відділення №12, вул. Городоцька, 120'],
  ['Одеса', 'Поштомат №5521, ТЦ «Рів’єра»'],
  ['Дніпро', 'Відділення №8, просп. Яворницького, 101'],
  ['Харків', 'Відділення №27, вул. Сумська, 64'],
  ['Вінниця', 'Відділення №3, вул. Келецька, 78'],
  ['Київ', 'Кур’єр, вул. Велика Васильківська, 112, кв. 41'],
  ['Івано-Франківськ', 'Відділення №2, вул. Незалежності, 31'],
  ['Полтава', 'Поштомат №1904, вул. Соборності, 66'],
];
const notes = [
  '',
  '',
  'Подзвонити перед відправкою',
  '',
  'Подарункове пакування, без чека в посилці',
  '',
  'Клієнтка питала про поєднання з ретинолом, порадили через день',
  '',
];

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function seed() {
  const r = rng(42);
  const pick = (arr) => arr[Math.floor(r() * arr.length)];
  const now = Date.now();
  const orders = [];
  const avail = products.filter((p) => p.stock > 0);
  for (let i = 0; i < 26; i++) {
    const age = Math.floor((i / 26) * 14 * 24 * 60 + r() * 300) * 60 * 1000 + 25 * 60 * 1000;
    const created = now - age;
    const n = 1 + Math.floor(r() * 3);
    const items = [];
    for (let k = 0; k < n; k++) {
      const p = pick(avail);
      if (!items.find((l) => l.id === p.id)) items.push({ id: p.id, qty: r() > 0.8 ? 2 : 1, price: p.price });
    }
    const days = age / 864e5;
    let status =
      days < 0.6 ? 'new' : days < 1.6 ? pick(['new', 'confirmed']) : days < 3.5 ? pick(['confirmed', 'shipped', 'shipped']) : pick(['delivered', 'delivered', 'delivered', 'shipped', 'cancelled']);
    const [city, branch] = pick(cities);
    const name = `${pick(first)} ${pick(last)}`;
    const pay = r() > 0.45 ? 'card' : 'cod';
    const sub = items.reduce((s, l) => s + l.price * l.qty, 0);
    const o = {
      id: 1040 + 26 - i,
      created,
      name,
      phone: `+380 ${pick(['67', '50', '63', '93', '97', '66'])} ${String(100 + Math.floor(r() * 899))} ${String(10 + Math.floor(r() * 89))} ${String(10 + Math.floor(r() * 89))}`,
      email: '',
      city,
      branch,
      pay,
      paid: pay === 'card' && status !== 'cancelled' ? true : status === 'delivered',
      items,
      shipping: sub >= FREE_SHIPPING ? 0 : SHIPPING,
      status,
      ttn: '',
      note: pick(notes),
      source: 'seed',
      history: [{ status: 'new', at: created }],
    };
    const steps = { new: [], confirmed: ['confirmed'], shipped: ['confirmed', 'shipped'], delivered: ['confirmed', 'shipped', 'delivered'], cancelled: ['cancelled'] }[status];
    let t = created;
    steps.forEach((s) => {
      t += (2 + r() * 20) * 36e5 * (s === 'delivered' ? 2 : 0.4);
      o.history.push({ status: s, at: Math.min(t, now - 60000) });
    });
    if (['shipped', 'delivered'].includes(status)) o.ttn = `2045${String(Math.floor(r() * 1e10)).padStart(10, '0')}`;
    orders.push(o);
  }
  return orders;
}

const orderListeners = new Set();
export const orders = {
  all() {
    let list = read(ORDERS, null);
    if (!Array.isArray(list)) {
      list = seed();
      write(ORDERS, list);
    }
    return list.sort((a, b) => b.created - a.created);
  },
  get: (id) => orders.all().find((o) => o.id === Number(id)),
  create(data) {
    const list = orders.all();
    const id = Math.max(1040, ...list.map((o) => o.id)) + 1;
    const now = Date.now();
    const o = { ...data, id, created: now, status: 'new', ttn: '', note: data.note || '', source: 'site', paid: false, history: [{ status: 'new', at: now }] };
    list.unshift(o);
    write(ORDERS, list);
    return o;
  },
  update(id, patch) {
    const list = orders.all();
    const o = list.find((x) => x.id === Number(id));
    if (!o) return null;
    if (patch.status && patch.status !== o.status) {
      o.history.push({ status: patch.status, at: Date.now() });
      if (patch.status === 'delivered') o.paid = true;
    }
    Object.assign(o, patch);
    write(ORDERS, list);
    orderListeners.forEach((f) => f(o));
    return o;
  },
  reset() {
    write(ORDERS, seed());
    orderListeners.forEach((f) => f());
  },
  onChange: (f) => orderListeners.add(f),
};

export const orderTotal = (o) => o.items.reduce((s, l) => s + l.price * l.qty, 0) + (o.shipping || 0);

// Another tab (the shop) placed an order or changed the cart
window.addEventListener('storage', (e) => {
  if (e.key === ORDERS) orderListeners.forEach((f) => f(null, true));
  if (e.key === CART) cartListeners.forEach((f) => f());
});
