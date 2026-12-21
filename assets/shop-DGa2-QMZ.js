import{t as a,u as p,q as u,g as m,k as h,n as g}from"./chrome-DRVvKgNz.js";const d=new URLSearchParams(location.search),e={cat:d.get("cat")||"all",concern:d.get("concern")||"",sort:"popular"};document.querySelector("[data-page]").innerHTML=`
<section class="wrap shop-head">
  <h1 class="display text-[clamp(5rem,19vw,19rem)]" data-title></h1>
  <p class="muted mt-4 max-w-[52ch] text-[16px]" data-lead></p>
</section>
<div class="shop-bar">
  <div class="wrap flex items-center gap-3 py-3">
    <div class="scroll-x -mx-1 flex flex-1 gap-2 overflow-x-auto px-1" role="group" aria-label="${a({en:"Category",uk:"Категорія"})}">
      <button class="chip" data-cat="all">${a({en:"All",uk:"Усі"})}</button>
      ${p.map(c=>`<button class="chip" data-cat="${c.id}">${a(c.name)}</button>`).join("")}
    </div>
    <label class="sr-only" for="sort">${a({en:"Sort",uk:"Сортування"})}</label>
    <select id="sort" class="chip hidden bg-transparent pr-8 sm:block">
      <option value="popular">${a({en:"Popular first",uk:"Спершу популярні"})}</option>
      <option value="cheap">${a({en:"Price: low to high",uk:"Від дешевих"})}</option>
      <option value="pricey">${a({en:"Price: high to low",uk:"Від дорогих"})}</option>
    </select>
  </div>
</div>
<section class="wrap pt-6">
  <div class="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="${a({en:"Skin concern",uk:"Проблема шкіри"})}">
    <span class="mr-1 text-[14px] text-ink/55">${a({en:"Concern",uk:"Що турбує"})}:</span>
    ${u.map(c=>`<button class="chip h-9 text-[13px]" data-concern="${c.id}">${a(c.name)}</button>`).join("")}
  </div>
  <p class="mb-6 text-[14px] text-ink/55" data-count aria-live="polite"></p>
  <div class="cards" data-grid></div>
</section>`;m();const f=document.querySelector("[data-grid]");function l(){const c=p.find(t=>t.id===e.cat),r=u.find(t=>t.id===e.concern);document.querySelector("[data-title]").textContent=c?a(c.name):a({en:"All skincare",uk:"Увесь догляд"}),document.querySelector("[data-lead]").textContent=r?a({en:`Formulas picked for: ${a(r.name).toLowerCase()}.`,uk:`Засоби, підібрані для: ${a(r.name).toLowerCase()}.`}):a({en:"Twelve formulas, each with one clear job. Filter by step or by what your skin needs.",uk:"Дванадцять формул, у кожної одне чітке завдання. Фільтруйте за кроком догляду або за потребою шкіри."}),document.querySelectorAll("[data-cat]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.cat===e.cat))),document.querySelectorAll("[data-concern]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.concern===e.concern)));let n=h.filter(t=>(e.cat==="all"||t.cat===e.cat)&&(!e.concern||t.concerns.includes(e.concern)));const i=t=>t.stock===0?2:t.best?0:1;e.sort==="popular"&&(n=[...n].sort((t,s)=>i(t)-i(s))),e.sort==="cheap"&&(n=[...n].sort((t,s)=>t.price-s.price)),e.sort==="pricey"&&(n=[...n].sort((t,s)=>s.price-t.price)),document.querySelector("[data-count]").textContent=a({en:`${n.length} products`,uk:`Знайдено: ${n.length}`}),f.innerHTML=n.length?n.map(t=>g(t)).join(""):`<div class="col-span-full bg-mist px-6 py-16 text-center">
        <p class="display text-2xl">${a({en:"Nothing in this combination",uk:"У такому поєднанні нічого немає"})}</p>
        <button class="btn btn-line mt-6" data-reset>${a({en:"Clear the concern filter",uk:"Скинути фільтр"})}</button></div>`;const o=new URL(location.href);o.searchParams.delete("cat"),o.searchParams.delete("concern"),e.cat!=="all"&&o.searchParams.set("cat",e.cat),e.concern&&o.searchParams.set("concern",e.concern),history.replaceState(null,"",o)}document.addEventListener("click",c=>{const r=c.target.closest("[data-cat]");if(r)return e.cat=r.dataset.cat,l();const n=c.target.closest("[data-concern]");if(n)return e.concern=e.concern===n.dataset.concern?"":n.dataset.concern,l();c.target.closest("[data-reset]")&&(e.concern="",l())});document.getElementById("sort").addEventListener("change",c=>{e.sort=c.target.value,l()});l();
