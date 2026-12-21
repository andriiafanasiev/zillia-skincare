// CRM: the shop's order desk. Reads and writes the same localStorage as the storefront.
import { lang, t, langSwitch } from './lib/i18n.js';
import { byId, img } from './data.js';
import { orders, orderTotal, STATUSES } from './store.js';
import { logo, money, icons, esc, toast } from './chrome.js';

const root = document.querySelector('[data-page]');
const SESSION = 'zillia.crm';
const params = new URLSearchParams(location.search);

const S = {
  new: { en: 'New', uk: 'Нове' },
  confirmed: { en: 'Confirmed', uk: 'Підтверджено' },
  shipped: { en: 'Shipped', uk: 'Відправлено' },
  delivered: { en: 'Delivered', uk: 'Доставлено' },
  cancelled: { en: 'Cancelled', uk: 'Скасовано' },
};
const pill = (s) => `<span class="st st-${s}">${t(S[s])}</span>`;
const locale = lang === 'uk' ? 'uk-UA' : 'en-GB';
const fmtTime = (ms) => new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(ms);
const fmtDate = (ms) => {
  const d = new Date(ms);
  const today = new Date();
  const y = new Date(Date.now() - 864e5);
  if (d.toDateString() === today.toDateString()) return `${t({ en: 'Today', uk: 'Сьогодні' })}, ${fmtTime(ms)}`;
  if (d.toDateString() === y.toDateString()) return `${t({ en: 'Yesterday', uk: 'Вчора' })}, ${fmtTime(ms)}`;
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ms);
};
const ago = (ms) => {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return t({ en: 'just now', uk: 'щойно' });
  if (m < 60) return t({ en: `${m} min ago`, uk: `${m} хв тому` });
  const h = Math.round(m / 60);
  if (h < 24) return t({ en: `${h} h ago`, uk: `${h} год тому` });
  return fmtDate(ms);
};
const payLabel = (o) =>
  o.pay === 'card' ? t({ en: 'Card', uk: 'Картка' }) : t({ en: 'On delivery', uk: 'Накладений платіж' });
const thumbs = (o) =>
  `<span class="thumbs">${o.items
    .slice(0, 3)
    .map((l) => `<span><img src="${img(byId(l.id).photo, 256)}" alt="" loading="lazy" class="!object-contain p-0.5"></span>`)
    .join('')}</span>`;

const view = { status: 'all', q: '', pay: 'all', mode: localStorage.getItem('zillia.view') || 'table', open: null, fresh: new Set() };

/* ---------- Sign-in gate ---------- */
function gate() {
  root.innerHTML = `
  <div class="grid min-h-svh place-items-center p-5">
    <div class="panel w-full max-w-[420px] p-7 sm:p-9">
      <div class="flex items-center justify-between">${logo()}<span class="rounded-full bg-ink px-2.5 py-1 text-[12px] text-paper">CRM</span></div>
      <h1 class="display mt-10 text-[2.2rem]">${t({ en: 'Order desk', uk: 'Робоче місце менеджера' })}</h1>
      <p class="muted mt-3 text-[15px] leading-relaxed">${t({ en: 'Manage orders saved in this browser. Changes stay on this device.', uk: 'Керуйте замовленнями з цього браузера. Усі зміни залишаються на пристрої.' })}</p>
      <div class="mt-8 flex items-center gap-3 rounded-[14px] bg-mist p-3.5">
        <span class="grid h-10 w-10 place-items-center rounded-full bg-moss text-[15px] font-medium text-paper">О</span>
        <span class="text-[14px] leading-tight"><b class="block font-medium">${t({ en: 'Olena, manager', uk: 'Олена, менеджерка' })}</b><span class="text-ink/55">Zillia · CRM</span></span>
      </div>
      <button class="btn btn-ink mt-4 w-full" data-enter>${t({ en: 'Open workspace', uk: 'Відкрити CRM' })} ${icons.arrow}</button>
      <div class="mt-6 flex items-center justify-between text-[13px]">
        <a href="index.html" class="text-ink/60 hover:text-ink">← ${t({ en: 'Back to the shop', uk: 'Назад у магазин' })}</a>
        <div class="lang flex items-center" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="uk">UA</button></div>
      </div>
    </div>
  </div>`;
  langSwitch();
  root.querySelector('[data-enter]').addEventListener('click', () => {
    try { sessionStorage.setItem(SESSION, '1'); } catch {}
    app();
  });
}

