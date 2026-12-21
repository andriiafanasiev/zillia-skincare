import { t } from './lib/i18n.js';
import { byId, img } from './data.js';
import { mountChrome, money, icons, esc } from './chrome.js';
import { cart, totals, orders } from './store.js';

const page = document.querySelector('[data-page]');
const cities = ['Київ', 'Львів', 'Одеса', 'Дніпро', 'Харків', 'Вінниця', 'Запоріжжя', 'Івано-Франківськ', 'Полтава', 'Тернопіль', 'Ужгород', 'Чернівці', 'Луцьк', 'Рівне', 'Житомир'];

function summary(lines) {
  const { subtotal, shipping, total } = totals(lines);
  return `<ul class="divide-y divide-ink/10">${lines
    .map((l) => {
      const p = byId(l.id);
      return `<li class="flex items-center gap-4 py-4">
      <span class="relative grid h-16 w-14 shrink-0 place-items-center rounded-xl bg-clay p-1.5"><img src="${img(p.photo, 256)}" alt="" class="h-full w-full object-contain"><span class="absolute -right-0 -top-0 grid h-5 min-w-5 place-items-center rounded-full bg-moss px-1 text-[11px] text-paper">${l.qty}</span></span>
      <span class="min-w-0 flex-1 text-[14px] leading-snug">${t(p.name)}<span class="block text-ink/55">${p.vol}</span></span>
      <span class="text-[14px] font-medium">${money(p.price * l.qty)}</span></li>`;
    })
    .join('')}</ul>
  <dl class="mt-4 space-y-1.5 border-t hair pt-4 text-[15px]">
    <div class="flex justify-between"><dt class="muted">${t({ en: 'Subtotal', uk: 'Товари' })}</dt><dd>${money(subtotal)}</dd></div>
    <div class="flex justify-between"><dt class="muted">${t({ en: 'Delivery', uk: 'Доставка' })}</dt><dd>${shipping ? money(shipping) : t({ en: 'Free', uk: 'Безкоштовно' })}</dd></div>
    <div class="flex justify-between pt-2 text-xl font-medium"><dt>${t({ en: 'Total', uk: 'Разом' })}</dt><dd>${money(total)}</dd></div>
  </dl>`;
}

