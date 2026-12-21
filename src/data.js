import { lang } from './lib/i18n.js';

// Catalogue of the demo shop. Zillia is a fictional brand. Product shots and portraits come from
// the free Skinrize Framer template (framerusercontent.com); a few textures from Unsplash.
export const img = (id, w = 900, h) =>
  /\.(png|jpe?g|webp)$/.test(id)
    ? `https://framerusercontent.com/images/${id}?scale-down-to=${w <= 256 ? 256 : w <= 512 ? 512 : 1024}`
    : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const categories = [
  { id: 'cleanse', name: { en: 'Cleanse', uk: 'Очищення' } },
  { id: 'tone', name: { en: 'Tone', uk: 'Тонізування' } },
  { id: 'serum', name: { en: 'Serums', uk: 'Сироватки' } },
  { id: 'moisturise', name: { en: 'Moisturise', uk: 'Зволоження' } },
  { id: 'mask', name: { en: 'Masks', uk: 'Маски' } },
  { id: 'spf', name: { en: 'SPF', uk: 'SPF' } },
  { id: 'body', name: { en: 'Body', uk: 'Тіло' } },
];

export const concerns = [
  { id: 'pores', name: { en: 'Pores & breakouts', uk: 'Пори й висипання' } },
  { id: 'dull', name: { en: 'Dullness & spots', uk: 'Тьмяність і пігментація' } },
  { id: 'dry', name: { en: 'Dryness', uk: 'Сухість' } },
  { id: 'age', name: { en: 'Fine lines', uk: 'Перші зморшки' } },
  { id: 'sensitive', name: { en: 'Sensitive skin', uk: 'Чутлива шкіра' } },
];