/* ---------- App shell ---------- */
function app() {
  root.innerHTML = `
  <div class="lg:grid lg:min-h-svh lg:grid-cols-[232px_1fr]">
    <aside class="flex items-center justify-between gap-4 border-b border-ink/10 bg-ink px-4 py-3 text-paper lg:sticky lg:top-0 lg:h-svh lg:flex-col lg:items-stretch lg:justify-start lg:border-0 lg:px-4 lg:py-6">
      <a href="index.html" class="flex items-center gap-2 lg:px-2" aria-label="${t({ en: 'To the shop', uk: 'До магазину' })}">${logo('[&_path:first-child]:fill-paper [&_path:last-child]:stroke-ink')}<span class="rounded-full bg-paper/12 px-2 py-0.5 text-[11px]">CRM</span></a>
      <nav class="hidden lg:mt-10 lg:block" aria-label="CRM">
        <a href="admin.html" class="flex items-center justify-between rounded-[10px] bg-paper/10 px-3 py-2.5 text-[15px]" aria-current="page"><span class="flex items-center gap-3">${icons.bag}${t({ en: 'Orders', uk: 'Замовлення' })}</span><span class="cart-count bg-amber" data-new-count>0</span></a>
      </nav>
      <div class="flex items-center gap-2 lg:mt-auto lg:flex-col lg:items-stretch lg:gap-1">
        <div class="lang lang-dark hidden items-center lg:mb-4 lg:flex lg:px-2" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="uk">UA</button></div>
        <a href="index.html" class="rounded-[10px] px-3 py-2 text-[14px] text-paper/70 hover:bg-paper/10 hover:text-paper">${t({ en: 'Open the shop', uk: 'Відкрити магазин' })} ↗</a>
        <button class="hidden rounded-[10px] px-3 py-2 text-left text-[14px] text-paper/70 hover:bg-paper/10 hover:text-paper lg:block" data-reset>${t({ en: 'Reset local data', uk: 'Скинути локальні дані' })}</button>
        <div class="hidden items-center gap-3 border-t border-paper/10 px-2 pt-4 lg:mt-3 lg:flex">
          <span class="grid h-9 w-9 place-items-center rounded-full bg-moss text-[14px]">О</span>
          <span class="text-[13px] leading-tight"><b class="block font-medium">${t({ en: 'Olena', uk: 'Олена' })}</b><button class="text-paper/55 hover:text-paper" data-logout>${t({ en: 'Sign out', uk: 'Вийти' })}</button></span>
        </div>
      </div>
    </aside>
    <main class="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="display text-[clamp(2rem,3.4vw,2.8rem)]">${t({ en: 'Orders', uk: 'Замовлення' })}</h1>
          <p class="muted mt-1 text-[14px]" data-sub></p>
        </div>
        <div class="seg" role="group" aria-label="${t({ en: 'View', uk: 'Вигляд' })}">
          <button aria-selected="${view.mode === 'table'}" data-mode="table">${t({ en: 'Table', uk: 'Таблиця' })}</button>
          <button aria-selected="${view.mode === 'board'}" data-mode="board">${t({ en: 'Board', uk: 'Дошка' })}</button>
        </div>
      </div>
      <div class="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4" data-kpis></div>
      <div class="mt-6 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div class="tabs scroll-x -mx-1 overflow-x-auto px-1" role="group" aria-label="${t({ en: 'Status', uk: 'Статус' })}" data-tabs></div>
        <div class="flex flex-col gap-2 sm:flex-row">
          <label class="relative flex-1 xl:w-72 xl:flex-none">
            <span class="sr-only">${t({ en: 'Search', uk: 'Пошук' })}</span>
            <svg class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>
            <input class="input h-10 rounded-[10px] pl-10 text-[14px]" type="search" placeholder="${t({ en: 'Name, phone or order №', uk: 'Ім’я, телефон або №' })}" data-search>
          </label>
          <label class="sr-only" for="payf">${t({ en: 'Payment', uk: 'Оплата' })}</label>
          <select id="payf" class="input h-10 w-auto rounded-[10px] pr-8 text-[14px]" data-pay>
            <option value="all">${t({ en: 'Any payment', uk: 'Будь-яка оплата' })}</option>
            <option value="paid">${t({ en: 'Paid', uk: 'Оплачені' })}</option>
            <option value="unpaid">${t({ en: 'Not paid', uk: 'Неоплачені' })}</option>
          </select>
        </div>
      </div>
      <div class="mt-4" data-list></div>
    </main>
  </div>
  <div class="side" data-side aria-hidden="true"><div class="side-bg" data-close></div><aside class="side-panel" role="dialog" aria-modal="true" aria-labelledby="o-title" data-side-panel></aside></div>`;
  langSwitch();
  bindApp();
  render();
  const want = params.get('order');
  if (want && orders.get(want)) openOrder(Number(want));
}

