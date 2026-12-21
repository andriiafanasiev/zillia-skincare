import{f as h,k as m,u as x,t as e,i as n,p as $,q as b,m as i,F as o,n as y,g as k,s as v}from"./chrome-DRVvKgNz.js";const t=h(new URLSearchParams(location.search).get("id"))||m[0],p=x.find(a=>a.id===t.cat);document.title=`${e(t.name)}: Zillia`;const u=m.filter(a=>a.id!==t.id&&a.stock>0&&(a.cat===t.cat||a.concerns.some(s=>t.concerns.includes(s)))).slice(0,4),l=t.stock===0;document.querySelector("[data-page]").innerHTML=`
<section class="pdp">
  <div class="pdp-stage" data-stage style="--tile:${t.tile};--fig:${["#1a1716","#a8431f"].includes(t.tile)?"#e2b392":"#141211"}">
    <p class="pdp-fig" style="--n:${t.pct.length}" aria-hidden="true">${t.pct}</p>
    ${$(t,1e3)}
  </div>
  <div class="pdp-info">
    <nav class="text-[15px] muted" aria-label="${e({en:"Breadcrumbs",uk:"Навігація"})}"><a href="shop.html" class="hover:text-ink">${e({en:"Shop",uk:"Магазин"})}</a> / <a href="shop.html?cat=${p.id}" class="hover:text-ink">${e(p.name)}</a></nav>
    <h1 class="display mt-4 text-[clamp(3.4rem,7vw,7rem)]">${e(t.name)}</h1>
    <div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y hair py-4 text-[15px]">
      <span><span class="muted">${e({en:"Active",uk:"Актив"})}:</span> <b class="font-medium text-moss">${e(t.active)}</b></span>
      <span><span class="muted">${e({en:"Volume",uk:"Об’єм"})}:</span> <b class="font-medium text-moss">${t.vol}</b></span>
    </div>
    <p class="mt-6 max-w-[48ch] text-[17px] leading-relaxed ">${e(t.short)}</p>
    <ul class="mt-6 flex flex-wrap gap-2">${t.concerns.map(a=>`<li><a class="chip inline-flex h-8 items-center text-[13px]" href="shop.html?concern=${a}">${e(b.find(s=>s.id===a).name)}</a></li>`).join("")}</ul>

    <div class="buy mt-8">
      <div class="flex items-center justify-between">
        <span class="flex items-baseline gap-2"><span class="display whitespace-nowrap text-[3.4rem]">${i(t.price)}</span>${t.old?`<s class="whitespace-nowrap text-[15px] muted">${i(t.old)}</s>`:""}</span>
        <span class="flex items-center gap-2 text-right text-[14px] ${l||t.stock<10?"text-amber":"text-moss"}"><span class="h-2 w-2 rounded-full bg-current"></span>${l?e({en:"Out of stock, back in January",uk:"Немає в наявності, буде в січні"}):t.stock<10?e({en:`Only ${t.stock} left`,uk:`Залишилось ${t.stock} шт.`}):e({en:"In stock, ships today",uk:"В наявності, відправимо сьогодні"})}</span>
      </div>
      <div class="mt-5 flex gap-3">
        <div class="qty h-12" ${l?"hidden":""}><button data-q="-1" aria-label="${e({en:"Less",uk:"Менше"})}">${n.minus}</button><span data-qn>1</span><button data-q="1" aria-label="${e({en:"More",uk:"Більше"})}">${n.plus}</button></div>
        <button class="btn btn-ink h-12 flex-1" data-buy ${l?"disabled":""}>${l?e({en:"Sold out",uk:"Розпродано"}):e({en:"Add to bag",uk:"Додати в кошик"})}</button>
      </div>
      <p class="mt-4 text-[13px] text-ink/55">${e({en:`Free delivery over ${i(o)}. Pay by card or cash on delivery.`,uk:`Безкоштовна доставка від ${i(o)}. Оплата карткою або при отриманні.`})}</p>
    </div>

    <div class="mt-8 border-t hair">
      <details class="acc border-b hair" open><summary>${e({en:"How to use",uk:"Як використовувати"})}<span class="plus">${n.plus}</span></summary><p class="pb-5 text-[15px] leading-relaxed text-ink/75">${e(t.use)}</p></details>
      <details class="acc border-b hair"><summary>${e({en:"Full ingredient list",uk:"Повний склад"})}<span class="plus">${n.plus}</span></summary><p class="pb-5 text-[14px] leading-relaxed text-ink/70">${t.inci}</p></details>
      <details class="acc border-b hair"><summary>${e({en:"Delivery and returns",uk:"Доставка й повернення"})}<span class="plus">${n.plus}</span></summary><p class="pb-5 text-[15px] leading-relaxed text-ink/75">${e({en:"Orders placed before 16:00 leave the same day with Nova Poshta and arrive in 1–3 days. Unopened products can be returned within 14 days.",uk:"Замовлення до 16:00 відправляємо Новою Поштою в той самий день, доставка 1–3 дні. Невідкриті засоби можна повернути протягом 14 днів."})}</p></details>
    </div>
  </div>
</section>
${u.length?`<section class="wrap mt-24 lg:mt-32"><h2 class="display mb-8 text-[clamp(3.4rem,8vw,8rem)]">${e({en:"Pairs well with",uk:"Добре поєднується з"})}</h2>
  <div class="cards">${u.map(a=>y(a)).join("")}</div></section>`:""}`;k();let r=1;const f=document.querySelector("[data-qn]");document.querySelectorAll("[data-q]").forEach(a=>a.addEventListener("click",()=>{r=Math.max(1,Math.min(9,r+Number(a.dataset.q))),f.textContent=r}));const c=document.querySelector("[data-buy]");c.addEventListener("click",()=>{v(t.id,r,c),c.innerHTML=`${n.check} ${e({en:"In your bag",uk:"У кошику"})}`,setTimeout(()=>c.textContent=e({en:"Add to bag",uk:"Додати в кошик"}),1600)});const d=document.querySelector("[data-stage]");matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches&&d.addEventListener("pointermove",a=>{const s=d.getBoundingClientRect();d.style.setProperty("--mx",((a.clientX-s.left)/s.width-.5).toFixed(3)),d.style.setProperty("--my",((a.clientY-s.top)/s.height-.5).toFixed(3))});