// photo: the packshot used on cards; gallery: extra angles; model: portrait for the product page
export const products = [
  {
    id: 'vitamin-c-serum', cat: 'serum', concerns: ['dull', 'age'], badge: 'best',
    photo: 'Krb5dkxFHqS8N0Fe2wYr6crVYpg.png', gallery: ['4hXkgkO7hpoPVGRaEMUZVZWA2nQ.png', 'YTjQGoOXf3mTmWsvDA65QR4xg.png'], model: 'zHvNf1wCtXy6YMdVBSMXa9fbYQ.png',
    name: { en: 'Vitamin C Glow Serum', uk: 'Сироватка Вітамін C' }, pct: '15%', active: { en: 'Vitamin C 15%', uk: 'Вітамін C 15%' },
    vol: '30 ml', price: 590, old: 790, stock: 23,
    short: { en: 'Brightens tired skin and fades post-acne marks. Dark glass keeps the vitamin stable.', uk: 'Освіжає втомлену шкіру й висвітлює сліди постакне. Темне скло тримає вітамін стабільним.' },
    use: { en: 'Mornings, 3–4 drops on clean dry skin, before moisturiser and SPF. A slight tingle in the first week is normal.', uk: 'Зранку 3–4 краплі на чисту суху шкіру, перед кремом і SPF. Легке поколювання в перший тиждень нормальне.' },
    inci: 'Aqua, Ascorbic Acid, Propanediol, Ferulic Acid, Tocopherol, Sodium Hyaluronate, Glycerin, Sodium Benzoate, Potassium Sorbate.',
  },
  {
    id: 'ceramide-cream', cat: 'moisturise', concerns: ['dry', 'sensitive'], badge: 'best',
    photo: '86bgQVPl4uPo6IrCflnU4XLf0.png', gallery: ['zUmnhvmr5GuMms2MgWKbs0g2O8.png', 'IbLbsQhd12pr42ZAyVDX7BeTk.png'], model: 'ri7VVwkHynncCnLcIki0i2TvM.png',
    name: { en: 'Velvet Ceramide Cream', uk: 'Крем з керамідами Velvet' }, pct: '3%', active: { en: 'Ceramides 3%', uk: 'Кераміди 3%' },
    vol: '50 ml', price: 520, old: 690, stock: 46,
    short: { en: 'Repairs a skin barrier worn down by acids, wind and the heating season.', uk: 'Відновлює бар’єр шкіри після кислот, вітру й опалювального сезону.' },
    use: { en: 'Morning and evening as the last step before SPF.', uk: 'Зранку й увечері останнім кроком перед SPF.' },
    inci: 'Aqua, Caprylic/Capric Triglyceride, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Squalane.',
  },
  {
    id: 'foam-cleanser', cat: 'cleanse', concerns: ['pores', 'sensitive'], badge: 'new',
    photo: 'mcLQFrE0pwBZ1gJRkdTzkwjSgU.png', gallery: ['HXFF2uTfcZNBJ35V13kETGFX7f8.png', 'foy4KzyExRPlUcYOwiChkES30.png'], model: 'cprFqX3w0JHubnG6QrP6JPvl44.png',
    name: { en: 'Clarity Foam Cleanser', uk: 'Пінка для вмивання Clarity' }, pct: 'pH 5.5', active: { en: 'Amino-acid wash', uk: 'Амінокислотна основа' },
    vol: '150 ml', price: 360, stock: 120,
    short: { en: 'Washes off sunscreen and sebum and leaves no squeaky feeling.', uk: 'Змиває SPF і себум і не залишає відчуття «скрипу».' },
    use: { en: 'Massage a pea-sized amount onto wet skin for 30 seconds, rinse. Morning and evening.', uk: 'Помасажувати вологу шкіру 30 секунд, змити. Зранку й увечері.' },
    inci: 'Aqua, Sodium Cocoyl Glycinate, Coco-Betaine, Glycerin, Allantoin, Panthenol, Citric Acid, Sodium Benzoate.',
  },
  {
    id: 'hydra-duo', cat: 'serum', concerns: ['dry'], badge: 'set',
    photo: 'dhsoyBWOursAWGrUaxHfJurG3x0.png', gallery: ['MiJcYaU2kU3IOOIhqqHZPPj2OPo.png', 'zJEjNKTA3q3cqjSLs695boY94kI.png'], model: 'z28jT5ayAzY5d4KruePqVSiNY.png',
    name: { en: 'Hydra Plump Duo', uk: 'Набір Hydra Plump' }, pct: '2%', active: { en: 'Hyaluronic acid 2%', uk: 'Гіалуронова кислота 2%' },
    vol: '30 + 75 ml', price: 690, old: 860, stock: 14,
    short: { en: 'A hyaluronic serum and an overnight gel mask for skin that feels tight after washing.', uk: 'Гіалуронова сироватка й нічна гель-маска для шкіри, що стягується після вмивання.' },
    use: { en: 'Serum morning and evening on damp skin. Mask twice a week instead of night cream.', uk: 'Сироватка зранку й увечері на вологу шкіру. Маска двічі на тиждень замість нічного крему.' },
    inci: 'Aqua, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Panthenol, Glycerin, Betaine, Pentylene Glycol, Phenoxyethanol.',
  },
  {
    id: 'aha-drops', cat: 'serum', concerns: ['pores', 'dull'], badge: 'best',
    photo: 'W6WDkgebaS9tGHxP5VQE2qAWE.png', gallery: ['nWIb3tLU6wrpNSkYcwESSdxXyU.png', 'oxqbDNY3YYkawQODUQoEL2tSY.png'], model: '2flqZ9D690oxJFezDjNfDqOpQFE.png',
    name: { en: 'AHA Night Drops', uk: 'Нічні краплі з AHA' }, pct: '8%', active: { en: 'Glycolic + lactic 8%', uk: 'Гліколева + молочна 8%' },
    vol: '30 ml', price: 450, stock: 31,
    short: { en: 'Smooths texture and unclogs pores overnight, without the sting of stronger peels.', uk: 'Вирівнює текстуру й очищує пори за ніч без печіння сильних пілінгів.' },
    use: { en: 'Evenings, 2–3 times a week on dry skin. Use SPF the next morning.', uk: 'Увечері 2–3 рази на тиждень на суху шкіру. Наступного ранку SPF.' },
    inci: 'Aqua, Glycolic Acid, Lactic Acid, Sodium Hydroxide, Glycerin, Allantoin, Aloe Barbadensis Leaf Juice, Phenoxyethanol.',
  },
  {
    id: 'body-wash', cat: 'body', concerns: ['dry'], badge: 'new',
    photo: 'oKelAMPGAt9QCnqubpcYYJG19E.png', gallery: ['x7Jo5NSocLHlGEbLXr4hFwDEQ.png', 'u4t5hYPwrWWAVBw1U9vKKf09wk.png'], model: 'bOjcI1wJcwRl9Mg3AKH3zYRrm1g.png',
    name: { en: 'Petal Soft Body Wash', uk: 'Гель для душу Petal Soft' }, pct: '500 ml', active: { en: 'Oat & rose water', uk: 'Овес і трояндова вода' },
    vol: '500 ml', price: 380, stock: 0,
    short: { en: 'A creamy wash that leaves skin soft enough to skip body lotion on busy days.', uk: 'Кремовий гель, після якого в метушливі дні можна обійтись без лосьйону.' },
    use: { en: 'On wet skin, lather and rinse.', uk: 'На вологу шкіру, спінити й змити.' },
    inci: 'Aqua, Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine, Avena Sativa Kernel Extract, Rosa Damascena Flower Water, Glycerin, Parfum.',
  },
  {
    id: 'clarifying-toner', cat: 'tone', concerns: ['pores'], badge: 'best',
    photo: 'i3FSuxwYfskbEjHBCN3SW8kc6w.png', gallery: ['JRgAZVhCbOTXEMazSw91PAnNo.png', 'ZBmC4mFxPjSXzZA6N7GedIykfc.png'], model: 'Xq3jdwwxfpcCNXvqHPN0cwbTDws.png',
    name: { en: 'Detox Clarifying Toner', uk: 'Очищувальний тонік Detox' }, pct: '2%', active: { en: 'Salicylic acid 2%', uk: 'Саліцилова кислота 2%' },
    vol: '200 ml', price: 410, stock: 37,
    short: { en: 'Unclogs pores and calms new breakouts. No cotton pads needed.', uk: 'Очищує пори й заспокоює нові висипання. Ватні диски не потрібні.' },
    use: { en: 'Evenings, a few drops pressed into the T-zone. Start every other day.', uk: 'Увечері кілька крапель на Т-зону. Почніть через день.' },
    inci: 'Aqua, Salicylic Acid, Butylene Glycol, Niacinamide, Allantoin, Sodium Hydroxide, Polysorbate 20, Phenoxyethanol.',
  },
  {
    id: 'clay-mask', cat: 'mask', concerns: ['pores', 'dull'], badge: 'new',
    photo: 'nf3lGwtOaNot5xxlbPbU9f1wxw.png', gallery: ['cY2cm70d912VyHF9nYBESnzW1Cw.png', 'cmUWYci8oWldhVgmLBO9RdFbTI.png'], model: 'vsMNzGXHjVAXISHja9q78D5P6s.png',
    name: { en: 'Green Clay Mask', uk: 'Маска з зеленою глиною' }, pct: '10 min', active: { en: 'Kaolin & green clay', uk: 'Каолін і зелена глина' },
    vol: '100 ml', price: 430, stock: 52,
    short: { en: 'Ten minutes on Sunday evening and the T-zone stays matte all week.', uk: 'Десять хвилин у неділю ввечері, і Т-зона матова весь тиждень.' },
    use: { en: 'A thin layer on clean skin for 10 minutes, rinse with warm water. Once or twice a week.', uk: 'Тонким шаром на чисту шкіру на 10 хвилин, змити теплою водою. 1–2 рази на тиждень.' },
    inci: 'Aqua, Kaolin, Illite, Glycerin, Bentonite, Zinc PCA, Aloe Barbadensis Leaf Juice, Xanthan Gum, Phenoxyethanol.',
  },
  {
    id: 'repair-oil', cat: 'moisturise', concerns: ['age', 'dry'],
    photo: 'X3GsqzeC7NH8bYEdDMEfR6ZMt6U.png', gallery: ['9Zzhq4VcuMJJYIiK7H1v4c68Kk.png', '2yBS895HbkOreh2HcgWg3RfB9Bk.png'], model: 'SbyY2mgWtolt8jd1AwlGwgc3Gg.png',
    name: { en: 'Midnight Repair Oil', uk: 'Нічна олія Midnight Repair' }, pct: '0.3%', active: { en: 'Bakuchiol 0.3%', uk: 'Бакучіол 0.3%' },
    vol: '50 ml', price: 680, old: 890, stock: 9,
    short: { en: 'A plant alternative to retinol: softer lines and an even tone, safe for sensitive skin.', uk: 'Рослинна альтернатива ретинолу: м’якші зморшки й рівний тон, безпечно для чутливої шкіри.' },
    use: { en: 'Evenings, 3 drops pressed into skin over serum.', uk: 'Увечері 3 краплі, втиснути в шкіру поверх сироватки.' },
    inci: 'Squalane, Caprylic/Capric Triglyceride, Bakuchiol, Rosa Canina Fruit Oil, Tocopherol, Helianthus Annuus Seed Oil.',
  },
  {
    id: 'spf-50', cat: 'spf', concerns: ['dull', 'age', 'sensitive'], badge: 'best',
    photo: 'vYAtccEV6C6bfgiVWXPSaCs3RIg.png', gallery: ['yVn9h07J1qCWSaSgE6QIr6VDso.png', 'wUS6AxAqukB3s1yMp4ixCA8PA9E.png'], model: 'DHXRu6p1uv5q7FkPikLALXUMJg.png',
    name: { en: 'SunShield Fluid SPF 50', uk: 'Флюїд SunShield SPF 50' }, pct: 'SPF 50', active: { en: 'UVA + UVB filters', uk: 'Фільтри UVA + UVB' },
    vol: '50 ml', price: 480, old: 640, stock: 71,
    short: { en: 'No white cast, no shine, sits well under make-up. Every day, all year.', uk: 'Без білого сліду й блиску, добре лягає під макіяж. Щодня, цілий рік.' },
    use: { en: 'Two finger-lengths as the last morning step. Reapply every 2 hours outdoors.', uk: 'Дві довжини пальця останнім ранковим кроком. На вулиці оновлювати кожні 2 години.' },
    inci: 'Aqua, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Niacinamide, Glycerin.',
  },
  {
    id: 'eye-serum', cat: 'serum', concerns: ['age'], badge: 'new',
    photo: '7k539GcTgqEduMqpFPAcGBVYsw.png', gallery: ['cK2ZHESdldYuME8808ejm0WInLw.png', 'MeCL4mvUIaHZgax42s0tU69r0.png'], model: 'hSQRElmodqkYmuJMnHYkby428A.png',
    name: { en: 'Bright Eye Serum', uk: 'Сироватка для очей Bright Eye' }, pct: '5%', active: { en: 'Caffeine 5%', uk: 'Кофеїн 5%' },
    vol: '15 ml', price: 460, stock: 28,
    short: { en: 'Takes down morning puffiness and lightens dark circles. Metal tip cools on contact.', uk: 'Знімає ранкову набряклість і освітлює темні кола. Металевий аплікатор охолоджує.' },
    use: { en: 'Morning and evening, one pump tapped around the eye.', uk: 'Зранку й увечері одне натискання, розподілити навколо очей.' },
    inci: 'Aqua, Caffeine, Propanediol, Glycerin, Niacinamide, Sodium Hyaluronate, Panthenol, Phenoxyethanol.',
  },
  {
    id: 'barrier-essence', cat: 'tone', concerns: ['sensitive', 'dry'],
    photo: 'vJxjPgHqVTqeXmwlTG9SF6c6Crs.png', gallery: ['h90mtCMLihzlahll7xUTneRygQ.png', 'BJ19JQtl35CJXlXNEw8TipnAumk.png'], model: 'PzDd6qBpHB6uj2UPyzVLpe9Ldo.png',
    name: { en: 'Barrier Repair Essence', uk: 'Есенція Barrier Repair' }, pct: '5%', active: { en: 'Panthenol 5%', uk: 'Пантенол 5%' },
    vol: '100 ml', price: 540, stock: 33,
    short: { en: 'Calms redness after peels, shaving or a day in the cold.', uk: 'Заспокоює почервоніння після пілінгів, гоління чи дня на морозі.' },
    use: { en: 'After cleansing, pat into skin with your palms. Morning and evening.', uk: 'Після очищення вбити в шкіру долонями. Зранку й увечері.' },
    inci: 'Aqua, Panthenol, Centella Asiatica Extract, Madecassoside, Glycerin, Betaine, Allantoin, Sodium Benzoate.',
  },
];

