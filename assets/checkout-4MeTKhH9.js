import{g as y,h as f,t as a,m,j as h,f as g,p as x,o as $,i as b,e as c}from"./chrome-DRVvKgNz.js";const u=document.querySelector("[data-page]"),w=["Київ","Львів","Одеса","Дніпро","Харків","Вінниця","Запоріжжя","Івано-Франківськ","Полтава","Тернопіль","Ужгород","Чернівці","Луцьк","Рівне","Житомир"];function v(t){const{subtotal:s,shipping:l,total:o}=h(t);return`<ul class="divide-y divide-ink/10">${t.map(r=>{const e=g(r.id);return`<li class="flex items-center gap-4 py-4">
      <span class="thumb h-20 w-16" style="--tile:${e.tile}">${x(e,140)}<span class="absolute -right-0 -top-0 grid h-5 min-w-5 place-items-center rounded-full bg-moss px-1 text-[11px] text-paper">${r.qty}</span></span>
      <span class="min-w-0 flex-1 text-[14px] leading-snug">${a(e.name)}<span class="block text-ink/55">${e.vol}</span></span>
      <span class="text-[14px] font-medium">${m(e.price*r.qty)}</span></li>`}).join("")}</ul>
  <dl class="mt-4 space-y-1.5 border-t hair pt-4 text-[15px]">
    <div class="flex justify-between"><dt class="muted">${a({en:"Subtotal",uk:"Товари"})}</dt><dd>${m(s)}</dd></div>
    <div class="flex justify-between"><dt class="muted">${a({en:"Delivery",uk:"Доставка"})}</dt><dd>${l?m(l):a({en:"Free",uk:"Безкоштовно"})}</dd></div>
    <div class="flex justify-between pt-2 text-xl font-medium"><dt>${a({en:"Total",uk:"Разом"})}</dt><dd>${m(o)}</dd></div>
  </dl>`}function C(){const t=f.items();if(!t.length){u.innerHTML=`<section class="wrap py-24 text-center"><h1 class="display text-[clamp(4rem,11vw,11rem)]">${a({en:"Your bag is empty",uk:"Кошик порожній"})}</h1>
      <p class="muted mx-auto mt-4 max-w-[40ch]">${a({en:"Add something first, then come back to check out.",uk:"Спершу додайте щось у кошик, а тоді повертайтеся оформити замовлення."})}</p>
      <a href="shop.html" class="btn btn-ink mt-8">${a({en:"Go to shop",uk:"До каталогу"})}</a></section>`;return}u.innerHTML=`
  <section class="wrap shop-head">
    <h1 class="display text-[clamp(4rem,11vw,11rem)]">${a({en:"Checkout",uk:"Оформлення замовлення"})}</h1>
  </section>
  <div class="wrap mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
    <form class="space-y-10" novalidate data-form>
      <fieldset class="space-y-4">
        <legend class="mb-4 text-lg font-medium">${a({en:"Contact",uk:"Контакти"})}</legend>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="field"><label for="name">${a({en:"First and last name",uk:"Ім’я та прізвище"})}</label><input class="input" id="name" name="name" autocomplete="name" required><span class="err" hidden></span></div>
          <div class="field"><label for="phone">${a({en:"Phone",uk:"Телефон"})}</label><input class="input" id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 67 123 45 67" required><span class="err" hidden></span></div>
        </div>
        <div class="field"><label for="email">${a({en:"Email (optional, for the receipt)",uk:"Email (необов’язково, для чека)"})}</label><input class="input" id="email" name="email" type="email" autocomplete="email"><span class="err" hidden></span></div>
      </fieldset>
      <fieldset class="space-y-4">
        <legend class="mb-4 text-lg font-medium">${a({en:"Delivery",uk:"Доставка"})}</legend>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="opt"><input type="radio" name="method" value="branch" checked><span><b class="block font-medium">${a({en:"Nova Poshta branch",uk:"Відділення Нової Пошти"})}</b><span class="text-[14px] text-ink/60">${a({en:"or parcel locker, 1–3 days",uk:"або поштомат, 1–3 дні"})}</span></span></label>
          <label class="opt"><input type="radio" name="method" value="courier"><span><b class="block font-medium">${a({en:"Courier to the door",uk:"Кур’єр до дверей"})}</b><span class="text-[14px] text-ink/60">${a({en:"1–2 days, same price",uk:"1–2 дні, та сама ціна"})}</span></span></label>
        </div>
        <div class="grid gap-4 sm:grid-cols-[1fr_1.4fr]">
          <div class="field"><label for="city">${a({en:"City",uk:"Місто"})}</label><input class="input" id="city" name="city" list="cities" autocomplete="address-level2" required><datalist id="cities">${w.map(s=>`<option value="${s}">`).join("")}</datalist><span class="err" hidden></span></div>
          <div class="field"><label for="branch" data-branch-label>${a({en:"Branch number or address",uk:"Номер відділення чи поштомату"})}</label><input class="input" id="branch" name="branch" required><span class="err" hidden></span></div>
        </div>
      </fieldset>
      <fieldset class="space-y-4">
        <legend class="mb-4 text-lg font-medium">${a({en:"Payment",uk:"Оплата"})}</legend>
        <div class="grid gap-3 sm:grid-cols-2">
          <label class="opt"><input type="radio" name="pay" value="card" checked><span><b class="block font-medium">${a({en:"Card online",uk:"Карткою онлайн"})}</b><span class="text-[14px] text-ink/60">${a({en:"Apple Pay, Google Pay, Visa, Mastercard",uk:"Apple Pay, Google Pay, Visa, Mastercard"})}</span></span></label>
          <label class="opt"><input type="radio" name="pay" value="cod"><span><b class="block font-medium">${a({en:"On delivery",uk:"При отриманні"})}</b><span class="text-[14px] text-ink/60">${a({en:"Nova Poshta adds a 2% fee",uk:"Нова Пошта бере комісію 2%"})}</span></span></label>
        </div>
        <div class="field"><label for="note">${a({en:"Comment for us (optional)",uk:"Коментар до замовлення (необов’язково)"})}</label><textarea class="input" id="note" name="note" rows="3"></textarea></div>
      </fieldset>
      <div class="bg-mist p-4 text-[14px] text-ink/70">${a({en:"This is a demo shop. No payment is taken and nothing is shipped: the order is saved only in this browser so you can see it in the CRM.",uk:"Це демо-магазин. Оплата не списується і нічого не відправляється: замовлення зберігається лише в цьому браузері, щоб ви побачили його в CRM."})}</div>
      <button class="btn btn-ink h-14 w-full text-base" type="submit">${a({en:"Place order for",uk:"Замовити на"})} ${m(h(t).total)}</button>
    </form>
    <aside class="lg:sticky lg:top-24 lg:self-start">
      <div class="bg-mist p-5 lg:p-6">
        <h2 class="mb-2 text-lg font-medium">${a({en:"Your order",uk:"Ваше замовлення"})}</h2>
        ${v(t)}
      </div>
    </aside>
  </div>`,q(t)}const E={name:{en:"Enter your first and last name",uk:"Вкажіть ім’я та прізвище"},phone:{en:"Enter a Ukrainian number: +380 and 9 digits",uk:"Вкажіть номер у форматі +380 і 9 цифр"},email:{en:"This email looks incomplete",uk:"Email виглядає неповним"},city:{en:"Enter the city",uk:"Вкажіть місто"},branch:{en:"Enter the branch number or address",uk:"Вкажіть відділення чи адресу"}};function q(t){const s=document.querySelector("[data-form]"),l=s.phone;l.addEventListener("focus",()=>{l.value||(l.value="+380 ")}),l.addEventListener("input",()=>{let e=l.value.replace(/\D/g,"");e.startsWith("380")||(e="380"+e.replace(/^0+/,"")),e=e.slice(0,12);const n=[e.slice(0,3),e.slice(3,5),e.slice(5,8),e.slice(8,10),e.slice(10,12)].filter(Boolean);l.value="+"+n.join(" ")}),s.querySelectorAll("[name=method]").forEach(e=>e.addEventListener("change",()=>{const n=s.method.value==="courier";document.querySelector("[data-branch-label]").textContent=n?a({en:"Street, house, flat",uk:"Вулиця, будинок, квартира"}):a({en:"Branch number or address",uk:"Номер відділення чи поштомату"})}));const o=e=>{const n=e.value.trim();let i=!1;e.name==="name"&&(i=n.split(/\s+/).filter(Boolean).length<2),e.name==="phone"&&(i=n.replace(/\D/g,"").length!==12),e.name==="email"&&(i=n!==""&&!/^\S+@\S+\.\S{2,}$/.test(n)),(e.name==="city"||e.name==="branch")&&(i=n.length<2);const d=e.parentElement.querySelector(".err");return e.setAttribute("aria-invalid",String(i)),d&&(d.hidden=!i,d.textContent=i?a(E[e.name]):"",i&&e.setAttribute("aria-describedby",d.id=`${e.name}-err`)),!i},r=["name","phone","email","city","branch"].map(e=>s[e]);r.forEach(e=>e.addEventListener("blur",()=>e.getAttribute("aria-invalid")&&o(e))),r.forEach(e=>e.addEventListener("input",()=>e.getAttribute("aria-invalid")==="true"&&o(e))),s.addEventListener("submit",e=>{e.preventDefault();const n=r.filter(p=>!o(p));if(n.length)return n[0].focus();const{shipping:i}=h(t),d=s.method.value==="courier",k=$.create({name:s.name.value.trim().replace(/\s+/g," "),phone:s.phone.value,email:s.email.value.trim(),city:s.city.value.trim(),branch:(d?a({en:"Courier, ",uk:"Кур’єр, "}):"")+s.branch.value.trim(),pay:s.pay.value,note:s.note.value.trim(),items:t.map(p=>({id:p.id,qty:p.qty,price:g(p.id).price})),shipping:i});f.clear(),S(k)})}function S(t){scrollTo(0,0),u.innerHTML=`
  <section class="wrap grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-20">
    <div class="reveal">
      <span class="grid h-14 w-14 place-items-center bg-amber text-paper">${b.check}</span>
      <h1 class="display mt-8 text-[clamp(3.6rem,8vw,8rem)]">${a({en:`Order #${t.id} is in`,uk:`Замовлення №${t.id} прийнято`})}</h1>
      <p class="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink/70">${a({en:`Thank you, ${c(t.name.split(" ")[0])}. A manager will call ${c(t.phone)} within 15 minutes to confirm, then we ship the same day.`,uk:`Дякуємо, ${c(t.name.split(" ")[0])}. Менеджер зателефонує на ${c(t.phone)} протягом 15 хвилин, щоб підтвердити, і ми відправимо в той самий день.`})}</p>
      <div class="mt-10 bg-ink p-6 text-paper lg:p-8">
        <p class="display text-4xl">${a({en:"Now look behind the counter",uk:"А тепер погляньте за прилавок"})}</p>
        <p class="mt-3 max-w-[44ch] text-[15px] text-paper/65">${a({en:"Your order has just landed in the shop’s CRM with the status “New”. Open it, confirm it, add a tracking number and mark it delivered.",uk:"Ваше замовлення щойно з’явилося в CRM магазину зі статусом «Нове». Відкрийте його, підтвердьте, додайте ТТН і позначте доставленим."})}</p>
        <a href="admin.html?order=${t.id}" class="btn mt-6 bg-paper text-ink hover:bg-white">${a({en:"Open order in the CRM",uk:"Відкрити замовлення в CRM"})} ${b.arrow}</a>
      </div>
    </div>
    <aside class="bg-mist p-5 lg:self-start lg:p-6">
      <h2 class="mb-2 text-lg font-medium">${a({en:"Summary",uk:"Підсумок"})}</h2>
      ${v(t.items)}
      <p class="mt-5 border-t hair pt-4 text-[14px] text-ink/65">${c(t.city)}, ${c(t.branch)}<br>${t.pay==="card"?a({en:"Card online",uk:"Карткою онлайн"}):a({en:"Pay on delivery",uk:"Оплата при отриманні"})}</p>
    </aside>
  </section>`}y();C();
