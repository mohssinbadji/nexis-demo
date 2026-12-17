/* ============================================================
   NEXIS — Version 05 (All Digital Products Marketplace)
   PDF + Video Courses + Templates + UI/Code + Audio/Presets
   ============================================================ */

const PRODUCTS = [
  {
    id: 'prod-pdf',
    category: 'pdf',
    type: 'pdf',
    badge: { fr: 'PDF • 140 p.', en: 'PDF • 140 p.', ar: 'PDF • 140 ص' },
    meta: { fr: 'E-BOOK PDF • TÉLÉCHARGEMENT DIRECT', en: 'PDF E-BOOK • DIRECT DOWNLOAD', ar: 'كتاب PDF • تحميل مباشر' },
    title: { fr: 'Guide Complet Business Digital', en: 'Digital Business Playbook', ar: 'الدليل الشامل للتجارة الرقمية' },
    desc: { fr: 'Livre pratique PDF pour lancer et automatiser la vente de produits numériques.', en: 'Practical PDF handbook to launch and automate digital product sales.', ar: 'كتاب عملي بصيغة PDF لإطلاق وأتمتة بيع المنتجات الرقمية.' },
    priceEur: 29,
    oldEur: 45,
    image: 'assets/pdf-guide.jpg',
    files: ['Guide-Business-2026.pdf (14.2 Mo)', 'Checklist-PayPal.pdf (1.8 Mo)']
  },
  {
    id: 'prod-video',
    category: 'video',
    type: 'video',
    badge: { fr: 'VIDÉO HD • 6h30', en: 'HD VIDEO • 6h30', ar: 'فيديو HD • 6س30' },
    meta: { fr: 'FORMATION VIDÉO MP4 + SUPPORT PDF', en: 'MP4 VIDEO COURSE + PDF', ar: 'دورة فيديو MP4 + ملف PDF' },
    title: { fr: 'Masterclass Publicité & Conversion', en: 'Ads & Conversion Masterclass', ar: 'دورة الإعلانات وتحويل الزوار' },
    desc: { fr: '24 leçons vidéo HD avec études de cas réelles et fiches récapitulatives PDF.', en: '24 HD video lessons with real campaign breakdowns and PDF summaries.', ar: '24 درساً بالفيديو عالي الدقة مع تطبيقات عملية وملخصات PDF.' },
    priceEur: 59,
    oldEur: 89,
    image: 'assets/video-course.jpg',
    files: ['Modules-01-a-24.mp4 (1.8 Go)', 'Cahier-Exercices.pdf (6.4 Mo)']
  },
  {
    id: 'prod-templates',
    category: 'templates',
    type: 'templates',
    badge: { fr: '80 MODÈLES', en: '80 TEMPLATES', ar: '80 قالباً' },
    meta: { fr: 'NOTION + CANVA + EXCEL', en: 'NOTION + CANVA + EXCEL', ar: 'Notion + Canva + Excel' },
    title: { fr: 'Pack 80 Templates Gestion & Social', en: '80 Ops & Social Templates Pack', ar: 'حزمة 80 قالب إدارة وتصميم' },
    desc: { fr: 'Tableaux Notion, visuels Canva modifiables et calculateurs financiers.', en: 'Notion dashboards, editable Canva graphics, and finance calculators.', ar: 'لوحات Notion، تصاميم Canva قابلة للتعديل، وجداول مالية.' },
    priceEur: 34,
    oldEur: 49,
    image: 'assets/templates-pack.jpg',
    files: ['Liens-Duplication-Notion.pdf', 'Pack-Canva-Links.txt', 'Budget-2026.xlsx']
  },
  {
    id: 'prod-code',
    category: 'code',
    type: 'code',
    badge: { fr: 'FIGMA + CODE', en: 'FIGMA + CODE', ar: 'Figma + كود' },
    meta: { fr: 'UI KIT + TEMPLATES HTML/CSS', en: 'UI KIT + HTML/CSS', ar: 'واجهة Figma + أكواد' },
    title: { fr: 'Starter Kit E-Commerce & Landing', en: 'E-Commerce & Landing UI Kit', ar: 'حزمة واجهات متاجر وصفحات هبوط' },
    desc: { fr: '120 composants Figma et 8 pages HTML/CSS prêtes à déployer.', en: '120 Figma components and 8 ready-to-deploy HTML/CSS pages.', ar: '120 مكون Figma و8 صفحات HTML/CSS جاهزة للنشر.' },
    priceEur: 44,
    oldEur: null,
    image: 'assets/ui-kit.jpg',
    files: ['Nexis-UI-System.fig (42 Mo)', 'HTML-Templates.zip (18 Mo)', 'Documentation.pdf']
  },
  {
    id: 'prod-audio',
    category: 'audio',
    type: 'audio',
    badge: { fr: 'WAV + LUTS', en: 'WAV + LUTS', ar: 'صوتيات + فلاتر' },
    meta: { fr: '150 EFFETS AUDIO + 30 LUTS VIDÉO', en: '150 SFX + 30 VIDEO LUTS', ar: '150 مؤثر صوتي + 30 فلتر' },
    title: { fr: 'Pack Créateur : Sons & Couleurs', en: 'Creator Audio & Color Pack', ar: 'حزمة صناع المحتوى: صوت وألوان' },
    desc: { fr: 'Effets sonores sans droits d\'auteur (.wav) et préréglages cinéma (.cube).', en: 'Royalty-free sound effects (.wav) and cinema color presets (.cube).', ar: 'مؤثرات صوتية مجانية الحقوق (.wav) وفلاتر ألوان سينمائية.' },
    priceEur: 24,
    oldEur: 39,
    image: 'assets/audio-pack.jpg',
    files: ['SFX-Studio-24bit.zip (620 Mo)', 'Cinema-Luts.cube.zip (45 Mo)', 'Licence-Commerciale.pdf']
  },
  {
    id: 'prod-bundle',
    category: 'pdf',
    type: 'templates',
    badge: { fr: 'TOUT-EN-UN -46 %', en: 'ALL-IN-ONE -46%', ar: 'الشاملة -46%' },
    meta: { fr: 'PDF + VIDÉO + TEMPLATES + CODE', en: 'PDF + VIDEO + KITS + CODE', ar: 'PDF + فيديو + قوالب + كود' },
    title: { fr: 'Pack Créateur Multi-Formats', en: 'Multi-Format Creator Bundle', ar: 'الباقة الشاملة لكل المنتجات' },
    desc: { fr: 'Tous les guides PDF, la formation vidéo HD, les 80 templates et le UI Kit.', en: 'All PDF guides, HD video course, 80 templates, and the UI Kit.', ar: 'كل كتب الـ PDF، دورة الفيديو، الـ 80 قالباً، وحزمة الـ UI.' },
    priceEur: 69,
    oldEur: 129,
    image: 'assets/bundle-pack.jpg',
    files: ['01-Guides-PDF.zip', '02-Formation-Video-HD.zip', '03-Templates-Notion-Canva.zip', '04-UI-Kit-Figma.zip']
  }
];

