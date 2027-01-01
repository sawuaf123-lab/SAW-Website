/* =====================================================================
   data.js  -  EDITING FILE
   All names, pictures, links, numbers and lists of the website are here
   Change the text between the "quotes", save, and refresh the page
   ===================================================================== */

/* ========== 1. CONTACT FORM -> GOOGLE SHEET ===========
   Paste Google Apps Script Web App link here (steps are in Code.gs) */
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw-BCJby0TmUBwGl6g54zoIdYYYffjJE-uFYhYD768kKD_73Brwz15kIeRf1SK21Vq5/exec";

/* ========== 1b. WEBSITE LINK (used when someone shares a poem) ===========
   Write your real website address here, e.g. "https://www.yoursite.com/".
   It is added under "Society of Agricultural Writers - SAW" in every shared poem.
   Leave it empty ("") and the website's own address is used automatically. */
const SITE_URL = "";

/* ============= 2. EMAIL & SOCIAL BUTTONS =============
i can change offical no. email , insta & facebook links from here */

const EMAIL = "sawuaf123@gmail.com";

const SOCIALS = [
  {
    id: "wa",
    name: "WhatsApp",
    detail: "03045936212",
    color: "#25D366",
    link: "https://wa.me/923045936212",
  },
  {
    id: "fb",
    name: "Facebook",
    detail: "Follow our page",
    color: "#1877F2",
    link: "https://www.facebook.com/share/18GyzVEETf/",
  },
  {
    id: "ig",
    name: "Instagram",
    detail: "@societyofagriculturalwriters",
    color: "#E1306C",
    link: "https://www.instagram.com/societyofagriculturalwriters?mdxt=YXdtN3l4NWxrZW80",
  },
  {
    id: "em",
    name: "Email",
    detail: EMAIL,
    color: "#EA4335",
    link: "mailto:" + EMAIL,
  },
];

/* ============ 3. TOP MENU (navbar) ========== */
const NAV_LINKS = [
  ["Home", "index.html"],
  ["Alumni", "alumni.html"],
  ["Cabinet", "cabinet.html"],
  ["Events", "events.html"],
  ["Magazine and Books", "magazine-and-books.html"],
];

/* =============== 4. FOOTER ================ */
const FOOTER_INTRO =
  "Founded in 1987, SAW is the <b><i>“Mother of All Societies”</i></b> at the University of Agriculture, Faisalabad a home for literature, creativity and expression where every voice matters.";

