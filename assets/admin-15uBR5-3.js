import{l as N,i as k,t as e,a as A,b as I,o as c,c as h,m,d as f,S as O,e as p,f as T,p as R}from"./chrome-DRVvKgNz.js";const L=document.querySelector("[data-page]"),v="zillia.crm",H=new URLSearchParams(location.search),x={new:{en:"New",uk:"Нове"},confirmed:{en:"Confirmed",uk:"Підтверджено"},shipped:{en:"Shipped",uk:"Відправлено"},delivered:{en:"Delivered",uk:"Доставлено"},cancelled:{en:"Cancelled",uk:"Скасовано"}},$=t=>`<span class="st st-${t}">${e(x[t])}</span>`,P=N==="uk"?"uk-UA":"en-GB",E=t=>new Intl.DateTimeFormat(P,{hour:"2-digit",minute:"2-digit"}).format(t),g=t=>{const l=new Date(t),d=new Date,s=new Date(Date.now()-864e5);return l.toDateString()===d.toDateString()?`${e({en:"Today",uk:"Сьогодні"})}, ${E(t)}`:l.toDateString()===s.toDateString()?`${e({en:"Yesterday",uk:"Вчора"})}, ${E(t)}`:new Intl.DateTimeFormat(P,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(t)},_=t=>{const l=Math.round((Date.now()-t)/6e4);if(l<1)return e({en:"just now",uk:"щойно"});if(l<60)return e({en:`${l} min ago`,uk:`${l} хв тому`});const d=Math.round(l/60);return d<24?e({en:`${d} h ago`,uk:`${d} год тому`}):g(t)},C=t=>t.pay==="card"?e({en:"Card",uk:"Картка"}):e({en:"On delivery",uk:"Накладений платіж"}),q=t=>`<span class="thumbs">${t.items.slice(0,3).map(l=>`<span class="thumb" style="--tile:${T(l.id).tile}">${R(T(l.id),100)}</span>`).join("")}</span>`,i={status:"all",q:"",pay:"all",mode:localStorage.getItem("zillia.view")||"table",open:null,fresh:new Set};function B(){L.innerHTML=`
  <div class="grid min-h-svh place-items-center p-5">
    <div class="panel w-full max-w-[420px] p-7 sm:p-9">
      <div class="flex items-center justify-between">${A()}<span class="rounded-full bg-ink px-2.5 py-1 text-[12px] text-paper">CRM</span></div>
      <h1 class="display mt-10 text-[2.2rem]">${e({en:"Order desk",uk:"Робоче місце менеджера"})}</h1>
      <p class="muted mt-3 text-[15px] leading-relaxed">${e({en:"This is a demo of the shop’s admin panel. No password needed: enter as the manager and try processing orders.",uk:"Це демо адмін-панелі магазину. Пароль не потрібен: увійдіть як менеджер і спробуйте обробити замовлення."})}</p>
      <div class="mt-8 flex items-center gap-3 rounded-[14px] bg-mist p-3.5">
        <span class="grid h-10 w-10 place-items-center rounded-full bg-moss text-[15px] font-medium text-paper">О</span>
        <span class="text-[14px] leading-tight"><b class="block font-medium">${e({en:"Olena, manager",uk:"Олена, менеджерка"})}</b><span class="text-ink/55">manager@zillia.demo</span></span>
      </div>
      <button class="btn btn-ink mt-4 w-full" data-enter>${e({en:"Enter the demo",uk:"Увійти в демо"})} ${k.arrow}</button>
      <div class="mt-6 flex items-center justify-between text-[13px]">
        <a href="index.html" class="text-ink/60 hover:text-ink">← ${e({en:"Back to the shop",uk:"Назад у магазин"})}</a>
        <div class="lang flex items-center" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="uk">UA</button></div>
      </div>
    </div>
  </div>`,I(),L.querySelector("[data-enter]").addEventListener("click",()=>{try{sessionStorage.setItem(v,"1")}catch{}U()})}function U(){L.innerHTML=`
  <div class="lg:grid lg:min-h-svh lg:grid-cols-[232px_1fr]">
    <aside class="flex items-center justify-between gap-4 border-b border-ink/10 bg-ink px-4 py-3 text-paper lg:sticky lg:top-0 lg:h-svh lg:flex-col lg:items-stretch lg:justify-start lg:border-0 lg:px-4 lg:py-6">
      <a href="index.html" class="flex items-center gap-2 lg:px-2" aria-label="${e({en:"To the shop",uk:"До магазину"})}">${A("[&_path:first-child]:fill-paper [&_path:last-child]:stroke-ink")}<span class="rounded-full bg-paper/12 px-2 py-0.5 text-[11px]">CRM</span></a>
      <nav class="hidden lg:mt-10 lg:block" aria-label="CRM">
        <a href="admin.html" class="flex items-center justify-between rounded-[10px] bg-paper/10 px-3 py-2.5 text-[15px]" aria-current="page"><span class="flex items-center gap-3">${k.bag}${e({en:"Orders",uk:"Замовлення"})}</span><span class="cart-count bg-amber" data-new-count>0</span></a>
      </nav>
      <div class="flex items-center gap-2 lg:mt-auto lg:flex-col lg:items-stretch lg:gap-1">
        <div class="lang lang-dark hidden items-center lg:mb-4 lg:flex lg:px-2" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="uk">UA</button></div>
        <a href="index.html" class="rounded-[10px] px-3 py-2 text-[14px] text-paper/70 hover:bg-paper/10 hover:text-paper">${e({en:"Open the shop",uk:"Відкрити магазин"})} ↗</a>
        <button class="hidden rounded-[10px] px-3 py-2 text-left text-[14px] text-paper/70 hover:bg-paper/10 hover:text-paper lg:block" data-reset>${e({en:"Reset demo data",uk:"Скинути демо-дані"})}</button>
        <div class="hidden items-center gap-3 border-t border-paper/10 px-2 pt-4 lg:mt-3 lg:flex">
          <span class="grid h-9 w-9 place-items-center rounded-full bg-moss text-[14px]">О</span>
          <span class="text-[13px] leading-tight"><b class="block font-medium">${e({en:"Olena",uk:"Олена"})}</b><button class="text-paper/55 hover:text-paper" data-logout>${e({en:"Sign out",uk:"Вийти"})}</button></span>
        </div>
      </div>
    </aside>
    <main class="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="display text-[clamp(2rem,3.4vw,2.8rem)]">${e({en:"Orders",uk:"Замовлення"})}</h1>
          <p class="muted mt-1 text-[14px]" data-sub></p>
        </div>
        <div class="seg" role="group" aria-label="${e({en:"View",uk:"Вигляд"})}">
          <button aria-selected="${i.mode==="table"}" data-mode="table">${e({en:"Table",uk:"Таблиця"})}</button>
          <button aria-selected="${i.mode==="board"}" data-mode="board">${e({en:"Board",uk:"Дошка"})}</button>
        </div>
      </div>
      <div class="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4" data-kpis></div>
      <div class="mt-6 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div class="tabs scroll-x -mx-1 overflow-x-auto px-1" role="group" aria-label="${e({en:"Status",uk:"Статус"})}" data-tabs></div>
        <div class="flex flex-col gap-2 sm:flex-row">
          <label class="relative flex-1 xl:w-72 xl:flex-none">
            <span class="sr-only">${e({en:"Search",uk:"Пошук"})}</span>
            <svg class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/></svg>
            <input class="input h-10 rounded-[10px] pl-10 text-[14px]" type="search" placeholder="${e({en:"Name, phone or order №",uk:"Ім’я, телефон або №"})}" data-search>
          </label>
          <label class="sr-only" for="payf">${e({en:"Payment",uk:"Оплата"})}</label>
          <select id="payf" class="input h-10 w-auto rounded-[10px] pr-8 text-[14px]" data-pay>
            <option value="all">${e({en:"Any payment",uk:"Будь-яка оплата"})}</option>
            <option value="paid">${e({en:"Paid",uk:"Оплачені"})}</option>
            <option value="unpaid">${e({en:"Not paid",uk:"Неоплачені"})}</option>
          </select>
        </div>
      </div>
      <div class="mt-4" data-list></div>
    </main>
  </div>
  <div class="side" data-side aria-hidden="true"><div class="side-bg" data-close></div><aside class="side-panel" role="dialog" aria-modal="true" aria-labelledby="o-title" data-side-panel></aside></div>`,I(),Z(),u();const t=H.get("order");t&&c.get(t)&&j(Number(t))}function G(){const t=i.q.trim().toLowerCase(),l=t.replace(/\D/g,"");return c.all().filter(d=>i.status!=="all"&&d.status!==i.status||i.pay==="paid"&&!d.paid||i.pay==="unpaid"&&d.paid?!1:t?d.name.toLowerCase().includes(t)||String(d.id).includes(t)||l.length>2&&d.phone.replace(/\D/g,"").includes(l):!0)}function u(){const t=c.all(),l=a=>t.filter(n=>n.status===a).length,d=t.filter(a=>a.status!=="cancelled"&&Date.now()-a.created<7*864e5);document.querySelector("[data-new-count]").textContent=l("new"),document.querySelector("[data-sub]").textContent=e({en:`${t.length} orders, ${l("new")} waiting for a call`,uk:`${t.length} замовлень, ${l("new")} чекають на дзвінок`}),document.title=`${l("new")?`(${l("new")}) `:""}Zillia CRM`,document.querySelector("[data-kpis]").innerHTML=[[e({en:"New, call them",uk:"Нові, зателефонувати"}),l("new"),"text-amber"],[e({en:"To pack and ship",uk:"Зібрати й відправити"}),l("confirmed"),""],[e({en:"On the way",uk:"У дорозі"}),l("shipped"),""],[e({en:"Revenue, 7 days",uk:"Виручка за 7 днів"}),m(d.reduce((a,n)=>a+f(n),0)),""]].map(([a,n,o])=>`<div class="panel kpi"><p class="text-[13px] text-ink/55">${a}</p><p class="mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium tabular-nums ${o}">${n}</p></div>`).join(""),document.querySelector("[data-tabs]").innerHTML=["all",...O].map(a=>`<button data-status="${a}" aria-pressed="${i.status===a}">${a==="all"?e({en:"All",uk:"Усі"}):e(x[a])}<span class="n">${a==="all"?t.length:l(a)}</span></button>`).join(""),document.querySelectorAll("[data-mode]").forEach(a=>a.setAttribute("aria-selected",String(a.dataset.mode===i.mode)));const s=document.querySelector("[data-list]"),r=G();if(i.mode==="board")return V(s,r);if(!r.length){s.innerHTML=`<div class="panel px-6 py-16 text-center"><p class="display text-2xl">${e({en:"No orders match",uk:"Нічого не знайдено"})}</p><p class="muted mt-2 text-[14px]">${e({en:"Try another status or clear the search.",uk:"Спробуйте інший статус або очистьте пошук."})}</p></div>`;return}s.innerHTML=`
  <div class="panel hidden overflow-hidden md:block">
    <table class="otable">
      <thead><tr><th>№</th><th>${e({en:"Date",uk:"Дата"})}</th><th>${e({en:"Customer",uk:"Клієнт"})}</th><th>${e({en:"Items",uk:"Товари"})}</th><th>${e({en:"Total",uk:"Сума"})}</th><th>${e({en:"Payment",uk:"Оплата"})}</th><th>${e({en:"Status",uk:"Статус"})}</th></tr></thead>
      <tbody>${r.map(a=>`<tr data-open="${a.id}" tabindex="0" class="${i.fresh.has(a.id)?"is-fresh":""}" aria-label="${e({en:"Order",uk:"Замовлення"})} ${a.id}">
          <td class="font-medium tabular-nums">${a.id}${a.source==="site"?`<span class="ml-1.5 rounded bg-amber/15 px-1.5 py-0.5 text-[11px] text-amber">${e({en:"yours",uk:"ваше"})}</span>`:""}</td>
          <td class="whitespace-nowrap text-ink/70">${g(a.created)}</td>
          <td><span class="block font-medium">${p(a.name)}</span><span class="text-[13px] text-ink/55 tabular-nums">${p(a.phone)}</span></td>
          <td><span class="flex items-center gap-2">${q(a)}<span class="text-[13px] text-ink/55">${a.items.reduce((n,o)=>n+o.qty,0)} ${e({en:"pcs",uk:"шт."})}</span></span></td>
          <td class="font-medium tabular-nums">${m(f(a))}</td>
          <td class="whitespace-nowrap"><span class="${a.paid?"text-moss":"text-ink/55"}">${a.paid?e({en:"Paid",uk:"Оплачено"}):e({en:"Not paid",uk:"Не оплачено"})}</span><span class="block text-[12px] text-ink/45">${C(a)}</span></td>
          <td>${$(a.status)}</td>
        </tr>`).join("")}</tbody>
    </table>
  </div>
  <ul class="space-y-2.5 md:hidden">${r.map(a=>`<li><button class="panel flex w-full items-center gap-3 p-3.5 text-left ${i.fresh.has(a.id)?"ocard is-fresh":""}" data-open="${a.id}">
        <span class="min-w-0 flex-1"><span class="flex items-center gap-2 text-[13px] text-ink/55"><b class="font-medium text-ink">№${a.id}</b>${g(a.created)}</span><span class="mt-0.5 block truncate font-medium">${p(a.name)}</span><span class="mt-2 flex items-center gap-2">${$(a.status)}<span class="text-[13px] text-ink/55">${C(a)}</span></span></span>
        <span class="text-right"><span class="block font-medium tabular-nums">${m(f(a))}</span><span class="mt-2 inline-block">${q(a)}</span></span>
      </button></li>`).join("")}</ul>`}function V(t,l){t.innerHTML=`<div class="scroll-x -mx-4 flex gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">${O.filter(d=>i.status==="all"||d===i.status).map(d=>{const s=l.filter(r=>r.status===d);return`<section class="col" data-col="${d}" aria-label="${e(x[d])}">
        <h2 class="flex items-center justify-between px-1.5 pb-2.5 pt-1">${$(d)}<span class="text-[13px] text-ink/50 tabular-nums">${s.length}</span></h2>
        <ul class="flex min-h-24 flex-col gap-2">${s.map(r=>`<li class="ocard ${i.fresh.has(r.id)?"is-fresh":""}" draggable="true" data-card="${r.id}" data-open="${r.id}" tabindex="0">
              <div class="flex items-center justify-between text-[13px]"><b class="font-medium">№${r.id}</b><span class="text-ink/50">${_(r.created)}</span></div>
              <p class="mt-1 truncate text-[14px]">${p(r.name)}</p>
              <div class="mt-2.5 flex items-center justify-between">${q(r)}<span class="text-[14px] font-medium tabular-nums">${m(f(r))}</span></div>
            </li>`).join("")}</ul>
      </section>`}).join("")}</div>
  <p class="muted mt-1 text-[13px]">${e({en:"Drag a card to another column to change its status.",uk:"Перетягніть картку в іншу колонку, щоб змінити статус."})}</p>`}const Y={new:{to:"confirmed",label:{en:"Confirm order",uk:"Підтвердити замовлення"}},confirmed:{to:"shipped",label:{en:"Mark as shipped",uk:"Позначити відправленим"}},shipped:{to:"delivered",label:{en:"Mark as delivered",uk:"Позначити доставленим"}}};function j(t){i.open=t;const l=document.querySelector("[data-side]");z(),l.classList.add("open"),l.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",setTimeout(()=>l.querySelector("[data-close].rounded-full")?.focus(),60);const d=new URL(location.href);d.searchParams.set("order",t),history.replaceState(null,"",d)}function M(){const t=document.querySelector("[data-side]");t.classList.remove("open"),t.setAttribute("aria-hidden","true"),document.body.style.overflow="";const l=i.open;i.open=null;const d=new URL(location.href);d.searchParams.delete("order"),history.replaceState(null,"",d),document.querySelector(`[data-open="${l}"]`)?.focus()}function z(){const t=c.get(i.open),l=document.querySelector("[data-side-panel]");if(!t)return;const d=["new","confirmed","shipped","delivered"],s=d.indexOf(t.status),r=Y[t.status],a=t.items.reduce((n,o)=>n+o.price*o.qty,0);l.innerHTML=`
  <header class="flex items-start justify-between gap-4 border-b border-ink/10 bg-white px-5 py-4 sm:px-6">
    <div>
      <div class="flex items-center gap-3"><h2 id="o-title" class="display text-[1.8rem]">№${t.id}</h2>${$(t.status)}</div>
      <p class="mt-0.5 text-[13px] text-ink/55">${g(t.created)}${t.source==="site"?`, ${e({en:"placed by you on the site",uk:"оформлено вами на сайті"})}`:""}</p>
    </div>
    <button class="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5" data-close aria-label="${e({en:"Close",uk:"Закрити"})}">${k.close}</button>
  </header>
  <div class="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
    ${t.status==="cancelled"?`<div class="panel p-4 text-[14px]">${e({en:"This order was cancelled.",uk:"Це замовлення скасовано."})} <button class="font-medium text-moss underline underline-offset-4" data-set="new">${e({en:"Restore it",uk:"Відновити"})}</button></div>`:`<div class="panel p-4 sm:p-5">
        <ol class="steps">${d.map((n,o)=>`<li class="${o<=s?"done":""}"><i></i>${e(x[n])}</li>`).join("")}</ol>
        ${r?`${r.to==="shipped"?`<div class="field mt-5"><label for="ttn">${e({en:"Nova Poshta tracking number (TTN)",uk:"Номер ТТН Нової Пошти"})}</label><div class="flex gap-2"><input class="input h-11 tabular-nums" id="ttn" inputmode="numeric" maxlength="14" placeholder="20450000000000" value="${t.ttn}"><button class="btn btn-line btn-sm h-11 shrink-0" data-gen-ttn type="button">${e({en:"Create",uk:"Створити"})}</button></div><span class="err" hidden data-ttn-err>${e({en:"A TTN has 14 digits",uk:"ТТН має 14 цифр"})}</span></div>`:""}
            <div class="mt-5 flex flex-wrap gap-2"><button class="btn btn-ink btn-sm" data-advance="${r.to}">${e(r.label)}</button>${t.status==="new"?`<a class="btn btn-line btn-sm" href="tel:${t.phone.replace(/\s/g,"")}">${e({en:"Call",uk:"Зателефонувати"})}</a>`:""}<button class="btn btn-sm text-ink/55 hover:text-[#b3261e]" data-set="cancelled">${e({en:"Cancel order",uk:"Скасувати"})}</button></div>`:`<p class="mt-4 text-[14px] text-moss">${e({en:"Delivered and paid. Nothing left to do.",uk:"Доставлено й оплачено. Більше нічого робити не треба."})}</p>`}
      </div>`}
    <div class="grid gap-4 sm:grid-cols-2">
      <section class="panel p-4 sm:p-5">
        <h3 class="text-[13px] text-ink/55">${e({en:"Customer",uk:"Клієнт"})}</h3>
        <p class="mt-2 font-medium">${p(t.name)}</p>
        <a class="mt-1 block text-[14px] tabular-nums text-moss hover:underline" href="tel:${t.phone.replace(/\s/g,"")}">${p(t.phone)}</a>
        ${t.email?`<a class="block text-[14px] text-ink/70 hover:underline" href="mailto:${p(t.email)}">${p(t.email)}</a>`:""}
        <p class="mt-2 text-[13px] text-ink/55">${(()=>{const n=c.all().filter(o=>o.phone===t.phone).length;return n>1?e({en:`${n} orders from this number`,uk:`${n} замовлення з цього номера`}):e({en:"First order",uk:"Перше замовлення"})})()}</p>
      </section>
      <section class="panel p-4 sm:p-5">
        <h3 class="text-[13px] text-ink/55">${e({en:"Delivery",uk:"Доставка"})}</h3>
        <p class="mt-2 font-medium">${p(t.city)}</p>
        <p class="mt-1 text-[14px] text-ink/70">${p(t.branch)}</p>
        ${t.ttn?`<p class="mt-2 text-[13px] text-ink/55">${e({en:"TTN",uk:"ТТН"})} <span class="tabular-nums text-ink">${t.ttn}</span></p>`:""}
      </section>
    </div>
    <section class="panel p-4 sm:p-5">
      <div class="flex items-center justify-between"><h3 class="text-[13px] text-ink/55">${e({en:"Items",uk:"Товари"})}</h3>
        <label class="flex cursor-pointer items-center gap-2 text-[13px]"><input type="checkbox" class="h-4 w-4 accent-[#141211]" data-paid ${t.paid?"checked":""}>${t.pay==="card"?e({en:"Paid by card",uk:"Оплачено карткою"}):e({en:"Cash received",uk:"Гроші отримано"})}</label></div>
      <ul class="mt-2 divide-y divide-ink/8">${t.items.map(n=>{const o=T(n.id);return`<li class="flex items-center gap-3 py-3"><span class="thumb h-14 w-11" style="--tile:${o.tile}">${R(o,120)}</span><span class="min-w-0 flex-1 text-[14px] leading-snug">${e(o.name)}<span class="block text-ink/50">${o.vol} × ${n.qty}</span></span><span class="text-[14px] tabular-nums">${m(n.price*n.qty)}</span></li>`}).join("")}</ul>
      <dl class="mt-2 space-y-1 border-t border-ink/10 pt-3 text-[14px]">
        <div class="flex justify-between"><dt class="text-ink/55">${e({en:"Items",uk:"Товари"})}</dt><dd class="tabular-nums">${m(a)}</dd></div>
        <div class="flex justify-between"><dt class="text-ink/55">${e({en:"Delivery",uk:"Доставка"})}</dt><dd class="tabular-nums">${t.shipping?m(t.shipping):e({en:"Free",uk:"Безкоштовно"})}</dd></div>
        <div class="flex justify-between pt-1 text-base font-medium"><dt>${e({en:"Total",uk:"Разом"})}</dt><dd class="tabular-nums">${m(f(t))}</dd></div>
      </dl>
    </section>
    <section class="panel p-4 sm:p-5">
      <label for="note" class="text-[13px] text-ink/55">${e({en:"Manager note",uk:"Нотатка менеджера"})}</label>
      <textarea id="note" class="input mt-2 min-h-20 text-[14px]" placeholder="${e({en:"Only the team sees this",uk:"Бачить лише команда"})}" data-note>${p(t.note||"")}</textarea>
      <p class="mt-1.5 h-4 text-[12px] text-moss" data-saved aria-live="polite"></p>
    </section>
    <section class="panel p-4 sm:p-5">
      <h3 class="mb-3 text-[13px] text-ink/55">${e({en:"History",uk:"Історія"})}</h3>
      <ol class="tl">${[...t.history].reverse().map(n=>`<li><b class="font-medium">${e(x[n.status])}</b> <span class="text-ink/50">${g(n.at)}</span></li>`).join("")}</ol>
    </section>
  </div>`}function Z(){document.addEventListener("click",s=>{const r=s.target.closest("[data-status]");if(r)return i.status=r.dataset.status,u();const a=s.target.closest("[data-mode]");if(a){i.mode=a.dataset.mode;try{localStorage.setItem("zillia.view",i.mode)}catch{}return u()}if(s.target.closest("[data-close]"))return M();const n=s.target.closest("[data-open]");if(n&&!n.closest("[data-side]"))return j(Number(n.dataset.open));const o=s.target.closest("[data-advance]");if(o){const b={status:o.dataset.advance};if(b.status==="shipped"){const w=document.getElementById("ttn"),D=w.value.replace(/\D/g,"");if(D.length!==14)return document.querySelector("[data-ttn-err]").hidden=!1,w.setAttribute("aria-invalid","true"),w.focus();b.ttn=D}return c.update(i.open,b),h(`${k.check}<span>№${i.open}: ${e(x[b.status])}</span>`),S()}const y=s.target.closest("[data-set]");if(y)return c.update(i.open,{status:y.dataset.set}),h(`<span>№${i.open}: ${e(x[y.dataset.set])}</span>`),S();if(s.target.closest("[data-gen-ttn]")){document.getElementById("ttn").value=`2045${String(Math.floor(Math.random()*1e10)).padStart(10,"0")}`,document.querySelector("[data-ttn-err]").hidden=!0;return}if(s.target.closest("[data-reset]"))return c.reset(),i.fresh.clear(),h(`<span>${e({en:"Demo data restored",uk:"Демо-дані відновлено"})}</span>`),u();if(s.target.closest("[data-logout]")){try{sessionStorage.removeItem(v)}catch{}return B()}}),document.addEventListener("change",s=>{s.target.matches("[data-paid]")&&(c.update(i.open,{paid:s.target.checked}),u()),s.target.matches("[data-pay]")&&(i.pay=s.target.value,u())});let t;document.addEventListener("input",s=>{if(s.target.matches("[data-search]")&&(i.q=s.target.value,u()),s.target.matches("[data-note]")){clearTimeout(t);const r=s.target.value;t=setTimeout(()=>{c.update(i.open,{note:r}),document.querySelector("[data-saved]").textContent=e({en:"Saved",uk:"Збережено"})},500)}}),document.addEventListener("keydown",s=>{s.key==="Escape"&&i.open&&M(),s.key==="Enter"&&s.target.matches("[data-open]")&&!s.target.closest("[data-side]")&&j(Number(s.target.dataset.open))});let l=null;document.addEventListener("dragstart",s=>{const r=s.target.closest("[data-card]");r&&(l=Number(r.dataset.card),r.classList.add("dragging"),s.dataTransfer.effectAllowed="move",s.dataTransfer.setData("text/plain",String(l)))}),document.addEventListener("dragend",s=>s.target.closest?.("[data-card]")?.classList.remove("dragging")),document.addEventListener("dragover",s=>{const r=s.target.closest("[data-col]");!r||l==null||(s.preventDefault(),document.querySelectorAll("[data-col]").forEach(a=>a.classList.toggle("over",a===r)))}),document.addEventListener("drop",s=>{const r=s.target.closest("[data-col]");if(document.querySelectorAll("[data-col]").forEach(n=>n.classList.remove("over")),!r||l==null)return;s.preventDefault();const a=c.get(l);if(a&&a.status!==r.dataset.col){const n={status:r.dataset.col};n.status==="shipped"&&!a.ttn&&(n.ttn=`2045${String(Math.floor(Math.random()*1e10)).padStart(10,"0")}`),c.update(l,n),h(`<span>№${l}: ${e(x[n.status])}</span>`),u()}l=null});let d=new Set(c.all().map(s=>s.id));c.onChange((s,r)=>{if(r){{const a=c.all();a.filter(n=>!d.has(n.id)).forEach(n=>{i.fresh.add(n.id),h(`<span class="h-2 w-2 rounded-full bg-amber"></span><span>${e({en:`New order №${n.id} from ${n.name.split(" ")[0]}`,uk:`Нове замовлення №${n.id} від ${n.name.split(" ")[0]}`})}</span>`)}),d=new Set(a.map(n=>n.id))}S()}})}function S(){u(),i.open&&z()}let F=!1;try{F=sessionStorage.getItem(v)==="1"}catch{}if(F||H.has("order")){try{sessionStorage.setItem(v,"1")}catch{}U()}else B();document.documentElement.lang=N;