function renderForm() {
  const lines = cart.items();
  if (!lines.length) {
    page.innerHTML = `<section class="wrap py-24 text-center"><h1 class="display text-[clamp(2.4rem,5vw,4rem)]">${t({ en: 'Your bag is empty', uk: 'Кошик порожній' })}</h1>
      <p class="muted mx-auto mt-4 max-w-[40ch]">${t({ en: 'Add something first, then come back to check out.', uk: 'Спершу додайте щось у кошик, а тоді повертайтеся оформити замовлення.' })}</p>
      <a href="shop.html" class="btn btn-ink mt-8">${t({ en: 'Go to shop', uk: 'До каталогу' })}</a></section>`;
    return;
  }
  page.innerHTML = `
  <section class="wrap pt-8 lg:pt-12">
    <h1 class="display text-[clamp(2.4rem,5vw,4rem)]">${t({ en: 'Checkout', uk: 'Оформлення замовлення' })}</h1>
  </section>
  <div class="wrap mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
    <form class="space-y-10" novalidate data-form>
      <div class="bg-mist p-4 text-sm">
        <p>${t({en:'Use example details. Your order stays in this browser. No payment or shipping.', uk:'Використайте умовні дані. Замовлення залишиться в цьому браузері, без оплати й відправлення.'})}</p>
        <button type="button" data-example class="underline mt-2">${t({en:'Fill example details',uk:'Підставити умовні дані'})}</button>
      </div>
      <fieldset class="space-y-4">
        <legend class="mb-4 text-lg font-medium">${t({ en: 'Contact', uk: 'Контакти' })}</legend>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="field"><label for="name">${t({ en: 'First and last name', uk: 'Ім’я та прізвище' })}</label><input class="input" id="name" name="name" autocomplete="name" required><span class="err" hidden></span></div>
          <div class="field"><label for="phone">${t({ en: 'Phone', uk: 'Телефон' })}</label><input class="input" id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 67 123 45 67" required><span class="err" hidden></span></div>
        </div>
        <div class="field"><label for="email">${t({ en: 'Email (optional, for the receipt)', uk: 'Email (необов’язково, для чека)' })}</label><input class="input" id="email" name="email" type="email" autocomplete="email"><span class="err" hidden></span></div>
      </fieldset>
      <fieldset class="space-y-4">
        <legend class="mb-4 text-lg font-medium">${t({ en: 'Delivery', uk: 'Доставка' })}</legend>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="opt"><input type="radio" name="method" value="branch" checked><span><b class="block font-medium">${t({ en: 'Nova Poshta branch', uk: 'Відділення Нової Пошти' })}</b><span class="text-[14px] text-ink/60">${t({ en: 'or parcel locker, 1–3 days', uk: 'або поштомат, 1–3 дні' })}</span></span></label>
          <label class="opt"><input type="radio" name="method" value="courier"><span><b class="block font-medium">${t({ en: 'Courier to the door', uk: 'Кур’єр до дверей' })}</b><span class="text-[14px] text-ink/60">${t({ en: '1–2 days, same price', uk: '1–2 дні, та сама ціна' })}</span></span></label>
        </div>
        <div class="grid gap-4 sm:grid-cols-[1fr_1.4fr]">
          <div class="field"><label for="city">${t({ en: 'City', uk: 'Місто' })}</label><input class="input" id="city" name="city" list="cities" autocomplete="address-level2" required><datalist id="cities">${cities.map((c) => `<option value="${c}">`).join('')}</datalist><span class="err" hidden></span></div>
          <div class="field"><label for="branch" data-branch-label>${t({ en: 'Branch number or address', uk: 'Номер відділення чи поштомату' })}</label><input class="input" id="branch" name="branch" required><span class="err" hidden></span></div>
        </div>
      </fieldset>
      <fieldset class="space-y-4">
        <legend class="mb-4 text-lg font-medium">${t({ en: 'Payment', uk: 'Оплата' })}</legend>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="opt"><input type="radio" name="pay" value="card" checked><span><b class="block font-medium">${t({ en: 'Card online', uk: 'Карткою онлайн' })}</b><span class="text-[14px] text-ink/60">${t({ en: 'Apple Pay, Google Pay, Visa, Mastercard', uk: 'Apple Pay, Google Pay, Visa, Mastercard' })}</span></span></label>
          <label class="opt"><input type="radio" name="pay" value="cod"><span><b class="block font-medium">${t({ en: 'On delivery', uk: 'При отриманні' })}</b><span class="text-[14px] text-ink/60">${t({ en: 'Nova Poshta adds a 2% fee', uk: 'Нова Пошта бере комісію 2%' })}</span></span></label>
        </div>
        <div class="field"><label for="note">${t({ en: 'Comment for us (optional)', uk: 'Коментар до замовлення (необов’язково)' })}</label><textarea class="input" id="note" name="note" rows="3"></textarea></div>
      </fieldset>

      <button class="btn btn-ink h-14 w-full text-base" type="submit">${t({ en: 'Save order for', uk: 'Зберегти на' })} ${money(totals(lines).total)}</button>
    </form>
    <aside class="lg:sticky lg:top-24 lg:self-start">
      <div class="rounded-[22px] bg-mist p-5 lg:p-6">
        <h2 class="mb-2 text-lg font-medium">${t({ en: 'Your order', uk: 'Ваше замовлення' })}</h2>
        ${summary(lines)}
      </div>
    </aside>
  </div>`;
  bind(lines);
}

const msg = {
  name: { en: 'Enter your first and last name', uk: 'Вкажіть ім’я та прізвище' },
  phone: { en: 'Enter a Ukrainian number: +380 and 9 digits', uk: 'Вкажіть номер у форматі +380 і 9 цифр' },
  email: { en: 'This email looks incomplete', uk: 'Email виглядає неповним' },
  city: { en: 'Enter the city', uk: 'Вкажіть місто' },
  branch: { en: 'Enter the branch number or address', uk: 'Вкажіть відділення чи адресу' },
};