function filtered() {
  const q = view.q.trim().toLowerCase();
  const qd = q.replace(/\D/g, '');
  return orders.all().filter((o) => {
    if (view.status !== 'all' && o.status !== view.status) return false;
    if (view.pay === 'paid' && !o.paid) return false;
    if (view.pay === 'unpaid' && o.paid) return false;
    if (!q) return true;
    return o.name.toLowerCase().includes(q) || String(o.id).includes(q) || (qd.length > 2 && o.phone.replace(/\D/g, '').includes(qd));
  });
}

function render() {
  const all = orders.all();
  const count = (s) => all.filter((o) => o.status === s).length;
  const week = all.filter((o) => o.status !== 'cancelled' && Date.now() - o.created < 7 * 864e5);
  document.querySelector('[data-new-count]').textContent = count('new');
  document.querySelector('[data-sub]').textContent = t({ en: `${all.length} orders, ${count('new')} waiting for a call`, uk: `${all.length} замовлень, ${count('new')} чекають на дзвінок` });
  document.title = `${count('new') ? `(${count('new')}) ` : ''}Zillia CRM`;

  document.querySelector('[data-kpis]').innerHTML = [
    [t({ en: 'New, call them', uk: 'Нові, зателефонувати' }), count('new'), 'text-amber'],
    [t({ en: 'To pack and ship', uk: 'Зібрати й відправити' }), count('confirmed'), ''],
    [t({ en: 'On the way', uk: 'У дорозі' }), count('shipped'), ''],
    [t({ en: 'Revenue, 7 days', uk: 'Виручка за 7 днів' }), money(week.reduce((s, o) => s + orderTotal(o), 0)), ''],
  ]
    .map(([l, v, c]) => `<div class="panel kpi"><p class="text-[13px] text-ink/55">${l}</p><p class="mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium tabular-nums ${c}">${v}</p></div>`)
    .join('');

  document.querySelector('[data-tabs]').innerHTML = ['all', ...STATUSES]
    .map((s) => `<button data-status="${s}" aria-pressed="${view.status === s}">${s === 'all' ? t({ en: 'All', uk: 'Усі' }) : t(S[s])}<span class="n">${s === 'all' ? all.length : count(s)}</span></button>`)
    .join('');

  document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.mode === view.mode)));
  const list = document.querySelector('[data-list]');
  const rows = filtered();
  if (view.mode === 'board') return renderBoard(list, rows);
  if (!rows.length) {
    list.innerHTML = `<div class="panel px-6 py-16 text-center"><p class="display text-2xl">${t({ en: 'No orders match', uk: 'Нічого не знайдено' })}</p><p class="muted mt-2 text-[14px]">${t({ en: 'Try another status or clear the search.', uk: 'Спробуйте інший статус або очистьте пошук.' })}</p></div>`;
    return;
  }
  list.innerHTML = `
  <div class="panel hidden overflow-hidden md:block">
    <table class="otable">
      <thead><tr><th>№</th><th>${t({ en: 'Date', uk: 'Дата' })}</th><th>${t({ en: 'Customer', uk: 'Клієнт' })}</th><th>${t({ en: 'Items', uk: 'Товари' })}</th><th>${t({ en: 'Total', uk: 'Сума' })}</th><th>${t({ en: 'Payment', uk: 'Оплата' })}</th><th>${t({ en: 'Status', uk: 'Статус' })}</th></tr></thead>
      <tbody>${rows
        .map(
          (o) => `<tr data-open="${o.id}" tabindex="0" class="${view.fresh.has(o.id) ? 'is-fresh' : ''}" aria-label="${t({ en: 'Order', uk: 'Замовлення' })} ${o.id}">
          <td class="font-medium tabular-nums">${o.id}${o.source === 'site' ? `<span class="ml-1.5 rounded bg-amber/15 px-1.5 py-0.5 text-[11px] text-amber">${t({ en: 'yours', uk: 'ваше' })}</span>` : ''}</td>
          <td class="whitespace-nowrap text-ink/70">${fmtDate(o.created)}</td>
          <td><span class="block font-medium">${esc(o.name)}</span><span class="text-[13px] text-ink/55 tabular-nums">${esc(o.phone)}</span></td>
          <td><span class="flex items-center gap-2">${thumbs(o)}<span class="text-[13px] text-ink/55">${o.items.reduce((s, l) => s + l.qty, 0)} ${t({ en: 'pcs', uk: 'шт.' })}</span></span></td>
          <td class="font-medium tabular-nums">${money(orderTotal(o))}</td>
          <td class="whitespace-nowrap"><span class="${o.paid ? 'text-moss' : 'text-ink/55'}">${o.paid ? t({ en: 'Paid', uk: 'Оплачено' }) : t({ en: 'Not paid', uk: 'Не оплачено' })}</span><span class="block text-[12px] text-ink/45">${payLabel(o)}</span></td>
          <td>${pill(o.status)}</td>
        </tr>`,
        )
        .join('')}</tbody>
    </table>
  </div>
  <ul class="space-y-2.5 md:hidden">${rows
    .map(
      (o) => `<li><button class="panel flex w-full items-center gap-3 p-3.5 text-left ${view.fresh.has(o.id) ? 'ocard is-fresh' : ''}" data-open="${o.id}">
        <span class="min-w-0 flex-1"><span class="flex items-center gap-2 text-[13px] text-ink/55"><b class="font-medium text-ink">№${o.id}</b>${fmtDate(o.created)}</span><span class="mt-0.5 block truncate font-medium">${esc(o.name)}</span><span class="mt-2 flex items-center gap-2">${pill(o.status)}<span class="text-[13px] text-ink/55">${payLabel(o)}</span></span></span>
        <span class="text-right"><span class="block font-medium tabular-nums">${money(orderTotal(o))}</span><span class="mt-2 inline-block">${thumbs(o)}</span></span>
      </button></li>`,
    )
    .join('')}</ul>`;
}

