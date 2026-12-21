import{k as n,f as p,t,p as o,m as c,n as $,q as v,g as k,r as h,h as y,s as g}from"./chrome-DRVvKgNz.js";const S=n.filter(e=>e.best).concat(n.filter(e=>!e.best&&e.stock>0)).slice(0,8),w=["ceramide-cream","spf-50","foam-cleanser","clarifying-toner","vitamin-c-serum","eye-serum","barrier-essence"].map(p),l=e=>/^[\d.,]+%$/.test(e.pct)?parseFloat(e.pct.replace(",",".")):0,q=n.filter(l).sort((e,a)=>l(a)-l(e));document.querySelector("[data-page]").innerHTML=`
<section class="opening" data-opening>
  <p class="opening-word" aria-hidden="true"><span>Zillia</span></p>
  <div class="opening-line">${w.map((e,a)=>`<a href="product.html?id=${e.id}" class="stand stand-${e.shape[0]}" style="--i:${a}" aria-label="${t(e.name)}">${o(e,420)}<span class="stand-tip">${t(e.name)}<b>${c(e.price)}</b></span></a>`).join("")}</div>
  <div class="opening-foot">
    <h1>${t({en:"Skincare that tells you what’s inside",uk:"Догляд, що чесно каже, що всередині"})}</h1>
    <div class="flex gap-1.5"><a href="shop.html" class="btn btn-ink">${t({en:"Shop all twelve",uk:"Усі дванадцять"})}</a><a href="#routine" class="btn btn-line">${t({en:"Build a routine",uk:"Скласти ритуал"})}</a></div>
  </div>
</section>

<section id="inside" class="inside" aria-labelledby="inside-title">
  <div class="wrap inside-head">
    <h2 id="inside-title" class="display">${t({en:"This much of the bottle does the work",uk:"Стільки у флаконі справді працює"})}</h2>
    <p>${t({en:"The bars are to scale: the full width of the screen is the whole bottle, the coloured part is the active ingredient. We print the same number on the front.",uk:"Смуги в масштабі: уся ширина екрана це цілий флакон, а кольорова частина це активний інгредієнт. Те саме число друкуємо спереду."})}</p>
  </div>
  <ol data-bars>${q.map(e=>`<li><a href="product.html?id=${e.id}" style="--v:${l(e)}%;--lab:${e.label==="#f4efe9"?"#c98f63":e.label}"><i></i><b>${e.pct}</b><span>${t(e.active).replace(/\s[\d.]+%$/,"")}</span><em>${t(e.name)}</em></a></li>`).join("")}</ol>
</section>

<section class="wrap sec" aria-labelledby="best-title">
  <div class="sec-head"><h2 id="best-title" class="display">${t({en:"Reordered most",uk:"Замовляють знову"})}</h2><a href="shop.html" class="btn btn-ink">${t({en:`All ${n.length} products`,uk:`Усі ${n.length} засобів`})}</a></div>
  <div class="cards">${S.map(e=>$(e)).join("")}</div>
</section>

<section id="routine" class="routine" data-time="am" aria-labelledby="routine-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 id="routine-title" class="display" data-routine-title></h2>
      <div class="seg" role="tablist" aria-label="${t({en:"Time of day",uk:"Час доби"})}">
        <button role="tab" aria-selected="true" data-r="am">${t({en:"Morning",uk:"Ранок"})}</button>
        <button role="tab" aria-selected="false" data-r="pm">${t({en:"Evening",uk:"Вечір"})}</button>
      </div>
    </div>
    <div data-routine></div>
  </div>
</section>

