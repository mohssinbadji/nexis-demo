/* ============================================================
   NEXIS — Version 04
   Kinetic Editorial Canvas + 3D Separating PDF Layers + Live Reader
   ============================================================ */

const PRODUCTS = [
  {
    id: 'ebook-business',
    category: 'pdf',
    badge: { fr: 'N°1', en: 'Top', ar: 'الأول' },
    meta: { fr: 'MANUEL PDF • 140 PAGES', en: 'PDF MANUAL • 140 PAGES', ar: 'دليل PDF • 140 صفحة' },
    title: { fr: 'Architecture de Vente Digitale', en: 'Digital Sales Architecture', ar: 'هندسة المبيعات الرقمية' },
    desc: { fr: 'Structurer, mettre en page et automatiser vos ventes PDF.', en: 'Structure, typeset, and automate your PDF storefront.', ar: 'هيكلة وتنسيق وأتمتة بيع الكتب الرقمية.' },
    priceEur: 29,
    oldEur: 45,
    bg: '#1F3A4D',
    tag: 'PDF-01',
    toc: {
      fr: ['01. Choisir un positionnement clair', '02. Mise en page vectorielle PDF', '03. Intégration PayPal & livraison', '04. Acquisition organique & Ads'],
      en: ['01. Clear market positioning', '02. Vector PDF typesetting', '03. PayPal & automated delivery', '04. Organic & paid growth'],
      ar: ['01. اختيار التموضع الصحيح', '02. تنسيق PDF احترافي', '03. ربط PayPal والتسليم الآلي', '04. استقطاب العملاء']
    }
  },
  {
    id: 'pack-notion',
    category: 'templates',
    badge: { fr: 'Système', en: 'System', ar: 'نظام' },
    meta: { fr: 'NOTION + PDF', en: 'NOTION + PDF', ar: 'Notion + PDF' },
    title: { fr: '50 Gabarits Opérations & Devis', en: '50 Ops & Invoicing Templates', ar: '50 قالب إدارة وفوترة' },
    desc: { fr: 'Suivi clients, facturation et tableaux de bord financiers.', en: 'Client tracking, quotes, and cashflow dashboards.', ar: 'متابعة العملاء، الفواتير، ولوحات المالية.' },
    priceEur: 39,
    oldEur: 59,
    bg: '#7A3E24',
    tag: 'KIT-02',
    toc: {
      fr: ['01. CRM & Devis clients', '02. Trésorerie mensuelle', '03. Planning éditorial', '04. Guide PDF inclus'],
      en: ['01. CRM & Client quotes', '02. Monthly cashflow', '03. Editorial calendar', '04. PDF handbook included'],
      ar: ['01. إدارة العملاء والعروض', '02. الميزانية الشهرية', '03. جدول النشر', '04. دليل PDF مرفق']
    }
  },
  {
    id: 'guide-ads',
    category: 'pdf',
    badge: { fr: '2026', en: '2026', ar: '2026' },
    meta: { fr: 'MANUEL PDF • 95 PAGES', en: 'PDF MANUAL • 95 PAGES', ar: 'دليل PDF • 95 صفحة' },
    title: { fr: 'Acquisition Meta & TikTok', en: 'Meta & TikTok Acquisition', ar: 'الاستقطاب عبر ميتا وتيك توك' },
    desc: { fr: 'Campagnes structurées pour vendre des publications numériques.', en: 'Structured campaigns built for selling digital publications.', ar: 'حملات منظمة لبيع الكتب والملفات الرقمية.' },
    priceEur: 24,
    oldEur: null,
    bg: '#2A4D45',
    tag: 'PDF-03',
    toc: {
      fr: ['01. Tracking & Pixel', '02. Créatives éditoriales', '03. Gestion du budget', '04. Analyse du ROAS'],
      en: ['01. Tracking & Pixel', '02. Editorial creatives', '03. Budget allocation', '04. ROAS analysis'],
      ar: ['01. التتبع والبيكسل', '02. تصميم الإعلانات', '03. إدارة الميزانية', '04. تحليل العائد']
    }
  },
  {
    id: 'kit-legal',
    category: 'templates',
    badge: { fr: 'PayPal', en: 'PayPal', ar: 'PayPal' },
    meta: { fr: 'MODÈLES PDF & WORD', en: 'PDF & WORD', ar: 'PDF و Word' },
    title: { fr: 'Recueil CGV & Conformité', en: 'Legal & PayPal Compliance', ar: 'حزمة الشروط والامتثال' },
    desc: { fr: 'Clauses rédigées pour la conformité des boutiques digitales.', en: 'Drafted legal clauses for compliant digital storefronts.', ar: 'بنود قانونية جاهزة لامتثال المتاجر الرقمية.' },
    priceEur: 19,
    oldEur: 29,
    bg: '#5C4425',
    tag: 'DOC-04',
    toc: {
      fr: ['01. CGV produits numériques', '02. Politique de confidentialité', '03. Licence individuelle', '04. Checklist PayPal Business'],
      en: ['01. Digital Terms of Sale', '02. Privacy policy', '03. Individual license', '04. PayPal Business checklist'],
      ar: ['01. شروط البيع الرقمية', '02. سياسة الخصوصية', '03. الترخيص الفردي', '04. قائمة PayPal Business']
    }
  },
  {
    id: 'ui-system',
    category: 'templates',
    badge: { fr: 'UI', en: 'UI', ar: 'تصميم' },
    meta: { fr: 'FIGMA + PDF', en: 'FIGMA + PDF', ar: 'Figma + PDF' },
    title: { fr: 'Grilles & Design Éditorial', en: 'Editorial Grids & UI System', ar: 'شبكات التصميم والتحرير' },
    desc: { fr: 'Composants sobres et gabarits typographiques haute précision.', en: 'Refined components and precision typographic layouts.', ar: 'مكونات وتخطيطات طباعية عالية الدقة.' },
    priceEur: 35,
    oldEur: null,
    bg: '#243140',
    tag: 'UI-05',
    toc: {
      fr: ['01. Grilles & proportions', '02. Couleurs durables', '03. Micro-interactions 3D', '04. Fichiers Figma inclus'],
      en: ['01. Grids & proportions', '02. Timeless color systems', '03. 3D micro-interactions', '04. Figma library included'],
      ar: ['01. الشبكات والنسب', '02. أنظمة الألوان', '03. التفاعلات ثلاثية الأبعاد', '04. ملفات Figma مرفقة']
    }
  },
  {
    id: 'bundle-all',
    category: 'bundle',
    badge: { fr: '-38 %', en: '-38%', ar: '-38%' },
    meta: { fr: 'INTÉGRALE • 180 PAGES', en: 'FULL EDITION • 180 PAGES', ar: 'الشاملة • 180 صفحة' },
    title: { fr: 'L\'Architecture du Travail Digital', en: 'Digital Work Architecture', ar: 'هندسة العمل الرقمي الكاملة' },
    desc: { fr: 'Les 5 manuels PDF, 50 modèles et le recueil juridique complet.', en: 'All 5 PDF manuals, 50 templates, and the complete legal kit.', ar: 'الكتب الخمسة PDF مع الـ 50 قالباً والحزمة القانونية.' },
    priceEur: 49,
    oldEur: 79,
    bg: '#162738',
    tag: 'PACK-06',
    toc: {
      fr: ['01. 5 Manuels PDF vectoriels', '02. 50 Modèles Notion', '03. Recueil juridique PayPal', '04. Mises à jour incluses à vie'],
      en: ['01. 5 Vector PDF Manuals', '02. 50 Notion Templates', '03. PayPal Legal Kit', '04. Lifetime updates included'],
      ar: ['01. 5 كتب PDF عالية الدقة', '02. 50 قالب Notion', '03. الحزمة القانونية لـ PayPal', '04. تحديثات مجانية مدى الحياة']
    }
  }
];