const FOOTER_COLUMNS = [
  {
    title: "Organisation",
    links: [
      ["About SAW", "index.html#about"],
      ["Alumni Council", "alumni.html"],
      ["Cabinet", "cabinet.html"],
    ],
  },
  {
    title: "Get Involved",
    links: [
      ["Become a Member", "join.html"],
      ["Events", "events.html"],
      ["Achievements", "events.html"],
      ["Partners", "index.html"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Alumni Literature", "alumni.html"],
      ["Contact Us", "join.html"],
    ],
  },
];

/* ============== 5. HOME PAGE ===============
   Counter cards (numbers count up from 0) */
const STATS = [
  { label: "Active Members", number: 100 },
  { label: "Active Alumni", number: 50 },
  { label: "Events", number: 25 },
];

/* Team picture in "Who We Are". Save a PNG in the images folder and write its path.
   Example: const TEAM_PHOTO = "images/saw-team.png";     (empty = grey placeholder box) */
const TEAM_PHOTO = "images/saw-team.png";

/* Picture of the founder in "Words from the Founder" (same way: save a PNG, write its path).
   Example: const FOUNDER_PHOTO = "images/alumni/dr-ijaz-tabassum.jpeg";   (empty = grey placeholder box) */
const FOUNDER_PHOTO = "images/alumni/dr-ijaz-tabassum.jpeg";

/* The big background picture of the Home page: just save university
   photo as   images/hero-bg.png   (no code change needed). */

/* ============ 6. CABINET, ALUMNI, EVENTS ============
   These are written directly inside their own pages
   (cabinet.html, alumni.html, events.html).
   Open the page, copy one card (between the CARD comments) and paste it below the last card. */

/* ---------- 8. FORM (Join Us page) ---------- */

// The note shown above the payment fields of the form
const PAYMENT_NOTE = "Membership fee: 200 PKR (1 month) or 500 PKR (1 year). Send it to Easypaisa 03407231379 (Account Title: Subhan Shoukat), then attach the payment screenshot below.";


/* ============ 9. HOME PAGE: CABINET SLIDER + CATEGORIES ============
   (Cabinet cards that slide on the Home page. Same people as cabinet.html.
   To add a person: copy one block, paste it at the end, change the text.) */
const HOME_CABINET = [
 {
  "img": "images/cabinet/dr-shoukat-ali.jpeg",
  "name": "Prof. Dr. Shoukat Ali",
  "role": "Senior Tutor",
  "intro": "پروفیسر ڈاکٹر شوکت علی سوسائٹی آف ایگریکلچرل رائٹرز کے سابق جنرل سیکرٹری اور صدر رہ چکے ہیں، جہاں آپ نے پانچ سال تک اپنی خدمات انجام دیں اور اپنی انتھک کاوشوں سے سوسائٹی کی ترقی میں اہم کردار ادا کیا۔ آپ بہترین شاعر بھی ہیں اور آپ کے اشعار ادبی ذوق اور تخلیقی صلاحیتوں کا خوبصورت اظہار ہیں۔",
  "contact": ""
 },
 {
  "img": "images/cabinet/summar-abbas-naqvi.png",
  "name": "Dr. Summar Abbas Naqvi",
  "role": "Incharge",
  "intro": "ڈاکٹر ثمر عباس نقوی سوسائٹی آف ایگریکلچرل رائٹرز کے 2021ء سے انچارج ہیں۔ آپ سابقہ پریس سیکرٹری اور سینئر ایگزیکٹو رہ چکے ہیں اور سوسائٹی کے ادبی و تنظیمی امور کا وسیع تجربہ رکھتے ہیں۔ سوسائٹی کے ساتھ آپ کی دیرینہ وابستگی اور رہنمائی اس کے لیے باعثِ فخر ہے۔",
  "contact": ""
 },
 {
  "img": "images/cabinet/maryam-alim.png",
  "name": "Maryam Alim",
  "role": "Senior Executive",
  "intro": "مریم عالم اردو نثر، انگریزی شاعری و نثر اور فائن آرٹس (پینٹنگ و اسکیچنگ) میں مہارت رکھتی ہیں۔ وہ 30 سے زائد آل پاکستان ادبی مقابلے جیت چکی ہیں اور ان کی تحریریں مختلف قومی میگزینز میں شائع ہو چکی ہیں۔",
  "contact": "tel:03045164075"
 },
 {
  "img": "images/cabinet/ahmad-ayaz-sikandar.png",
  "name": "Ahmad Ayaz Sikandar",
  "role": "President",
  "intro": "احمد ایاز سکندر اردو شاعری، غزل گوئی، بیت بازی، نظم اور مضمون نویسی میں مہارت رکھتے ہیں۔ وہ متعدد آل پاکستان اور 8 انٹرا یونیورسٹی ادبی مقابلے جیت چکے ہیں، جن میں مضمون نویسی کے تین قومی مقابلے بھی شامل ہیں۔",
  "contact": "tel:03045936212"
 },
 {
  "img": "images/cabinet/sohyal-zafar.png",
  "name": "Sohyal Zafar",
  "role": "Vice President / English Writing Head",
  "intro": "سوہیل ظفر اردو و انگریزی تخلیقی ادب، افسانہ نگاری، مزاح اور طنز نگاری میں مہارت رکھتی ہیں۔ وہ متعدد آل پاکستان ادبی مقابلے جیت چکی ہیں اور ان کی تحریریں بین الاقوامی ادبی میگزینز میں بھی شائع ہو چکی ہیں۔",
  "contact": "mailto:sohyalzafar@gmail.com"
 },
 {
  "img": "images/cabinet/ayesha-saddiqua.png",
  "name": "Ayesha Saddiqua",
  "role": "General Secretary / Head of Urdu Prose",
  "intro": "عائشہ صدیقہ اردو نثر اور بالخصوص سو لفظی کہانی لکھنے میں مہارت رکھتی ہیں۔ وہ جامعہ اور قومی سطح کے چھ سے زائد ادبی مقابلوں میں نمایاں پوزیشنز حاصل کر چکی ہیں۔",
  "contact": "mailto:ayeshasaddiqua2660@gmail.com"
 },
 {
  "img": "images/cabinet/hassan-raza-kazmi.png",
  "name": "Hassan Kazmi",
  "role": "Joint Secretary",
  "intro": "حسن رضا کاظمی اردو شاعری، غزل گوئی، پابند و آزاد نظم اور بیت بازی میں دلچسپی اور مہارت رکھتے ہیں۔ وہ ادبی تقریبات اور مشاعروں کے انتظامی امور میں بھی فعال کردار ادا کرتے ہیں۔",
  "contact": "tel:+923067689648"
 },
 {
  "img": "images/cabinet/subhan-shoukat.png",
  "name": "Subhan Shoukat",
  "role": "Finance Secretary",
  "intro": "سبحان شوکت اردو و پنجابی شاعری اور بیت بازی میں مہارت رکھتے ہیں۔ وہ ادبی مقابلوں اور تقریبات کے انتظامی امور میں بھی نمایاں صلاحیتوں کے حامل ہیں۔",
  "contact": "tel:03407231379"
 },
 {
  "img": "images/cabinet/abdul-moiz-afzal.png",
  "name": "Abdul Moiz Afzal",
  "role": "Male Coordinator",
  "intro": "عبدالمعیز افضل افسانہ نگاری اور تخلیقی نثر میں مہارت رکھتے ہیں۔ ان کی تحریروں میں گہری انسانی کیفیات اور دلچسپ کہانیوں کی عکاسی نمایاں ہے۔",
  "contact": "tel:03282666226"
 },
 {
  "img": "images/cabinet/rabia-zulfiqar.png",
  "name": "Rabia Zulfiqar",
  "role": "Female Coordinator / Video Editor",
  "intro": "رابعہ ذوالفقار ناول نگاری، افسانہ نویسی اور کالم نگاری میں دلچسپی اور مہارت رکھتی ہیں۔ وہ ویڈیو ایڈیٹنگ کے شعبے میں بھی تخلیقی صلاحیتوں کا اظہار کرتی ہیں۔",
  "contact": "mailto:rabiazulfiqar1131@gmail.com"
 },
 {
  "img": "images/cabinet/zulqarnain-farooq.png",
  "name": "M. Zulqarnain Farooq",
  "role": "Social Media Head",
  "intro": "محمد ذوالقرنین فاروق مضمون نویسی، بیت بازی، فوٹوگرافی اور ویڈیوگرافی میں مہارت رکھتے ہیں۔ اس کے علاوہ سوشل میڈیا مینجمنٹ، میڈیا کوریج اور ایونٹ کوآرڈینیشن میں بھی تجربہ رکھتے ہیں۔",
  "contact": "tel:03191544031"
 },
 {
  "img": "images/cabinet/ali-zaib.png",
  "name": "Ali Zaib",
  "role": "Event Coordinator",
  "intro": "علی زیب اردو شاعری اور بیت بازی سے وابستہ ہیں۔ وہ ادبی و ثقافتی تقریبات کے انتظامی امور اور ایونٹ مینجمنٹ میں دلچسپی رکھتے ہیں۔",
  "contact": "mailto:alizaib.official.731@gmail.com"
 },
 {
  "img": "images/cabinet/buland-iqbal.png",
  "name": "Muhammad Buland Iqbal",
  "role": "Logistics Head",
  "intro": "محمد بلند اقبال غزل گوئی اور بیت بازی میں دلچسپی رکھتے ہیں۔ وہ ادبی مقابلوں میں باقاعدگی سے حصہ لیتے ہیں اور ادبی سرگرمیوں سے وابستہ ہیں۔",
  "contact": "tel:+923342522592"
 },
 {
  "img": "images/cabinet/mehak-fatima.png",
  "name": "Mehak Fatima",
  "role": "Decor Head",
  "intro": "مہک فاطمہ بیت بازی اور انگریزی مضمون نویسی میں مہارت رکھتی ہیں۔ وہ بیت بازی کے مقابلے میں دوسری جبکہ مضمون نویسی کے مقابلے میں پہلی پوزیشن حاصل کر چکی ہیں۔",
  "contact": ""
 },
 {
  "img": "images/cabinet/syed-faisal-hassan.png",
  "name": "Syed Faisal Hassan",
  "role": "Information / Press Secretary",
  "intro": "سید فیصل حسن اردو شاعری اور بیت بازی سے وابستہ ہیں۔ انہیں اردو ادب اور ادبی سرگرمیوں میں خصوصی دلچسپی ہے۔",
  "contact": "tel:+923073619757"
 },
 {
  "img": "images/cabinet/minaal-sadiq.png",
  "name": "Minaal Sadiq",
  "role": "Web Designer / Deputy Social Media Head",
  "intro": "مینال صادق اردو نثر اور سو لفظی کہانی نویسی میں دلچسپی اور مہارت رکھتی ہیں۔ اس کے علاوہ ویب ڈیزائننگ، ڈیجیٹل میڈیا اور سوشل میڈیا مینجمنٹ میں بھی تخلیقی و تکنیکی صلاحیتوں کی حامل ہیں۔",
  "contact": "mailto:minalsadiq.ai@gmail.com"
 },
 {
  "img": "images/cabinet/nauman-nadeem.png",
  "name": "Nauman Nadeem",
  "role": "Head of Graphic Designing",
  "intro": "نعمان ندیم مضمون نویسی اور گرافک ڈیزائننگ میں مہارت رکھتے ہیں۔ وہ کالج سطح کے متعدد مضمون نویسی کے مقابلوں میں کامیابیاں حاصل کر چکے ہیں۔",
  "contact": "tel:+923199644107"
 },
 {
  "img": "images/cabinet/rida-habib.png",
  "name": "Rida Habib",
  "role": "Graphic Designer",
  "intro": "ردا حبیب اردو نثر نگاری اور گرافک ڈیزائننگ میں دلچسپی اور تخلیقی صلاحیتوں کی حامل ہیں۔ وہ تحریر و ڈیزائن کے ذریعے اپنے خیالات کو مؤثر انداز میں پیش کرنے کی صلاحیت رکھتی ہیں۔",
  "contact": ""
 },
 {
  "img": "images/cabinet/tayaba-khalid.png",
  "name": "Tayyaba Khalid",
  "role": "Graphic Designer",
  "intro": "طیبہ خالد اردو نثر نگاری اور گرافک ڈیزائننگ میں مہارت اور دلچسپی رکھتی ہیں۔ وہ اپنی ادبی و تخلیقی صلاحیتوں کے ذریعے تحریر اور ڈیزائن کے میدان میں اپنا کردار ادا کر رہی ہیں۔",
  "contact": ""
 }
];

/* Categories shown on the Home page (sliding cards) */
const HOME_FOCUS = "Our society focuses on prose and poetry in Urdu, Punjabi and English, helping members find their voice in every form of writing.";
const HOME_CATEGORIES = [
  { title: "Urdu Categories (Nasr)", items: ["Nasri Nazm","Mazmoon","Column Nigari","Mazah Nigari","Safarnama","Afsana","100 Lafzi Kahani","Tasveeri Kahani","Khat"] },
  { title: "Urdu Categories (Poetry)", items: ["Urdu Ghazal","Urdu Nazm","Bait Bazi","Ashra"] },
  { title: "Punjabi Categories (Poetry)", items: ["Punjabi Ghazal","Punjabi Nazm"] },
  { title: "English Categories (Prose)", items: ["Essay Writing","Article Writing","Humorous Writing","Short Story","100 Words Story","Scientific Writing","Visual Writing","Blog Writing","Letter Writing","Travelogue Writing"] },
  { title: "English Categories (Poetry)", items: ["English Poetry","English Nazm"] }
];

const HOME_NEWS = [
  { tag: "Coming Soon", title: "Mushaira", img: "images/events/mushaira.png",
    text: "SAW is gearing up for another celebration of Urdu poetry, bringing together renowned poets for an evening of verses, expression, and literary brilliance. Stay tuned for updates!" },
  { tag: "Coming Soon", title: "APLC", img: "images/events/aplc.png",
    text: "A national platform for literary talent is on its way! SAW's All-Pakistan Literary Competition will invite writers from across the country to showcase their creativity and share their voices. Further details coming soon!" },
  { tag: "Coming Soon", title: "In House", img: "images/events/in-house.png",
    text: "SAW's upcoming in-house literary competition will offer a platform to explore ideas, showcase writing skills, and celebrate emerging talent. Stay tuned!" }
];