function renderBoard(list, rows) {
  list.innerHTML = `<div class="scroll-x -mx-4 flex gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">${STATUSES.filter((s) => view.status === 'all' || s === view.status)
    .map((s) => {
      const items = rows.filter((o) => o.status === s);
      return `<section class="col" data-col="${s}" aria-label="${t(S[s])}">
        <h2 class="flex items-center justify-between px-1.5 pb-2.5 pt-1">${pill(s)}<span class="text-[13px] text-ink/50 tabular-nums">${items.length}</span></h2>
        <ul class="flex min-h-24 flex-col gap-2">${items
          .map(
            (o) => `<li class="ocard ${view.fresh.has(o.id) ? 'is-fresh' : ''}" draggable="true" data-card="${o.id}" data-open="${o.id}" tabindex="0">
              <div class="flex items-center justify-between text-[13px]"><b class="font-medium">№${o.id}</b><span class="text-ink/50">${ago(o.created)}</span></div>
              <p class="mt-1 truncate text-[14px]">${esc(o.name)}</p>
              <div class="mt-2.5 flex items-center justify-between">${thumbs(o)}<span class="text-[14px] font-medium tabular-nums">${money(orderTotal(o))}</span></div>
            </li>`,
          )
          .join('')}</ul>
      </section>`;
    })
    .join('')}</div>
  <p class="muted mt-1 text-[13px]">${t({ en: 'Drag a card to another column to change its status.', uk: 'Перетягніть картку в іншу колонку, щоб змінити статус.' })}</p>`;
}