const I18N = {
  fr: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'Téléchargement instantané • PDF, Vidéo, Templates & Logiciels • Code <strong>NEXIS20</strong> (-20 %)',
    brand_sub: 'STORE',
    search_ph: 'Rechercher un PDF, cours vidéo, template, plugin...',
    nav_cart: 'Panier',
    hero_title: 'Tous vos produits numériques au même endroit.',
    hero_desc: 'E-books PDF, formations vidéo HD, templates prêts à dupliquer, kits UI/code et packs audio. Paiement sécurisé par PayPal et accès immédiat à vos fichiers.',
    hero_cta_1: 'Explorer la boutique',
    hero_cta_2: 'Voir le pack complet',
    hero_cluster_lbl: 'PACK CRÉATEUR MULTI-FORMATS',
    pill_mp4: 'MP4 • 6h 30',
    pill_pdf: 'PDF • 140 p.',
    tile_pdf_t: 'Guide Complet',
    hero_note: 'Accès à vie • Paiement PayPal sécurisé',
    btn_buy: 'Commander',
    ft_1: 'E-books & Guides',
    ft_2: 'Formations Vidéo',
    ft_3: 'Templates & Systèmes',
    ft_4: 'Kits UI & Code',
    ft_5: 'Audio & Presets',
    cat_tag: 'CATALOGUE NUMÉRIQUE',
    cat_title: 'PDF, Vidéos, Templates & Ressources',
    f_all: 'Tout voir',
    f_pdf: 'E-books PDF',
    f_video: 'Vidéos',
    f_templates: 'Templates',
    f_code: 'UI & Code',
    f_audio: 'Audio & Presets',
    del_tag: 'LIVRAISON AUTOMATIQUE',
    del_title: 'Comment vos clients reçoivent leurs fichiers',
    ds_1: '<strong>1. Paiement PayPal ou Carte :</strong> Validation instantanée en EUR ou USD.',
    ds_2: '<strong>2. Lien de téléchargement sécurisé :</strong> Accès direct à l\'archive (.pdf, .zip, .mp4) à l\'écran et par e-mail.',
    ds_3: '<strong>3. Espace client & Facture :</strong> Re-téléchargement à tout moment et reçu automatique.',
    fq1: 'Quels types de fichiers puis-je vendre sur ce site ?',
    fa1: 'Tous les formats numériques : PDF, archives ZIP, vidéos MP4, modèles Notion/Canva, fichiers Figma, scripts et packs audio.',
    fq2: 'Comment fonctionne le paiement par PayPal ?',
    fa2: 'Les acheteurs règlent avec leur compte PayPal ou directement par carte Visa/Mastercard sans créer de compte.',
    fq3: 'Les gros fichiers (vidéos, packs ZIP) sont-ils supportés ?',
    fa3: 'Oui, la boutique prend en charge le stockage cloud sécurisé pour livrer rapidement même des archives de plusieurs gigaoctets.',
    footer_copy: 'Boutique multi-produits numériques',
    legal_link: 'CGV & Confidentialité',
    legal_body: 'Tous les produits numériques (PDF, vidéos, templates, logiciels, audio) sont livrés par lien sécurisé immédiatement après validation PayPal.',
    cart_title: 'Panier',
    promo_ph: 'Code promo (NEXIS20)',
    promo_apply: 'OK',
    subtotal: 'Sous-total',
    discount: 'Remise NEXIS20',
    total: 'Total',
    checkout_btn: 'Payer la commande',
    preview: 'Contenu',
    add: '+ Panier',
    buy_now: 'Acheter',
    cart_empty: 'Votre panier est vide.',
    files_included: 'Fichiers inclus dans ce produit :',
    checkout_h: 'Règlement sécurisé PayPal',
    email_lbl: 'Email de livraison des fichiers',
    pay_btn: 'Payer',
    loading: 'Validation PayPal en cours...',
    confirmed: 'Fichiers débloqués !',
    download: 'Télécharger le reçu & accès (.pdf)'
  },
  en: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'Instant download • PDF, Video, Templates & Software • Code <strong>NEXIS20</strong> (-20%)',
    brand_sub: 'STORE',
    search_ph: 'Search PDF, video course, template, plugin...',
    nav_cart: 'Cart',
    hero_title: 'All your digital products in one storefront.',
    hero_desc: 'PDF e-books, HD video courses, ready-to-duplicate templates, UI/code kits, and audio packs. Verified PayPal checkout and instant file access.',
    hero_cta_1: 'Explore store',
    hero_cta_2: 'View full bundle',
    hero_cluster_lbl: 'MULTI-FORMAT CREATOR BUNDLE',
    pill_mp4: 'MP4 • 6h 30',
    pill_pdf: 'PDF • 140 p.',
    tile_pdf_t: 'Full Playbook',
    hero_note: 'Lifetime access • Verified PayPal checkout',
    btn_buy: 'Order now',
    ft_1: 'E-books & Guides',
    ft_2: 'Video Courses',
    ft_3: 'Templates & Systems',
    ft_4: 'UI & Code Kits',
    ft_5: 'Audio & Presets',
    cat_tag: 'DIGITAL CATALOG',
    cat_title: 'PDFs, Videos, Templates & Assets',
    f_all: 'View all',
    f_pdf: 'PDF E-books',
    f_video: 'Videos',
    f_templates: 'Templates',
    f_code: 'UI & Code',
    f_audio: 'Audio & Presets',
    del_tag: 'AUTOMATED DELIVERY',
    del_title: 'How your customers receive their files',
    ds_1: '<strong>1. PayPal or Card Payment:</strong> Instant verification in EUR or USD.',
    ds_2: '<strong>2. Secure Download Link:</strong> Immediate access to (.pdf, .zip, .mp4) on screen and by email.',
    ds_3: '<strong>3. Customer Access & Receipt:</strong> Re-download anytime with automatic invoice.',
    fq1: 'What types of files can I sell on this site?',
    fa1: 'Every digital format: PDFs, ZIP archives, MP4 videos, Notion/Canva templates, Figma files, scripts, and audio packs.',
    fq2: 'How does PayPal checkout work?',
    fa2: 'Buyers pay with their PayPal balance or Visa/Mastercard directly without creating an account.',
    fq3: 'Are large files (videos, ZIP packs) supported?',
    fa3: 'Yes, the storefront supports cloud object storage to deliver multi-gigabyte downloads smoothly.',
    footer_copy: 'Multi-product digital storefront',
    legal_link: 'Terms & Privacy',
    legal_body: 'All digital products (PDF, video, templates, code, audio) are delivered via encrypted link right after PayPal confirmation.',
    cart_title: 'Cart',
    promo_ph: 'Promo code (NEXIS20)',
    promo_apply: 'Apply',
    subtotal: 'Subtotal',
    discount: 'Discount NEXIS20',
    total: 'Total',
    checkout_btn: 'Complete order',
    preview: 'Files',
    add: '+ Cart',
    buy_now: 'Buy',
    cart_empty: 'Your cart is empty.',
    files_included: 'Files included in this download:',
    checkout_h: 'Secure PayPal Checkout',
    email_lbl: 'Email for file delivery',
    pay_btn: 'Pay',
    loading: 'Verifying PayPal transaction...',
    confirmed: 'Files unlocked!',
    download: 'Download receipt & access (.pdf)'
  },
  ar: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'تحميل فوري • كتب PDF، دورات فيديو، قوالب وبرمجيات • كود <strong>NEXIS20</strong> (-20%)',
    brand_sub: 'متجر',
    search_ph: 'ابحث عن PDF، دورة فيديو، قالب، كود...',
    nav_cart: 'السلة',
    hero_title: 'كل منتجاتك الرقمية في متجر واحد متكامل.',
    hero_desc: 'كتب PDF، دورات فيديو عالية الدقة، قوالب جاهزة، حزم تصميم وبرمجة، ومؤثرات صوتية. دفع آمن عبر PayPal وتسليم فوري للملفات.',
    hero_cta_1: 'تصفح المتجر',
    hero_cta_2: 'معاينة الباقة الشاملة',
    hero_cluster_lbl: 'باقة المبدعين متعددة الصيغ',
    pill_mp4: 'MP4 • 6س 30',
    pill_pdf: 'PDF • 140 ص',
    tile_pdf_t: 'الدليل الكامل',
    hero_note: 'وصول مدى الحياة • دفع آمن بـ PayPal',
    btn_buy: 'اطلب الآن',
    ft_1: 'كتب وأدلة PDF',
    ft_2: 'دورات فيديو',
    ft_3: 'قوالب وأنظمة',
    ft_4: 'تصميم وبرمجة',
    ft_5: 'صوتيات وفلاتر',
    cat_tag: 'الكتالوج الرقمي',
    cat_title: 'ملفات PDF، فيديوهات، قوالب وموارد',
    f_all: 'عرض الكل',
    f_pdf: 'كتب PDF',
    f_video: 'فيديو',
    f_templates: 'قوالب',
    f_code: 'برمجة وUI',
    f_audio: 'صوتيات',
    del_tag: 'التسليم التلقائي',
    del_title: 'كيف يستلم زبائنك ملفاتهم الرقمية',
    ds_1: '<strong>1. الدفع بـ PayPal أو البطاقة:</strong> تأكيد فوري بالأورو أو الدولار.',
    ds_2: '<strong>2. رابط تحميل محمي:</strong> وصول مباشر للملفات (.pdf, .zip, .mp4) على الشاشة وعبر الإيميل.',
    ds_3: '<strong>3. فاتورة ونسخة محفوظة:</strong> إمكانية إعادة التحميل في أي وقت.',
    fq1: 'ما هي أنواع الملفات التي يمكنني بيعها في هذا الموقع؟',
    fa1: 'كافة الصيغ الرقمية: ملفات PDF، حزم ZIP، فيديوهات MP4، قوالب Notion/Canva، ملفات Figma، برمجيات وصوتيات.',
    fq2: 'كيف يعمل الدفع عبر PayPal؟',
    fa2: 'يدفع المشتري عبر حسابه في PayPal أو مباشرة ببطاقة Visa/Mastercard دون إلزامية فتح حساب.',
    fq3: 'هل يدعم الموقع الملفات الكبيرة مثل الفيديوهات؟',
    fa3: 'نعم، يدعم التخزين السحابي السريع لتسليم ملفات الفيديو والـ ZIP مهما كان حجمها.',
    footer_copy: 'متجر المنتجات الرقمية الشامل',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلم جميع المنتجات الرقمية (PDF، فيديو، قوالب، أكواد، صوتيات) برابط مشفر فور تأكيد PayPal.',
    cart_title: 'السلة',
    promo_ph: 'كود الخصم (NEXIS20)',
    promo_apply: 'تطبيق',
    subtotal: 'المجموع الفرعي',
    discount: 'خصم NEXIS20',
    total: 'الإجمالي',
    checkout_btn: 'إتمام الطلب',
    preview: 'المحتويات',
    add: '+ للسلة',
    buy_now: 'شراء',
    cart_empty: 'السلة فارغة حالياً.',
    files_included: 'الملفات المشمولة في هذا المنتج:',
    checkout_h: 'الدفع الآمن عبر PayPal',
    email_lbl: 'الإيميل لاستلام روابط الملفات',
    pay_btn: 'دفع',
    loading: 'جاري التحقق من PayPal...',
    confirmed: 'تم فتح روابط التحميل!',
    download: 'تحميل إيصال الوصول (.pdf)'
  }
};