const READER_PAGES = {
  fr: [
    {
      head: 'PAGE 01 / 180 — COUVERTURE',
      title: 'L\'Architecture du Travail Digital',
      body: '<p>Guide de référence conçu pour transformer votre expertise en actifs numériques durables. Mise en page vectorielle lisible sur tout écran, tableaux synthétiques et plans d\'action immédiats.</p>'
    },
    {
      head: 'PAGE 04 / 180 — SOMMAIRE STRUCTURÉ',
      title: 'Table des matières',
      body: '<ul><li><strong>Partie I.</strong> Valider une offre numérique rentable en 48h</li><li><strong>Partie II.</strong> Rédiger et structurer un PDF à haute valeur perçue</li><li><strong>Partie III.</strong> Déployer PayPal Business &amp; sécuriser les liens</li><li><strong>Partie IV.</strong> Système d\'acquisition continu et codes promo</li></ul>'
    },
    {
      head: 'PAGE 28 / 180 — EXTRAIT PRATIQUE',
      title: 'Règle des 3 secondes au Checkout',
      body: '<p>Un acheteur de produit numérique ne veut ni formulaire long ni attente. Dès la confirmation PayPal, la livraison automatique du lien chiffré réduit de 80 % les demandes au support et augmente la confiance immédiate.</p>'
    }
  ],
  en: [
    {
      head: 'PAGE 01 / 180 — COVER',
      title: 'Digital Work Architecture',
      body: '<p>A practical reference handbook built to turn expertise into durable digital assets. Crisp vector typesetting for every screen, structured diagrams, and immediate execution checklists.</p>'
    },
    {
      head: 'PAGE 04 / 180 — TABLE OF CONTENTS',
      title: 'Structured Outline',
      body: '<ul><li><strong>Part I.</strong> Validating a profitable digital offer in 48 hours</li><li><strong>Part II.</strong> Writing and typesetting a high-value PDF</li><li><strong>Part III.</strong> Deploying PayPal Business &amp; encrypted file links</li><li><strong>Part IV.</strong> Sustainable traffic &amp; promo workflows</li></ul>'
    },
    {
      head: 'PAGE 28 / 180 — CHAPTER EXCERPT',
      title: 'The 3-Second Delivery Standard',
      body: '<p>Digital buyers expect zero friction. Delivering an encrypted download link immediately upon PayPal confirmation cuts support tickets by 80% and builds instant brand credibility.</p>'
    }
  ],
  ar: [
    {
      head: 'صفحة 01 / 180 — الغلاف',
      title: 'هندسة العمل الرقمي الكاملة',
      body: '<p>دليل مرجعي صُمم لتحويل خبرتك إلى أصول رقمية مستدامة. إخراج طباعي مريح على كافة الشاشات مع خطط تنفيذ عملية ومباشرة.</p>'
    },
    {
      head: 'صفحة 04 / 180 — الفهرس المنظم',
      title: 'محتويات الكتاب',
      body: '<ul><li><strong>القسم 1:</strong> التحقق من فكرة المنتج الرقمي خلال 48 ساعة</li><li><strong>القسم 2:</strong> كتابة وإخراج ملف PDF احترافي عالي القيمة</li><li><strong>القسم 3:</strong> ربط PayPal Business وحماية روابط التحميل</li><li><strong>القسم 4:</strong> منظومة التسويق المستمر وكوبونات الخصم</li></ul>'
    },
    {
      head: 'صفحة 28 / 180 — مقتطف تطبيقي',
      title: 'قاعدة الثواني الثلاث بعد الدفع',
      body: '<p>مشتري المنتجات الرقمية يتوقع سرعة وبساطة تامة. تسليم رابط التحميل المشفر فور تأكيد PayPal يرفع ثقة العميل ويضاعف المبيعات المتكررة.</p>'
    }
  ]
};