<section class="wrap sec" aria-labelledby="concern-title">
  <h2 id="concern-title" class="lead-line">${t({en:"Or start from what bothers you",uk:"Або почніть з того, що турбує"})}</h2>
  <ul class="concerns">${v.map(e=>{const a=n.filter(s=>s.concerns.includes(e.id)&&s.stock>0);return`<li><a href="shop.html?concern=${e.id}"><span class="display">${t(e.name)}</span><span class="concern-packs" aria-hidden="true">${a.slice(0,3).map(s=>o(s,160)).join("")}</span><small>${t({en:`${a.length} products`,uk:`${a.length} ${a.length<5?"засоби":"засобів"}`})}</small></a></li>`}).join("")}</ul>
</section>

<section class="letter">
  <div class="wrap letter-grid">
    <p class="letter-fig" aria-hidden="true">−10%</p>
    <div>
      <h2 class="lead-line">${t({en:"Off your first order",uk:"На перше замовлення"})}</h2>
      <p class="mt-3 max-w-[38ch] text-[17px]">${t({en:"Leave your email and we’ll send the code, plus one short letter a month about what actually works.",uk:"Залиште email, і ми надішлемо код, а далі один короткий лист на місяць про те, що справді працює."})}</p>
      <form class="letter-form" data-sub novalidate>
        <label class="sr-only" for="sub-email">Email</label>
        <input id="sub-email" type="email" required autocomplete="email" placeholder="name@email.com">
        <button class="btn btn-ink">${t({en:"Get the code",uk:"Отримати код"})}</button>
      </form>
      <p class="mt-3 min-h-6 text-[16px] font-medium" data-sub-msg aria-live="polite"></p>
    </div>
  </div>
</section>
`;k();const d=document.querySelector("[data-bars]");new IntersectionObserver(([e],a)=>e.isIntersecting&&(d.classList.add("is-in"),a.disconnect()),{rootMargin:"0px 0px -25% 0px"}).observe(d);const u=document.querySelector("[data-opening]");matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches&&u.addEventListener("pointermove",e=>u.style.setProperty("--mx",(e.clientX/innerWidth-.5).toFixed(3)));const x=document.querySelector(".routine"),b=document.querySelector("[data-routine]");function f(e){const a=h[e].map(i=>({...i,p:p(i.id)})),s=a.reduce((i,r)=>i+r.p.price,0);x.dataset.time=e,document.querySelector("[data-routine-title]").textContent=e==="am"?t({en:"Before coffee",uk:"До кави"}):t({en:"After the day",uk:"Після дня"}),b.innerHTML=`<ol class="shelf">${a.map((i,r)=>`<li style="--i:${r}"><a href="product.html?id=${i.p.id}">${o(i.p,420)}</a><p><b>${t(i.step)}</b>${t(i.p.name)}<span>${c(i.p.price)}</span></p></li>`).join("")}</ol>
  <div class="shelf-foot"><p><b>${c(s)}</b> ${t({en:"for all four, delivery is free",uk:"за всі чотири, доставка безкоштовна"})}</p>
    <button class="btn" data-add-routine="${e}">${t({en:"Add all four to bag",uk:"Додати всі чотири"})}</button></div>`}f("am");document.querySelectorAll("[data-r]").forEach(e=>e.addEventListener("click",()=>{document.querySelectorAll("[data-r]").forEach(a=>a.setAttribute("aria-selected",String(a===e))),f(e.dataset.r)}));b.addEventListener("click",e=>{const a=e.target.closest("[data-add-routine]");if(!a)return;const s=h[a.dataset.addRoutine];s.slice(0,-1).forEach(i=>y.add(i.id)),g(s.at(-1).id,1)});const m=document.querySelector("[data-sub]");m.addEventListener("submit",e=>{e.preventDefault();const a=m.querySelector("input"),s=/^\S+@\S+\.\S{2,}$/.test(a.value.trim());a.setAttribute("aria-invalid",String(!s)),document.querySelector("[data-sub-msg]").textContent=s?t({en:"Your code: HELLO10. Add it to the order comment at checkout.",uk:"Ваш код: HELLO10. Вкажіть його в коментарі до замовлення."}):t({en:"Check the email, it looks incomplete",uk:"Перевірте email, він виглядає неповним"})});