const state = { lang: 'fr', currency: 'EUR', filter: 'all', search: '', cart: [], promo: false };
const t = (k) => I18N[state.lang][k] || I18N.fr[k] || k;
const fmt = (eur) => (state.currency === 'USD' ? `$${Math.round(eur * 1.08)}` : `${eur} €`);

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2400);
}

/* Subtle Multi-Format Floating Canvas Background */
function initMarketCanvas() {
  const canvas = document.getElementById('marketCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  const labels = ['PDF', 'MP4', 'ZIP', 'FIG', 'WAV', 'CSV'];
  const nodes = Array.from({ length: 12 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    label: labels[i % labels.length],
    speed: 0.00007 + (i % 3) * 0.00004,
    depth: 0.3 + (i % 4) * 0.2
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => { tx = e.clientX / Math.max(1, w); ty = e.clientY / Math.max(1, h); });
  resize();

  function draw() {
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    ctx.clearRect(0, 0, w, h);

    // Soft dot matrix
    ctx.fillStyle = 'rgba(15, 118, 110, 0.08)';
    for (let x = 28; x < w; x += 56) {
      for (let y = 28; y < h; y += 56) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    // Floating faint format badges
    ctx.font = '700 10px Space Grotesk, sans-serif';
    for (const n of nodes) {
      if (!reduced) {
        n.y -= n.speed;
        if (n.y < -0.1) n.y = 1.1;
      }
      const px = n.x * w + (mx - 0.5) * -32 * n.depth;
      const py = n.y * h + (my - 0.5) * -32 * n.depth;

      ctx.strokeStyle = 'rgba(15, 118, 110, 0.14)';
      ctx.strokeRect(px - 22, py - 14, 44, 28);
      ctx.fillStyle = 'rgba(15, 118, 110, 0.22)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(n.label, px, py);
    }

    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
}

function bindTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    const max = Number(card.dataset.tiltMax || 7);
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = (0.5 - (e.clientY - r.top) / r.height) * max * 2;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * max * 2;
      card.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => { card.classList.remove('is-tilting'); card.style.transform = ''; });
  });
}