/* ---------- Order panel ---------- */
const next = {
  new: { to: 'confirmed', label: { en: 'Confirm order', uk: 'Підтвердити замовлення' } },
  confirmed: { to: 'shipped', label: { en: 'Mark as shipped', uk: 'Позначити відправленим' } },
  shipped: { to: 'delivered', label: { en: 'Mark as delivered', uk: 'Позначити доставленим' } },
};

function openOrder(id) {
  view.open = id;
  const side = document.querySelector('[data-side]');
  drawOrder();
  side.classList.add('open');
  side.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => side.querySelector('[data-close].rounded-full')?.focus(), 60);
  const url = new URL(location.href);
  url.searchParams.set('order', id);
  history.replaceState(null, '', url);
}
function closeOrder() {
  const side = document.querySelector('[data-side]');
  side.classList.remove('open');
  side.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const id = view.open;
  view.open = null;
  const url = new URL(location.href);
  url.searchParams.delete('order');
  history.replaceState(null, '', url);
  document.querySelector(`[data-open="${id}"]`)?.focus();
}

function drawOrder() {
  const o = orders.get(view.open);
  const panel = document.querySelector('[data-side-panel]');
  if (!o) return;
  const order = ['new', 'confirmed', 'shipped', 'delivered'];
  const idx = order.indexOf(o.status);
  const n = next[o.status];
  const sub = o.items.reduce((s, l) => s + l.price * l.qty, 0);
  panel.innerHTML = `
  <header class="flex items-start justify-between gap-4 border-b border-ink/10 bg-white px-5 py-4 sm:px-6">
    <div>
      <div class="flex items-center gap-3"><h2 id="o-title" class="display text-[1.8rem]">№${o.id}</h2>${pill(o.status)}</div>
      <p class="mt-0.5 text-[13px] text-ink/55">${fmtDate(o.created)}${o.source === 'site' ? `, ${t({ en: 'placed by you on the site', uk: 'оформлено вами на сайті' })}` : ''}</p>
    </div>
    <button class="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5" data-close aria-label="${t({ en: 'Close', uk: 'Закрити' })}">${icons.close}</button>
  </header>
  <div class="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
    ${
      o.status === 'cancelled'
        ? `<div class="panel p-4 text-[14px]">${t({ en: 'This order was cancelled.', uk: 'Це замовлення скасовано.' })} <button class="font-medium text-moss underline underline-offset-4" data-set="new">${t({ en: 'Restore it', uk: 'Відновити' })}</button></div>`
        : `<div class="panel p-4 sm:p-5">
        <ol class="steps">${order.map((s, i) => `<li class="${i <= idx ? 'done' : ''}"><i></i>${t(S[s])}</li>`).join('')}</ol>
        ${
          n
            ? `${n.to === 'shipped' ? `<div class="field mt-5"><label for="ttn">${t({ en: 'Nova Poshta tracking number (TTN)', uk: 'Номер ТТН Нової Пошти' })}</label><div class="flex gap-2"><input class="input h-11 tabular-nums" id="ttn" inputmode="numeric" maxlength="14" placeholder="20450000000000" value="${o.ttn}"><button class="btn btn-line btn-sm h-11 shrink-0" data-gen-ttn type="button">${t({ en: 'Create', uk: 'Створити' })}</button></div><span class="err" hidden data-ttn-err>${t({ en: 'A TTN has 14 digits', uk: 'ТТН має 14 цифр' })}</span></div>` : ''}
            <div class="mt-5 flex flex-wrap gap-2"><button class="btn btn-ink btn-sm" data-advance="${n.to}">${t(n.label)}</button>${o.status === 'new' ? `<a class="btn btn-line btn-sm" href="tel:${o.phone.replace(/\s/g, '')}">${t({ en: 'Call', uk: 'Зателефонувати' })}</a>` : ''}<button class="btn btn-sm text-ink/55 hover:text-[#b3261e]" data-set="cancelled">${t({ en: 'Cancel order', uk: 'Скасувати' })}</button></div>`
            : `<p class="mt-4 text-[14px] text-moss">${t({ en: 'Delivered and paid. Nothing left to do.', uk: 'Доставлено й оплачено. Більше нічого робити не треба.' })}</p>`
        }
      </div>`
    }
    <div class="grid gap-4 sm:grid-cols-2">
      <section class="panel p-4 sm:p-5">
        <h3 class="text-[13px] text-ink/55">${t({ en: 'Customer', uk: 'Клієнт' })}</h3>
        <p class="mt-2 font-medium">${esc(o.name)}</p>
        <a class="mt-1 block text-[14px] tabular-nums text-moss hover:underline" href="tel:${o.phone.replace(/\s/g, '')}">${esc(o.phone)}</a>
        ${o.email ? `<a class="block text-[14px] text-ink/70 hover:underline" href="mailto:${esc(o.email)}">${esc(o.email)}</a>` : ''}
        <p class="mt-2 text-[13px] text-ink/55">${(() => {
          const n = orders.all().filter((x) => x.phone === o.phone).length;
          return n > 1 ? t({ en: `${n} orders from this number`, uk: `${n} замовлення з цього номера` }) : t({ en: 'First order', uk: 'Перше замовлення' });
        })()}</p>
      </section>
      <section class="panel p-4 sm:p-5">
        <h3 class="text-[13px] text-ink/55">${t({ en: 'Delivery', uk: 'Доставка' })}</h3>
        <p class="mt-2 font-medium">${esc(o.city)}</p>
        <p class="mt-1 text-[14px] text-ink/70">${esc(o.branch)}</p>
        ${o.ttn ? `<p class="mt-2 text-[13px] text-ink/55">${t({ en: 'TTN', uk: 'ТТН' })} <span class="tabular-nums text-ink">${o.ttn}</span></p>` : ''}
      </section>
    </div>
    <section class="panel p-4 sm:p-5">
      <div class="flex items-center justify-between"><h3 class="text-[13px] text-ink/55">${t({ en: 'Items', uk: 'Товари' })}</h3>
        <label class="flex cursor-pointer items-center gap-2 text-[13px]"><input type="checkbox" class="h-4 w-4 accent-[#2e4a33]" data-paid ${o.paid ? 'checked' : ''}>${t({ en: 'Paid', uk: 'Оплачено' })} (${payLabel(o)})</label></div>
      <ul class="mt-2 divide-y divide-ink/8">${o.items
        .map((l) => {
          const p = byId(l.id);
          return `<li class="flex items-center gap-3 py-3"><span class="grid h-12 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-clay p-1"><img src="${img(p.photo, 256)}" alt="" class="h-full w-full object-contain"></span><span class="min-w-0 flex-1 text-[14px] leading-snug">${t(p.name)}<span class="block text-ink/50">${p.vol} × ${l.qty}</span></span><span class="text-[14px] tabular-nums">${money(l.price * l.qty)}</span></li>`;
        })
        .join('')}</ul>
      <dl class="mt-2 space-y-1 border-t border-ink/10 pt-3 text-[14px]">
        <div class="flex justify-between"><dt class="text-ink/55">${t({ en: 'Items', uk: 'Товари' })}</dt><dd class="tabular-nums">${money(sub)}</dd></div>
        <div class="flex justify-between"><dt class="text-ink/55">${t({ en: 'Delivery', uk: 'Доставка' })}</dt><dd class="tabular-nums">${o.shipping ? money(o.shipping) : t({ en: 'Free', uk: 'Безкоштовно' })}</dd></div>
        <div class="flex justify-between pt-1 text-base font-medium"><dt>${t({ en: 'Total', uk: 'Разом' })}</dt><dd class="tabular-nums">${money(orderTotal(o))}</dd></div>
      </dl>
    </section>
    <section class="panel p-4 sm:p-5">
      <label for="note" class="text-[13px] text-ink/55">${t({ en: 'Manager note', uk: 'Нотатка менеджера' })}</label>
      <textarea id="note" class="input mt-2 min-h-20 text-[14px]" placeholder="${t({ en: 'Only the team sees this', uk: 'Бачить лише команда' })}" data-note>${esc(o.note || '')}</textarea>
      <p class="mt-1.5 h-4 text-[12px] text-moss" data-saved aria-live="polite"></p>
    </section>
    <section class="panel p-4 sm:p-5">
      <h3 class="mb-3 text-[13px] text-ink/55">${t({ en: 'History', uk: 'Історія' })}</h3>
      <ol class="tl">${[...o.history]
        .reverse()
        .map((h) => `<li><b class="font-medium">${t(S[h.status])}</b> <span class="text-ink/50">${fmtDate(h.at)}</span></li>`)
        .join('')}</ol>
    </section>
  </div>`;
}