products.forEach((p) => (p.best = p.badge === 'best'));

// Portraits and lifestyle shots from the same template
export const looks = {
  hero: 'DR5l0DriK2khnOF60po5bnXc.png',
  intro: 'EuYL5lMcAuJ5qBnSbyHJUS5v8Wg.png',
  ritual: ['jce1lX2GDa5PuE8w9wr9yUmwON4.jpeg', 'hdTI6SGcsKtH4GyX1MlfwP5eo.jpeg', 'eE15gIALdLJQetC2gEcONkp5w4.jpeg', 'vvsRA8lAQQGWgAC6KPwAysFrbVs.jpeg'],
  journal: ['CIYUXyR78VnaA1ZPnt6ftQZh1E.png', 'Jlz84JfvszclZsJJ1uOUjDgA5o.png', '0UlWPtMMr2mTCEneoM6KQS1hkI.png'],
  news: 'Aq90auBsaL9g2dAECkQA52LNxM.png',
  face: 'OjDCB1CLtWONggvUo5wCoDLvKxc.png',
};

// Ukrainian units on the label
if (lang === 'uk') products.forEach((p) => ['vol', 'pct'].forEach((k) => (p[k] = p[k].replace(' ml', ' мл'))));

export const byId = (id) => products.find((p) => p.id === id);

// Routines on the home page: product ids per step
export const routines = {
  am: [
    { step: { en: 'Cleanse', uk: 'Очищення' }, id: 'foam-cleanser' },
    { step: { en: 'Treat', uk: 'Догляд' }, id: 'vitamin-c-serum' },
    { step: { en: 'Moisturise', uk: 'Зволоження' }, id: 'ceramide-cream' },
    { step: { en: 'Protect', uk: 'Захист' }, id: 'spf-50' },
  ],
  pm: [
    { step: { en: 'Cleanse', uk: 'Очищення' }, id: 'foam-cleanser' },
    { step: { en: 'Tone', uk: 'Тонік' }, id: 'clarifying-toner' },
    { step: { en: 'Treat', uk: 'Догляд' }, id: 'aha-drops' },
    { step: { en: 'Repair', uk: 'Відновлення' }, id: 'repair-oil' },
  ],
};

export const FREE_SHIPPING = 1000;
export const SHIPPING = 80;