const I18N = {
  fr: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'Éditions PDF Haute Définition • -20 % avec le code <strong>NEXIS20</strong>',
    brand_sub: 'ATELIER',
    nav_catalog: 'Catalogue',
    nav_reader: 'Aperçu en direct',
    nav_faq: 'Questions',
    nav_cart: 'Panier',
    hero_eyebrow: 'ÉDITIONS NUMÉRIQUES • ARCHITECTURE PDF',
    hero_title: 'Vos guides <em>PDF</em> édités comme des objets de précision.',
    hero_desc: 'Manuels techniques, systèmes d\'organisation et dossiers juridiques prêts à l\'usage. Règlement sécurisé par PayPal et livraison automatique avec licence nominative.',
    hero_cta_1: 'Explorer les éditions',
    hero_cta_2: 'Feuilleter un extrait',
    st_1: 'Lecteurs équipés',
    st_2: 'Mise en page vectorielle',
    st_3: 'Livraison < 3 secondes',
    hero_badge: 'ÉDITION INTÉGRALE',
    hero_book_title: 'L\'Architecture du Travail Digital',
    hero_book_sub: '5 Manuels PDF + 50 Modèles',
    hero_book_pages: 'FORMAT VECTORIEL',
    hero_note: 'Envoi instantané par e-mail',
    btn_acquire: 'Commander',
    lab_eyebrow: 'EXTRAIT INTERACTIF',
    lab_title: 'Feuilletez les pages avant d\'acheter',
    lab_desc: 'Chaque PDF est structuré pour une lecture confortable et protégé par un marquage discret au nom de l\'acheteur.',
    pg_1: '01. Couverture',
    pg_2: '02. Sommaire',
    pg_3: '03. Extrait & Licence',
    wm_label: 'Simuler votre nom sur la licence du PDF :',
    cat_eyebrow: 'COLLECTION COMPLÈTE',
    cat_title: 'Publications & Kits PDF',
    f_all: 'Tous',
    f_pdf: 'Manuels PDF',
    f_kits: 'Systèmes',
    f_pack: 'Coffrets',
    search_ph: 'Rechercher...',
    faq_title: 'Questions fréquentes',
    fq1: 'Comment fonctionne la livraison après paiement PayPal ?',
    fa1: 'Le bouton de téléchargement apparaît immédiatement à l\'écran dès confirmation du paiement et une copie du lien sécurisé est envoyée par e-mail.',
    fq2: 'Puis-je payer par carte Visa/Mastercard sans compte PayPal ?',
    fa2: 'Oui, PayPal propose le règlement par carte bancaire en mode invité sans inscription obligatoire.',
    fq3: 'Les fichiers sont-ils protégés contre le partage illicite ?',
    fa3: 'Oui, les liens sont temporisés et chaque PDF peut intégrer automatiquement la mention nominative de l\'acheteur.',
    legal_link: 'CGV & Confidentialité',
    legal_body: 'Les fichiers PDF sont délivrés instantanément après confirmation PayPal. Chaque exemplaire porte une licence strictement personnelle.',
    cart_title: 'Votre panier',
    promo_ph: 'Code promo (NEXIS20)',
    promo_apply: 'OK',
    subtotal: 'Sous-total',
    discount: 'Remise NEXIS20',
    total: 'Total',
    checkout_btn: 'Payer la commande',
    preview: 'Sommaire',
    add: '+ Panier',
    buy_now: 'Acheter',
    cart_empty: 'Votre panier est vide.',
    checkout_h: 'Règlement sécurisé PayPal',
    email_lbl: 'Email de réception & licence PDF',
    pay_btn: 'Payer',
    loading: 'Validation PayPal en cours...',
    confirmed: 'Commande confirmée',
    download: 'Télécharger votre PDF (.pdf)'
  },
  en: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'High-Resolution PDF Editions • 20% off with code <strong>NEXIS20</strong>',
    brand_sub: 'STUDIO',
    nav_catalog: 'Catalog',
    nav_reader: 'Live Preview',
    nav_faq: 'FAQ',
    nav_cart: 'Cart',
    hero_eyebrow: 'DIGITAL PUBLISHING • PDF ARCHITECTURE',
    hero_title: 'Your <em>PDF</em> handbooks crafted like precision instruments.',
    hero_desc: 'Technical manuals, operational systems, and legal toolkits ready for immediate execution. Verified PayPal checkout and instant licensed delivery.',
    hero_cta_1: 'Explore editions',
    hero_cta_2: 'Browse an excerpt',
    st_1: 'Readers equipped',
    st_2: 'Vector typesetting',
    st_3: 'Delivery < 3 seconds',
    hero_badge: 'FULL EDITION',
    hero_book_title: 'Digital Work Architecture',
    hero_book_sub: '5 PDF Manuals + 50 Templates',
    hero_book_pages: 'VECTOR FORMAT',
    hero_note: 'Instant email delivery',
    btn_acquire: 'Order now',
    lab_eyebrow: 'INTERACTIVE EXCERPT',
    lab_title: 'Flip through the pages before you buy',
    lab_desc: 'Every PDF is formatted for comfortable reading and protected by an embedded buyer license stamp.',
    pg_1: '01. Cover',
    pg_2: '02. Contents',
    pg_3: '03. Excerpt & License',
    wm_label: 'Preview your name on the PDF license stamp:',
    cat_eyebrow: 'FULL COLLECTION',
    cat_title: 'Publications & PDF Kits',
    f_all: 'All',
    f_pdf: 'PDF Manuals',
    f_kits: 'Systems',
    f_pack: 'Bundles',
    search_ph: 'Search...',
    faq_title: 'Frequently asked questions',
    fq1: 'How does delivery work after PayPal payment?',
    fa1: 'The download button appears right on screen upon payment confirmation and a secure backup link is emailed to you.',
    fq2: 'Can I pay by Visa/Mastercard without a PayPal account?',
    fa2: 'Yes, PayPal offers guest card checkout with no mandatory account creation.',
    fq3: 'Are files protected against unauthorized sharing?',
    fa3: 'Yes, links expire automatically and every PDF can carry the buyer\'s personal license watermark.',
    legal_link: 'Terms & Privacy',
    legal_body: 'PDF files are delivered immediately after PayPal confirmation. Each copy carries a strictly personal license.',
    cart_title: 'Your cart',
    promo_ph: 'Promo code (NEXIS20)',
    promo_apply: 'Apply',
    subtotal: 'Subtotal',
    discount: 'NEXIS20 Discount',
    total: 'Total',
    checkout_btn: 'Complete order',
    preview: 'Contents',
    add: '+ Cart',
    buy_now: 'Buy',
    cart_empty: 'Your cart is empty.',
    checkout_h: 'Secure PayPal Checkout',
    email_lbl: 'Email for delivery & PDF license',
    pay_btn: 'Pay',
    loading: 'Verifying PayPal transaction...',
    confirmed: 'Order confirmed',
    download: 'Download your PDF (.pdf)'
  },
  ar: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'إصدارات PDF عالية الدقة • خصم 20% بالكود <strong>NEXIS20</strong>',
    brand_sub: 'استوديو',
    nav_catalog: 'الإصدارات',
    nav_reader: 'معاينة حية',
    nav_faq: 'الأسئلة',
    nav_cart: 'السلة',
    hero_eyebrow: 'نشر رقمي • هندسة ملفات PDF',
    hero_title: 'أدلة <em>PDF</em> مصممة بدقة هندسية رفيعة.',
    hero_desc: 'أدلة تقنية، أنظمة إدارة، وملفات قانونية جاهزة للتطبيق المباشر. دفع آمن عبر PayPal وتسليم فوري بترخيص شخصي.',
    hero_cta_1: 'تصفح الإصدارات',
    hero_cta_2: 'تصفح مقتطف حي',
    st_1: 'قارئ ومستخدم',
    st_2: 'إخراج فيكتور عالي الدقة',
    st_3: 'تسليم < 3 ثوانٍ',
    hero_badge: 'الإصدار الكامل',
    hero_book_title: 'هندسة العمل الرقمي الكاملة',
    hero_book_sub: '5 كتب PDF + 50 قالباً',
    hero_book_pages: 'صيغة عالية الدقة',
    hero_note: 'إرسال فوري عبر البريد الإلكتروني',
    btn_acquire: 'اطلب الآن',
    lab_eyebrow: 'معاينة تفاعلية',
    lab_title: 'اقلب الصفحات قبل الشراء',
    lab_desc: 'كل ملف PDF منسق لقراءة مريحة ومحمي بوسم ترخيص شخصي باسم المشتري.',
    pg_1: '01. الغلاف',
    pg_2: '02. الفهرس',
    pg_3: '03. مقتطف والترخيص',
    wm_label: 'جرّب كتابة اسمك لمعاينة علامة الترخيص على الـ PDF:',
    cat_eyebrow: 'المكتبة الكاملة',
    cat_title: 'الكتب وحزم الـ PDF',
    f_all: 'الكل',
    f_pdf: 'كتب PDF',
    f_kits: 'أنظمة',
    f_pack: 'باقات',
    search_ph: 'بحث...',
    faq_title: 'الأسئلة الشائعة',
    fq1: 'كيف يتم التسليم بعد الدفع عبر PayPal؟',
    fa1: 'يظهر زر التحميل مباشرة على الشاشة فور تأكيد الدفع مع إرسال رابط محمي لبريدك الإلكتروني.',
    fq2: 'هل يمكن الدفع ببطاقة Visa/Mastercard دون حساب PayPal؟',
    fa2: 'نعم، تتيح بوابة PayPal الدفع المباشر بالبطاقة كضيف دون إلزامية التسجيل.',
    fq3: 'هل الملفات محمية ضد النشر غير المصرح؟',
    fa3: 'نعم، الروابط مؤقتة ويمكن طباعة اسم وإيميل المشتري تلقائياً داخل صفحات الـ PDF.',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلم ملفات الـ PDF فوراً بعد تأكيد PayPal. كل نسخة تحمل ترخيصاً للاستخدام الشخصي فقط.',
    cart_title: 'سلة المشتريات',
    promo_ph: 'كود الخصم (NEXIS20)',
    promo_apply: 'تطبيق',
    subtotal: 'المجموع الفرعي',
    discount: 'خصم NEXIS20',
    total: 'الإجمالي',
    checkout_btn: 'إتمام الطلب',
    preview: 'الفهرس',
    add: '+ للسلة',
    buy_now: 'شراء',
    cart_empty: 'السلة فارغة حالياً.',
    checkout_h: 'الدفع الآمن عبر PayPal',
    email_lbl: 'الإيميل لاستلام الملف والترخيص',
    pay_btn: 'دفع',
    loading: 'جاري التحقق من PayPal...',
    confirmed: 'تم تأكيد الطلب',
    download: 'تحميل ملف الـ PDF (.pdf)'
  }
};