function bindApp() {
  document.addEventListener('click', (e) => {
    const st = e.target.closest('[data-status]');
    if (st) {
      view.status = st.dataset.status;
      return render();
    }
    const m = e.target.closest('[data-mode]');
    if (m) {
      view.mode = m.dataset.mode;
      try { localStorage.setItem('zillia.view', view.mode); } catch {}
      return render();
    }
    if (e.target.closest('[data-close]')) return closeOrder();
    const op = e.target.closest('[data-open]');
    if (op && !op.closest('[data-side]')) return openOrder(Number(op.dataset.open));
    const adv = e.target.closest('[data-advance]');
    if (adv) {
      const patch = { status: adv.dataset.advance };
      if (patch.status === 'shipped') {
        const inp = document.getElementById('ttn');
        const v = inp.value.replace(/\D/g, '');
        if (v.length !== 14) {
          document.querySelector('[data-ttn-err]').hidden = false;
          inp.setAttribute('aria-invalid', 'true');
          return inp.focus();
        }
        patch.ttn = v;
      }
      orders.update(view.open, patch);
      toast(`${icons.check}<span>№${view.open}: ${t(S[patch.status])}</span>`);
      return refresh();
    }
    const set = e.target.closest('[data-set]');
    if (set) {
      orders.update(view.open, { status: set.dataset.set });
      toast(`<span>№${view.open}: ${t(S[set.dataset.set])}</span>`);
      return refresh();
    }
    if (e.target.closest('[data-gen-ttn]')) {
      document.getElementById('ttn').value = `2045${String(Math.floor(Math.random() * 1e10)).padStart(10, '0')}`;
      document.querySelector('[data-ttn-err]').hidden = true;
      return;
    }
    if (e.target.closest('[data-reset]')) {
      if (!window.confirm(t({
        en:'Replace all orders saved in this browser with the initial examples?',
        uk:'Замінити всі замовлення, збережені в цьому браузері, початковими прикладами?',
      }))) return;
      orders.reset();
      view.fresh.clear();
      toast(`<span>${t({ en: 'Local data restored', uk: 'Локальні дані відновлено' })}</span>`);
      return render();
    }
    if (e.target.closest('[data-logout]')) {
      try { sessionStorage.removeItem(SESSION); } catch {}
      return gate();
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-paid]')) {
      orders.update(view.open, { paid: e.target.checked });
      render();
    }
    if (e.target.matches('[data-pay]')) {
      view.pay = e.target.value;
      render();
    }
  });
  let noteTimer;
  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-search]')) {
      view.q = e.target.value;
      render();
    }
    if (e.target.matches('[data-note]')) {
      clearTimeout(noteTimer);
      const v = e.target.value;
      noteTimer = setTimeout(() => {
        orders.update(view.open, { note: v });
        document.querySelector('[data-saved]').textContent = t({ en: 'Saved', uk: 'Збережено' });
      }, 500);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && view.open) closeOrder();
    if (e.key === 'Enter' && e.target.matches('[data-open]') && !e.target.closest('[data-side]')) openOrder(Number(e.target.dataset.open));
  });

  // Board drag and drop
  let dragId = null;
  document.addEventListener('dragstart', (e) => {
    const c = e.target.closest('[data-card]');
    if (!c) return;
    dragId = Number(c.dataset.card);
    c.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(dragId));
  });
  document.addEventListener('dragend', (e) => e.target.closest?.('[data-card]')?.classList.remove('dragging'));
  document.addEventListener('dragover', (e) => {
    const col = e.target.closest('[data-col]');
    if (!col || dragId == null) return;
    e.preventDefault();
    document.querySelectorAll('[data-col]').forEach((c) => c.classList.toggle('over', c === col));
  });
  document.addEventListener('drop', (e) => {
    const col = e.target.closest('[data-col]');
    document.querySelectorAll('[data-col]').forEach((c) => c.classList.remove('over'));
    if (!col || dragId == null) return;
    e.preventDefault();
    const o = orders.get(dragId);
    if (o && o.status !== col.dataset.col) {
      const patch = { status: col.dataset.col };
      if (patch.status === 'shipped' && !o.ttn) patch.ttn = `2045${String(Math.floor(Math.random() * 1e10)).padStart(10, '0')}`;
      orders.update(dragId, patch);
      toast(`<span>№${dragId}: ${t(S[patch.status])}</span>`);
      render();
    }
    dragId = null;
  });

  // An order placed in another tab arrives here live
  let known = new Set(orders.all().map((o) => o.id));
  orders.onChange((_, external) => {
    if (!external) return;
    {
      const now = orders.all();
      now.filter((o) => !known.has(o.id)).forEach((o) => {
        view.fresh.add(o.id);
        toast(`<span class="h-2 w-2 rounded-full bg-amber"></span><span>${t({ en: `New order №${o.id} from ${o.name.split(' ')[0]}`, uk: `Нове замовлення №${o.id} від ${o.name.split(' ')[0]}` })}</span>`);
      });
      known = new Set(now.map((o) => o.id));
    }
    refresh();
  });
}

function refresh() {
  render();
  if (view.open) drawOrder();
}

let signed = false;
try { signed = sessionStorage.getItem(SESSION) === '1'; } catch {}
// Coming straight from the shop's thank-you page skips the sign-in screen
if (signed || params.has('order')) {
  try { sessionStorage.setItem(SESSION, '1'); } catch {}
  app();
} else gate();
document.documentElement.lang = lang;