function bind(lines) {
  const form = document.querySelector('[data-form]');
  const phone = form.phone;
  form.querySelector('[data-example]').onclick = () => {
    for (const [key, value] of Object.entries({name: 'Олена Квітка', phone:'+380 00 000 00 00', city:'Львів', branch:'№ 1', email:'olena@example.com'})) {
      const input = form.elements.namedItem(key);
      input.value = value;
      input.dispatchEvent(new Event('input', {bubbles:true}));
    }
  };
  phone.addEventListener('focus', () => {
    if (!phone.value) phone.value = '+380 ';
  });
  phone.addEventListener('input', () => {
    let d = phone.value.replace(/\D/g, '');
    if (!d.startsWith('380')) d = '380' + d.replace(/^0+/, '');
    d = d.slice(0, 12);
    const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
    phone.value = '+' + p.join(' ');
  });
  form.querySelectorAll('[name=method]').forEach((r) =>
    r.addEventListener('change', () => {
      const courier = form.method.value === 'courier';
      document.querySelector('[data-branch-label]').textContent = courier ? t({ en: 'Street, house, flat', uk: 'Вулиця, будинок, квартира' }) : t({ en: 'Branch number or address', uk: 'Номер відділення чи поштомату' });
    }),
  );

  const check = (el) => {
    const v = el.value.trim();
    let bad = false;
    if (el.name === 'name') bad = v.split(/\s+/).filter(Boolean).length < 2;
    if (el.name === 'phone') bad = v.replace(/\D/g, '').length !== 12;
    if (el.name === 'email') bad = v !== '' && !/^\S+@\S+\.\S{2,}$/.test(v);
    if (el.name === 'city' || el.name === 'branch') bad = v.length < 2;
    const err = el.parentElement.querySelector('.err');
    el.setAttribute('aria-invalid', String(bad));
    if (err) {
      err.hidden = !bad;
      err.textContent = bad ? t(msg[el.name]) : '';
      if (bad) el.setAttribute('aria-describedby', (err.id = `${el.name}-err`));
    }
    return !bad;
  };
  const fields = ['name', 'phone', 'email', 'city', 'branch'].map((n) => form[n]);
  fields.forEach((el) => el.addEventListener('blur', () => el.getAttribute('aria-invalid') && check(el)));
  fields.forEach((el) => el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && check(el)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = fields.filter((el) => !check(el));
    if (bad.length) return bad[0].focus();
    const { shipping } = totals(lines);
    const courier = form.method.value === 'courier';
    const o = orders.create({
      name: form.name.value.trim().replace(/\s+/g, ' '),
      phone: form.phone.value,
      email: form.email.value.trim(),
      city: form.city.value.trim(),
      branch: (courier ? t({ en: 'Courier, ', uk: 'Кур’єр, ' }) : '') + form.branch.value.trim(),
      pay: form.pay.value,
      note: form.note.value.trim(),
      items: lines.map((l) => ({ id: l.id, qty: l.qty, price: byId(l.id).price })),
      shipping,
    });
    cart.clear();
    done(o);
  });
}

function done(o) {
  scrollTo(0, 0);
  page.innerHTML = `
  <section class="wrap grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-20">
    <div class="reveal">
      <span class="grid h-14 w-14 place-items-center rounded-full bg-moss text-paper">${icons.check}</span>
      <h1 class="display mt-8 text-[clamp(2.4rem,5vw,4.2rem)]">${t({ en: `Order #${o.id} saved`, uk: `Замовлення №${o.id} збережено` })}</h1>
      <p class="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink/70">${t({ en: 'Saved in this browser only. No payment or shipping.', uk: 'Збережено тільки в цьому браузері. Без оплати та відправлення.' })}</p>
      <div class="mt-10 rounded-[22px] bg-ink p-6 text-paper lg:p-8">
        <p class="display text-2xl">${t({ en: 'Now look behind the counter', uk: 'А тепер погляньте за прилавок' })}</p>
        <p class="mt-3 max-w-[44ch] text-[15px] text-paper/65">${t({ en: 'Your order has just landed in the shop’s CRM with the status “New”. Open it, confirm it, add a tracking number and mark it delivered.', uk: 'Ваше замовлення щойно з’явилося в CRM магазину зі статусом «Нове». Відкрийте його, підтвердьте, додайте ТТН і позначте доставленим.' })}</p>
        <a href="admin.html?order=${o.id}" class="btn mt-6 bg-paper text-ink hover:bg-white">${t({ en: 'Open order in the CRM', uk: 'Відкрити замовлення в CRM' })} ${icons.arrow}</a>
      </div>
    </div>
    <aside class="rounded-[22px] bg-mist p-5 lg:self-start lg:p-6">
      <h2 class="mb-2 text-lg font-medium">${t({ en: 'Summary', uk: 'Підсумок' })}</h2>
      ${summary(o.items)}
      <p class="mt-5 border-t hair pt-4 text-[14px] text-ink/65">${esc(o.city)}, ${esc(o.branch)}<br>${o.pay === 'card' ? t({ en: 'Card online', uk: 'Карткою онлайн' }) : t({ en: 'Pay on delivery', uk: 'Оплата при отриманні' })}</p>
    </aside>
  </section>`;
}

mountChrome();
renderForm();