const state = {
  lang: 'fr',
  currency: 'EUR',
  filter: 'all',
  search: '',
  cart: [],
  promo: false,
  readerPage: 0,
  watermarkText: 'Karim Mansouri — client@exemple.com'
};

const t = (k) => I18N[state.lang][k] || I18N.fr[k] || k;
const fmt = (eur) => (state.currency === 'USD' ? `$${Math.round(eur * 1.08)}` : `${eur} €`);

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ============================================================
   DOMAIN-RELEVANT KINETIC CANVAS (Floating Blueprint Folios & Grid)
   ============================================================ */
function initEditorialCanvas() {
  const canvas = document.getElementById('editorialCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0, h = 0, dpr = 1;
  let mouseX = 0.5, mouseY = 0.5;
  let targetX = 0.5, targetY = 0.5;

  const folios = Array.from({ length: 14 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    w: 44 + (i % 4) * 18,
    h: 58 + (i % 4) * 24,
    depth: 0.3 + (i % 5) * 0.16,
    speedY: 0.00008 + (i % 3) * 0.00005,
    angle: (Math.random() - 0.5) * 0.35,
    spin: (Math.random() - 0.5) * 0.0012
  }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX / Math.max(1, w);
    targetY = e.clientY / Math.max(1, h);
  });
  resize();

  function draw() {
    mouseX += (targetX - mouseX) * 0.05;
    mouseY += (targetY - mouseY) * 0.05;

    ctx.clearRect(0, 0, w, h);

    // Subtle architectural drafting grid
    const gridGap = 64;
    const shiftX = (mouseX - 0.5) * -18;
    const shiftY = (mouseY - 0.5) * -18;
    ctx.strokeStyle = 'rgba(240, 244, 248, 0.032)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = (shiftX % gridGap); gx < w; gx += gridGap) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
    }
    for (let gy = (shiftY % gridGap); gy < h; gy += gridGap) {
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
    }
    ctx.stroke();

    // Soft copper ambient glow following cursor gently
    const rad = ctx.createRadialGradient(mouseX * w, mouseY * h, 10, mouseX * w, mouseY * h, 420);
    rad.addColorStop(0, 'rgba(217, 119, 54, 0.075)');
    rad.addColorStop(0.5, 'rgba(42, 111, 125, 0.04)');
    rad.addColorStop(1, 'transparent');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);

    // Floating wireframe PDF folios
    for (const f of folios) {
      if (!reduced) {
        f.y -= f.speedY;
        f.angle += f.spin;
        if (f.y < -0.12) f.y = 1.12;
      }

      const px = f.x * w + (mouseX - 0.5) * -45 * f.depth;
      const py = f.y * h + (mouseY - 0.5) * -45 * f.depth;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(f.angle);

      ctx.strokeStyle = `rgba(240, 244, 248, ${0.05 + f.depth * 0.06})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(-f.w / 2, -f.h / 2, f.w, f.h);

      // Subtle corner fold & inner text lines (PDF sheet motif)
      ctx.strokeStyle = `rgba(217, 119, 54, ${0.08 + f.depth * 0.09})`;
      ctx.beginPath();
      ctx.moveTo(-f.w / 2 + 8, -f.h / 2 + 14);
      ctx.lineTo(f.w / 2 - 12, -f.h / 2 + 14);
      ctx.moveTo(-f.w / 2 + 8, -f.h / 2 + 22);
      ctx.lineTo(f.w / 2 - 18, -f.h / 2 + 22);
      ctx.stroke();

      ctx.restore();
    }

    if (!reduced) requestAnimationFrame(draw);
  }

  draw();
}

/* ============================================================
   3D TILT, MAGNETIC BUTTONS & SCROLL REVEAL
   ============================================================ */
function bindTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    const max = Number(card.dataset.tiltMax || 8);
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = (0.5 - y / r.height) * max * 2;
      const ry = (x / r.width - 0.5) * max * 2;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  });
}

function bindMagnetic() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.magnetic-btn').forEach((b) => {
    b.addEventListener('mousemove', (e) => {
      const r = b.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.16;
      const dy = (e.clientY - r.top - r.height / 2) * 0.2;
      b.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });
}

function initScrollEffects() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) en.target.classList.add('in-view');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-up').forEach((el) => io.observe(el));
}

/* ============================================================
   LIVE READER & WATERMARK PREVIEW
   ============================================================ */
function renderReaderPage(animate = true) {
  const sheet = document.getElementById('paperSheet');
  const page = READER_PAGES[state.lang][state.readerPage] || READER_PAGES.fr[0];
  const wm = escapeHtml(state.watermarkText.trim() || 'client@exemple.com');

  const drawPage = () => {
    sheet.innerHTML = `
      <div class="sheet-head">
        <span>NEXIS.PDF</span>
        <span>${page.head}</span>
      </div>
      <div class="sheet-body">
        <h3>${page.title}</h3>
        ${page.body}
      </div>
      <div class="sheet-wm-stamp">
        <span>LICENCE : ${wm}</span>
        <span>NX-2026-VECTOR</span>
      </div>
    `;
  };

  if (!animate) {
    drawPage();
    return;
  }

  sheet.classList.add('flipping');
  setTimeout(() => {
    drawPage();
    sheet.classList.remove('flipping');
  }, 160);
}

/* ============================================================
   PRODUCTS, CART & CHECKOUT
   ============================================================ */
function renderProducts() {
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const f = state.filter === 'all' || p.category === state.filter;
    const s = !q || `${p.title[state.lang]} ${p.desc[state.lang]}`.toLowerCase().includes(q);
    return f && s;
  });

  document.getElementById('productsGrid').innerHTML = list
    .map(
      (p) => `
    <article class="p-card tilt-card" data-tilt data-tilt-max="7">
      <div class="tilt-sheen"></div>
      <div class="p-stage">
        <span class="p-badge">${p.badge[state.lang]}</span>
        <div class="p-folio" style="background:${p.bg}">
          <span class="p-folio-tag">${p.tag}</span>
          <div class="p-folio-title">${p.title[state.lang]}</div>
          <div class="p-folio-foot">NEXIS PDF</div>
        </div>
        <button type="button" class="p-preview" data-preview="${p.id}">${t('preview')}</button>
      </div>
      <div>
        <div class="p-meta" dir="auto">${p.meta[state.lang]}</div>
        <h3 class="p-title">${p.title[state.lang]}</h3>
        <p class="p-desc">${p.desc[state.lang]}</p>
      </div>
      <div class="p-foot">
        <div class="price-row">
          <strong style="font-size:1.25rem;">${fmt(p.priceEur)}</strong>
          ${p.oldEur ? `<span class="strike">${fmt(p.oldEur)}</span>` : ''}
        </div>
        <div class="p-btns">
          <button type="button" class="btn-mini" data-add="${p.id}">${t('add')}</button>
          <button type="button" class="btn-mini buy" data-buy="${p.id}">${t('buy_now')}</button>
        </div>
      </div>
    </article>`
    )
    .join('');

  bindTilt();
}

function updateCart() {
  document.getElementById('cartCount').textContent = state.cart.length;
  const body = document.getElementById('cartItemsContainer');
  const foot = document.getElementById('cartFooter');
  if (!state.cart.length) {
    body.innerHTML = `<p style="text-align:center;color:var(--muted);padding:40px 0;">${t('cart_empty')}</p>`;
    foot.style.display = 'none';
    return;
  }
  foot.style.display = 'flex';
  body.innerHTML = state.cart
    .map(
      (i) => `
    <div class="cart-item">
      <div><h4>${i.title[state.lang]}</h4><span>${fmt(i.priceEur)}</span></div>
      <button type="button" class="ctrl-btn" data-rm="${i.id}">✕</button>
    </div>`
    )
    .join('');
  const sub = state.cart.reduce((s, i) => s + i.priceEur, 0);
  const disc = state.promo ? Math.round(sub * 0.2) : 0;
  document.getElementById('cartSubtotal').textContent = fmt(sub);
  document.getElementById('discountRow').hidden = !disc;
  document.getElementById('cartDiscount').textContent = `-${fmt(disc)}`;
  document.getElementById('cartTotal').textContent = fmt(sub - disc);
}

function toggleDrawer(open) {
  const d = document.getElementById('cartDrawer');
  const o = document.getElementById('cartOverlay');
  d.classList.toggle('active', open);
  o.classList.toggle('active', open);
  d.setAttribute('aria-hidden', String(!open));
}

function openModal(id) {
  const m = document.getElementById(id);
  m.classList.add('active');
  m.setAttribute('aria-hidden', 'false');
}
function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.remove('active');
  m.setAttribute('aria-hidden', 'true');
}

function showPreview(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('previewModalContent').innerHTML = `
    <span class="copper-eyebrow" dir="auto">${p.meta[state.lang]}</span>
    <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:6px;">${p.title[state.lang]}</h3>
    <p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">${p.desc[state.lang]}</p>
    <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:16px;">
      <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:14px;font-size:0.88rem;color:var(--muted);">
        ${p.toc[state.lang].map((l) => `<li>• ${l}</li>`).join('')}
      </ul>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
        <strong style="font-family:var(--font-display);font-size:1.3rem;">${fmt(p.priceEur)}</strong>
        <button type="button" class="btn btn-copper btn-sm" id="prevBuy">${t('buy_now')}</button>
      </div>
    </div>`;
  document.getElementById('prevBuy').onclick = () => { closeModal('previewModal'); startCheckout([p]); };
  openModal('previewModal');
}

function startCheckout(override = null) {
  const items = override || (state.cart.length ? state.cart : [PRODUCTS[5]]);
  const sub = items.reduce((s, i) => s + i.priceEur, 0);
  const total = override ? sub : sub - (state.promo ? Math.round(sub * 0.2) : 0);
  toggleDrawer(false);
  const box = document.getElementById('checkoutModalContent');
  box.innerHTML = `
    <span class="pp-mark" style="font-size:1.25rem;"><span>Pay</span><span>Pal</span></span>
    <h3 style="font-family:var(--font-display);font-size:1.35rem;margin:8px 0 4px;">${t('checkout_h')}</h3>
    <p style="color:var(--muted);font-size:0.88rem;margin-bottom:14px;">${items.map((i) => i.title[state.lang]).join(' + ')} — <strong>${fmt(total)}</strong></p>
    <label style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:6px;">${t('email_lbl')}</label>
    <input type="email" id="buyerEmail" value="client@exemple.com" style="width:100%;padding:10px;background:var(--bg);color:var(--ink);border:1px solid var(--border);border-radius:6px;margin-bottom:14px;" />
    <button type="button" class="btn btn-paypal" id="confirmPay">
      <span class="pp-mark"><span>Pay</span><span>Pal</span></span>
      <span>${t('pay_btn')} ${fmt(total)}</span>
    </button>`;
  document.getElementById('confirmPay').onclick = () => {
    const email = document.getElementById('buyerEmail').value.trim() || 'client@exemple.com';
    box.innerHTML = `<div style="text-align:center;padding:24px;"><div class="spinner"></div><p>${t('loading')}</p></div>`;
    setTimeout(() => {
      const ref = `NX-${Math.floor(100000 + Math.random() * 899999)}`;
      box.innerHTML = `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="width:44px;height:44px;border-radius:50%;background:var(--teal);color:#fff;display:grid;place-items:center;margin:0 auto 10px;font-weight:700;">✓</div>
          <h3 style="font-family:var(--font-display);font-size:1.35rem;">${t('confirmed')}</h3>
          <p style="color:var(--muted);font-size:0.86rem;" dir="ltr">#${ref} • ${escapeHtml(email)}</p>
        </div>
        <button type="button" class="btn btn-copper" style="width:100%;" id="dlPdf">${t('download')}</button>`;
      document.getElementById('dlPdf').onclick = () => downloadPdf(ref, email, items[0].title.fr);
      state.cart = [];
      updateCart();
    }, 1100);
  };
  openModal('checkoutModal');
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function downloadPdf(ref, email, title) {
  const clean = (s) => s.replace(/[^\x20-\x7E]/g, '-').replace(/[()\\]/g, '');
  const ops = [
    `BT /F1 15 Tf 50 750 Td (NEXIS ATELIER - ${clean(ref)}) Tj ET`,
    `BT /F1 11 Tf 50 720 Td (Edition: ${clean(title)}) Tj ET`,
    `BT /F1 11 Tf 50 698 Td (Licensed to: ${clean(email)}) Tj ET`,
    `BT /F1 10 Tf 50 672 Td (Watermark: ${clean(state.watermarkText)}) Tj ET`
  ].join('\n');
  const objs = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${ops.length} >>\nstream\n${ops}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];
  let pdf = '%PDF-1.4\n';
  const off = [0];
  objs.forEach((o) => { off.push(pdf.length); pdf += o; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.slice(1).map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('') + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url; a.download = `NEXIS-${ref}.pdf`; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach((el) => { if (I18N[lang][el.dataset.i18n]) el.innerHTML = I18N[lang][el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { if (I18N[lang][el.dataset.i18nPlaceholder]) el.placeholder = I18N[lang][el.dataset.i18nPlaceholder]; });
  renderReaderPage(false);
  renderProducts();
  updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
  initEditorialCanvas();
  initScrollEffects();
  renderReaderPage(false);
  renderProducts();
  updateCart();
  bindTilt();
  bindMagnetic();

  document.getElementById('pageTabs').addEventListener('click', (e) => {
    const b = e.target.closest('.page-tab');
    if (!b) return;
    document.querySelectorAll('.page-tab').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    state.readerPage = Number(b.dataset.page);
    renderReaderPage(true);
  });

  document.getElementById('liveWatermarkInput').addEventListener('input', (e) => {
    state.watermarkText = e.target.value;
    renderReaderPage(false);
  });

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  document.getElementById('currencyToggle').addEventListener('click', () => {
    state.currency = state.currency === 'EUR' ? 'USD' : 'EUR';
    document.getElementById('currencyLabel').textContent = state.currency === 'EUR' ? 'EUR €' : 'USD $';
    document.querySelectorAll('[data-price-eur]').forEach((el) => (el.textContent = fmt(Number(el.dataset.priceEur))));
    renderProducts();
    updateCart();
  });
  document.getElementById('filterBar').addEventListener('click', (e) => {
    const b = e.target.closest('.filter-btn');
    if (!b) return;
    document.querySelectorAll('.filter-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    state.filter = b.dataset.filter;
    renderProducts();
  });
  document.getElementById('searchInput').addEventListener('input', (e) => { state.search = e.target.value; renderProducts(); });
  document.getElementById('productsGrid').addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    const buy = e.target.closest('[data-buy]');
    const prv = e.target.closest('[data-preview]');
    if (add) {
      const p = PRODUCTS.find((x) => x.id === add.dataset.add);
      if (p && !state.cart.some((c) => c.id === p.id)) state.cart.push(p);
      updateCart();
      toast(`✓ ${p.title[state.lang]}`);
    }
    if (buy) startCheckout([PRODUCTS.find((x) => x.id === buy.dataset.buy)]);
    if (prv) showPreview(prv.dataset.preview);
  });
  document.getElementById('openCartBtn').onclick = () => toggleDrawer(true);
  document.getElementById('closeCartBtn').onclick = () => toggleDrawer(false);
  document.getElementById('cartOverlay').onclick = () => toggleDrawer(false);
  document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-rm]');
    if (rm) { state.cart = state.cart.filter((i) => i.id !== rm.dataset.rm); updateCart(); }
  });
  document.getElementById('applyPromoBtn').onclick = () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    const fb = document.getElementById('promoFeedback');
    state.promo = code === 'NEXIS20';
    fb.className = state.promo ? 'promo-fb ok' : 'promo-fb err';
    fb.textContent = state.promo ? 'NEXIS20 (-20%)' : 'Code invalide';
    updateCart();
  };
  document.getElementById('heroBuyBtn').onclick = () => startCheckout([PRODUCTS[5]]);
  document.getElementById('proceedCheckoutBtn').onclick = () => startCheckout();
  document.getElementById('openLegalBtn').onclick = () => openModal('legalModal');
  document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));
  document.querySelectorAll('.modal-backdrop').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) closeModal(m.id); }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.active').forEach((m) => closeModal(m.id));
      toggleDrawer(false);
    }
  });
  document.querySelectorAll('.faq-q').forEach((q) => q.addEventListener('click', () => q.closest('.faq-item').classList.toggle('open')));
});