function renderAssetVisual(p) {
  return `<img src="${p.image}" alt="${p.title[state.lang]}" class="product-photo" loading="lazy" />`;
}

function renderProducts() {
  const q = state.search.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const f = state.filter === 'all' || p.category === state.filter;
    const s = !q || `${p.title[state.lang]} ${p.desc[state.lang]} ${p.meta[state.lang]}`.toLowerCase().includes(q);
    return f && s;
  });

  const grid = document.getElementById('productsGrid');
  grid.innerHTML = list
    .map(
      (p) => `
    <article class="m-card tilt-card" data-tilt data-tilt-max="6">
      <div class="m-stage">
        <span class="m-badge">${p.badge[state.lang]}</span>
        ${renderAssetVisual(p)}
        <button type="button" class="m-preview" data-preview="${p.id}">${t('preview')}</button>
      </div>
      <div>
        <div class="m-meta" dir="auto">${p.meta[state.lang]}</div>
        <h3 class="m-title">${p.title[state.lang]}</h3>
        <p class="m-desc">${p.desc[state.lang]}</p>
      </div>
      <div class="m-foot">
        <div class="price-inline">
          <strong style="font-size:1.22rem;">${fmt(p.priceEur)}</strong>
          ${p.oldEur ? `<span class="strike">${fmt(p.oldEur)}</span>` : ''}
        </div>
        <div class="m-btns">
          <button type="button" class="btn-mini" data-add="${p.id}">${t('add')}</button>
          <button type="button" class="btn-mini buy" data-buy="${p.id}">${t('buy_now')}</button>
        </div>
      </div>
    </article>`
    )
    .join('');

  grid.querySelectorAll('[data-preview]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      showPreview(btn.dataset.preview);
    });
  });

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
      <button type="button" class="cur-btn" data-rm="${i.id}">✕</button>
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
    <img src="${p.image}" alt="${p.title[state.lang]}" style="width:100%;height:190px;object-fit:cover;border-radius:8px;margin-bottom:14px;border:1px solid var(--border);" />
    <span class="section-tag" dir="auto">${p.meta[state.lang]}</span>
    <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:6px;">${p.title[state.lang]}</h3>
    <p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">${p.desc[state.lang]}</p>
    <div style="background:var(--stage);border:1px solid var(--border);border-radius:8px;padding:16px;">
      <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">${t('files_included')}</strong>
      <ul style="list-style:none;display:flex;flex-direction:column;gap:7px;margin-bottom:14px;font-size:0.85rem;font-family:monospace;" dir="ltr">
        ${p.files.map((f) => `<li>📄 ${f}</li>`).join('')}
      </ul>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
        <strong style="font-family:var(--font-display);font-size:1.25rem;">${fmt(p.priceEur)}</strong>
        <button type="button" class="btn btn-teal btn-sm" id="prevBuy">${t('btn_buy')}</button>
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
    <h3 style="font-family:var(--font-display);margin:8px 0 4px;">${t('checkout_h')}</h3>
    <p style="color:var(--muted);font-size:0.88rem;margin-bottom:14px;">${items.map((i) => i.title[state.lang]).join(' + ')} — <strong>${fmt(total)}</strong></p>
    <label style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:6px;">${t('email_lbl')}</label>
    <input type="email" id="buyerEmail" value="client@exemple.com" style="width:100%;padding:10px;border:1px solid var(--border-strong);border-radius:6px;margin-bottom:14px;" />
    <button type="button" class="btn btn-paypal" id="confirmPay">
      <span class="pp-mark"><span>Pay</span><span>Pal</span></span>
      <span>${t('pay_btn')} ${fmt(total)}</span>
    </button>`;
  document.getElementById('confirmPay').onclick = () => {
    const email = document.getElementById('buyerEmail').value.trim() || 'client@exemple.com';
    box.innerHTML = `<div style="text-align:center;padding:24px;"><div class="spinner"></div><p>${t('loading')}</p></div>`;
    setTimeout(() => {
      const ref = `NX-${Math.floor(100000 + Math.random() * 899999)}`;
      const filesHtml = items.flatMap((i) => i.files).map((f) => `<li>✓ ${f}</li>`).join('');
      box.innerHTML = `
        <div style="text-align:center;margin-bottom:14px;">
          <div style="width:44px;height:44px;border-radius:50%;background:var(--teal);color:#fff;display:grid;place-items:center;margin:0 auto 10px;font-weight:700;">✓</div>
          <h3>${t('confirmed')}</h3>
          <p style="color:var(--muted);font-size:0.86rem;" dir="ltr">#${ref} • ${email}</p>
        </div>
        <ul style="list-style:none;background:var(--stage);padding:12px;border-radius:8px;font-size:0.82rem;font-family:monospace;margin-bottom:14px;" dir="ltr">${filesHtml}</ul>
        <button type="button" class="btn btn-teal" style="width:100%;" id="dlPdf">${t('download')}</button>`;
      document.getElementById('dlPdf').onclick = () => downloadPdf(ref, email, items[0].title.fr);
      state.cart = [];
      updateCart();
    }, 1100);
  };
  openModal('checkoutModal');
}

function downloadPdf(ref, email, title) {
  const clean = (s) => s.replace(/[^\x20-\x7E]/g, '-').replace(/[()\\]/g, '');
  const ops = [
    `BT /F1 15 Tf 50 750 Td (NEXIS STORE - ${clean(ref)}) Tj ET`,
    `BT /F1 11 Tf 50 720 Td (Item: ${clean(title)}) Tj ET`,
    `BT /F1 11 Tf 50 698 Td (Licensed to: ${clean(email)}) Tj ET`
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
  renderProducts();
  updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
  initMarketCanvas();
  renderProducts();
  updateCart();
  bindTilt();

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  document.getElementById('currencyToggle').addEventListener('click', () => {
    state.currency = state.currency === 'EUR' ? 'USD' : 'EUR';
    document.getElementById('currencyLabel').textContent = state.currency === 'EUR' ? 'EUR €' : 'USD $';
    document.querySelectorAll('[data-price-eur]').forEach((el) => (el.textContent = fmt(Number(el.dataset.priceEur))));
    renderProducts();
    updateCart();
  });
  document.getElementById('filterBar').addEventListener('click', (e) => {
    const b = e.target.closest('.filter-pill');
    if (!b) return;
    document.querySelectorAll('.filter-pill').forEach((x) => x.classList.remove('active'));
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
  document.getElementById('heroPreviewBtn').onclick = () => showPreview('prod-bundle');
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
