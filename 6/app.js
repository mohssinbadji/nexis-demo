/* ============================================================
   NEXIS — Version 06 (Velvet Black + Orbiting-to-Assembled Hero)
   ============================================================ */

const HERO_EXHIBITS = [
  {
    id: 'prod-bundle',
    img: 'assets/hero-nexis.jpg',
    tag: { fr: 'ÉDITION 01 • PDF + VIDÉO + KITS', en: 'EDITION 01 • PDF + VIDEO + KITS', ar: 'إصدار 01 • PDF + فيديو + قوالب' },
    title: { fr: 'L\'Architecture Digitale', en: 'Digital Work Architecture', ar: 'الهندسة الرقمية الكاملة' },
    priceEur: 69
  },
  {
    id: 'prod-pdf',
    img: 'assets/pdf-dark.jpg',
    tag: { fr: 'ÉDITION 02 • LIVRE PDF 140 P.', en: 'EDITION 02 • PDF BOOK 140 P.', ar: 'إصدار 02 • كتاب PDF' },
    title: { fr: 'Manuel Business Digital', en: 'Digital Business Handbook', ar: 'دليل التجارة الرقمية' },
    priceEur: 29
  },
  {
    id: 'prod-video',
    img: 'assets/video-dark.jpg',
    tag: { fr: 'ÉDITION 03 • COURS VIDÉO 6H30', en: 'EDITION 03 • VIDEO COURSE 6H30', ar: 'إصدار 03 • دورة فيديو HD' },
    title: { fr: 'Masterclass Conversion', en: 'Conversion Masterclass', ar: 'دورة التحويل والمبيعات' },
    priceEur: 59
  }
];

const PRODUCTS = [
  {
    id: 'prod-pdf',
    category: 'pdf',
    badge: { fr: 'LIVRE PDF • 140 p.', en: 'PDF BOOK • 140 p.', ar: 'كتاب PDF • 140 ص' },
    meta: { fr: 'E-BOOK PDF • LIVRAISON DIRECTE', en: 'PDF E-BOOK • DIRECT DELIVERY', ar: 'كتاب PDF • تسليم فوري' },
    title: { fr: 'Manuel Business Digital', en: 'Digital Business Handbook', ar: 'دليل التجارة الرقمية' },
    desc: { fr: 'Guide méthodologique complet pour vendre vos ouvrages et ressources en ligne.', en: 'Complete handbook to launch and automate your digital storefront.', ar: 'دليل منهجي متكامل لإطلاق وأتمتة بيع المنتجات الرقمية.' },
    priceEur: 29,
    oldEur: 45,
    image: 'assets/pdf-dark.jpg',
    files: ['Manuel-Business-2026.pdf (14.2 Mo)', 'Checklist-PayPal.pdf (1.8 Mo)']
  },
  {
    id: 'prod-video',
    category: 'video',
    badge: { fr: 'VIDÉO HD • 6h30', en: 'HD VIDEO • 6h30', ar: 'فيديو HD • 6س30' },
    meta: { fr: 'FORMATION VIDÉO MP4 + PDF', en: 'MP4 VIDEO COURSE + PDF', ar: 'دورة فيديو MP4 + PDF' },
    title: { fr: 'Masterclass Conversion & Ads', en: 'Ads & Conversion Masterclass', ar: 'دورة الإعلانات والتحويل' },
    desc: { fr: '24 modules vidéo HD avec études de cas et cahier d\'exercices PDF.', en: '24 HD video modules with real campaign studies and PDF workbook.', ar: '24 وحدة فيديو عالية الدقة مع تطبيقات وملف تمارين PDF.' },
    priceEur: 59,
    oldEur: 89,
    image: 'assets/video-dark.jpg',
    files: ['Modules-01-a-24.mp4 (1.8 Go)', 'Cahier-Exercices.pdf (6.4 Mo)']
  },
  {
    id: 'prod-templates',
    category: 'templates',
    badge: { fr: '80 MODÈLES', en: '80 TEMPLATES', ar: '80 قالباً' },
    meta: { fr: 'NOTION + CANVA + EXCEL', en: 'NOTION + CANVA + EXCEL', ar: 'Notion + Canva + Excel' },
    title: { fr: 'Systèmes Gestion & Finances', en: 'Ops & Finance Systems', ar: 'أنظمة الإدارة والمالية' },
    desc: { fr: '80 tableaux Notion, visuels modifiables et calculateurs financiers.', en: '80 Notion workspaces, editable graphics, and finance calculators.', ar: '80 مساحة عمل Notion وتصاميم قابلة للتعديل وجداول مالية.' },
    priceEur: 34,
    oldEur: 49,
    image: 'assets/templates-dark.jpg',
    files: ['Liens-Notion.pdf', 'Canva-Templates.txt', 'Tresorerie-2026.xlsx']
  },
  {
    id: 'prod-code',
    category: 'code',
    badge: { fr: 'FIGMA + CODE', en: 'FIGMA + CODE', ar: 'Figma + كود' },
    meta: { fr: 'UI KIT + TEMPLATES HTML/CSS', en: 'UI KIT + HTML/CSS', ar: 'واجهة Figma + كود' },
    title: { fr: 'Architecture Interface Web', en: 'Web UI & Code Starter Kit', ar: 'حزمة تصميم وبرمجة الواجهات' },
    desc: { fr: '120 composants Figma et pages e-commerce prêtes à déployer.', en: '120 Figma components and ready-to-deploy e-commerce pages.', ar: '120 مكون Figma وصفحات متاجر إلكترونية جاهزة للنشر.' },
    priceEur: 44,
    oldEur: null,
    image: 'assets/ui-dark.jpg',
    files: ['Nexis-UI-Kit.fig (42 Mo)', 'HTML-Templates.zip (18 Mo)', 'Doc.pdf']
  },
  {
    id: 'prod-audio',
    category: 'audio',
    badge: { fr: 'WAV + LUTS', en: 'WAV + LUTS', ar: 'صوتيات + فلاتر' },
    meta: { fr: '150 EFFETS AUDIO + 30 LUTS', en: '150 SFX + 30 VIDEO LUTS', ar: '150 مؤثر صوتي + 30 فلتر' },
    title: { fr: 'Pack Studio : Sons & Couleurs', en: 'Creator Audio & Color Pack', ar: 'حزمة الاستوديو: صوت وألوان' },
    desc: { fr: 'Effets sonores 24-bit (.wav) et préréglages cinéma (.cube).', en: '24-bit sound effects (.wav) and cinema color presets (.cube).', ar: 'مؤثرات صوتية عالية النقاء وفلاتر ألوان سينمائية.' },
    priceEur: 24,
    oldEur: 39,
    image: 'assets/audio-dark.jpg',
    files: ['SFX-Studio-24bit.zip (620 Mo)', 'Cinema-Luts.cube.zip (45 Mo)', 'Licence.pdf']
  },
  {
    id: 'prod-bundle',
    category: 'pdf',
    badge: { fr: 'INTÉGRALE -46 %', en: 'ALL-IN-ONE -46%', ar: 'الشاملة -46%' },
    meta: { fr: 'COFFRET • PDF + VIDÉO + KITS', en: 'BOX SET • PDF + VIDEO + KITS', ar: 'الباقة • PDF + فيديو + قوالب' },
    title: { fr: 'L\'Architecture Digitale', en: 'Digital Work Architecture', ar: 'الهندسة الرقمية الكاملة' },
    desc: { fr: 'L\'ensemble des guides PDF, la formation vidéo HD, les templates et le UI Kit.', en: 'All PDF handbooks, HD video course, templates, and UI Kit combined.', ar: 'جميع كتب الـ PDF ودورة الفيديو والقوالب وحزمة الواجهات.' },
    priceEur: 69,
    oldEur: 129,
    image: 'assets/hero-nexis.jpg',
    files: ['01-Manuels-PDF.zip', '02-Formation-Video-HD.zip', '03-Templates-Notion.zip', '04-UI-Kit-Figma.zip']
  }
];

const I18N = {
  fr: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06',
    top_notice: 'Livraison numérique instantanée • Code <strong>NEXIS20</strong> (-20 %)',
    nav_notes: 'EDITIONS',
    nav_collection: 'COLLECTION',
    nav_philosophy: 'PHILOSOPHIE',
    search_ph: 'Rechercher un livre PDF, cours vidéo, template...',
    hero_title: 'Le Savoir<br/>En Parfait<br/>Équilibre.',
    hero_desc: 'Livres numériques PDF, formations vidéo HD et systèmes opérationnels conçus avec rigueur. Paiement sécurisé par PayPal et accès immédiat à vos fichiers.',
    hero_cta: 'EXPLORER LES ÉDITIONS',
    btn_acquire: 'Acquérir',
    rail_discover: 'Découvrir',
    cat_eyebrow: 'COLLECTION COMPLÈTE',
    cat_title: 'Livres PDF, Cours Vidéo & Kits',
    f_all: 'Tout',
    f_pdf: 'Livres PDF',
    f_video: 'Cours Vidéo',
    f_templates: 'Templates',
    f_code: 'UI & Code',
    f_audio: 'Audio & LUTs',
    phil_eyebrow: 'PHILOSOPHIE',
    phil_title: 'L\'exigence de l\'objet physique, la liberté du numérique.',
    phil_desc: 'Chaque publication, formation vidéo et kit créatif est livré instantanément après validation PayPal avec une licence nominative sécurisée.',
    p1_t: 'Livraison immédiate',
    p1_d: 'Accès direct à vos fichiers (.pdf, .mp4, .zip) à l\'écran et par e-mail.',
    p2_t: 'Paiement PayPal sécurisé',
    p2_d: 'Règlement en EUR ou USD via PayPal ou carte Visa/Mastercard sans compte.',
    p3_t: 'Protection & Mises à jour',
    p3_d: 'Liens chiffrés et accès gratuit à toutes les rééditions futures.',
    legal_link: 'CGV & Confidentialité',
    legal_body: 'Les livres PDF, formations vidéo et ressources numériques sont livrés par lien sécurisé immédiatement après validation PayPal.',
    cart_title: 'Votre sélection',
    promo_ph: 'Code privilège (NEXIS20)',
    promo_apply: 'OK',
    subtotal: 'Sous-total',
    discount: 'Remise NEXIS20',
    total: 'Total',
    checkout_btn: 'Finaliser l\'achat',
    preview: 'Contenu',
    add: '+ Sélection',
    buy_now: 'Acquérir',
    cart_empty: 'Votre sélection est vide.',
    files_included: 'Fichiers inclus :',
    checkout_h: 'Règlement sécurisé PayPal',
    email_lbl: 'Email de réception des fichiers',
    pay_btn: 'Régler',
    loading: 'Validation PayPal en cours...',
    confirmed: 'Commande confirmée !',
    download: 'Télécharger le reçu & accès (.pdf)'
  },
  en: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06',
    top_notice: 'Instant digital delivery • Code <strong>NEXIS20</strong> (-20%)',
    nav_notes: 'EDITIONS',
    nav_collection: 'COLLECTION',
    nav_philosophy: 'PHILOSOPHY',
    search_ph: 'Search PDF book, video course, template...',
    hero_title: 'Knowledge<br/>In Perfect<br/>Balance.',
    hero_desc: 'PDF books, HD video masterclasses, and operational systems crafted with precision. Verified PayPal checkout and instant file access.',
    hero_cta: 'EXPLORE THE EDITIONS',
    btn_acquire: 'Acquire',
    rail_discover: 'Discover',
    cat_eyebrow: 'FULL COLLECTION',
    cat_title: 'PDF Books, Video Courses & Kits',
    f_all: 'All',
    f_pdf: 'PDF Books',
    f_video: 'Video Courses',
    f_templates: 'Templates',
    f_code: 'UI & Code',
    f_audio: 'Audio & LUTs',
    phil_eyebrow: 'PHILOSOPHY',
    phil_title: 'The craft of print, the speed of digital.',
    phil_desc: 'Every publication, video masterclass, and creative kit is delivered immediately after PayPal confirmation under a personal license.',
    p1_t: 'Instant delivery',
    p1_d: 'Direct access to (.pdf, .mp4, .zip) right on screen and via email.',
    p2_t: 'Verified PayPal checkout',
    p2_d: 'Pay in EUR or USD via PayPal or Visa/Mastercard with no account required.',
    p3_t: 'Protected & updated',
    p3_d: 'Encrypted download links plus free access to future revisions.',
    legal_link: 'Terms & Privacy',
    legal_body: 'PDF books, video courses, and digital assets are delivered via encrypted link immediately after PayPal confirmation.',
    cart_title: 'Your selection',
    promo_ph: 'Privilege code (NEXIS20)',
    promo_apply: 'Apply',
    subtotal: 'Subtotal',
    discount: 'Discount NEXIS20',
    total: 'Total',
    checkout_btn: 'Complete purchase',
    preview: 'Contents',
    add: '+ Select',
    buy_now: 'Acquire',
    cart_empty: 'Your selection is empty.',
    files_included: 'Included files:',
    checkout_h: 'Secure PayPal Checkout',
    email_lbl: 'Email for file delivery',
    pay_btn: 'Pay',
    loading: 'Verifying PayPal transaction...',
    confirmed: 'Order confirmed!',
    download: 'Download receipt & access (.pdf)'
  },
  ar: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06',
    top_notice: 'تسليم رقمي فوري • كود الخصم <strong>NEXIS20</strong> (-20%)',
    nav_notes: 'الإصدارات',
    nav_collection: 'المجموعة',
    nav_philosophy: 'الفلسفة',
    search_ph: 'ابحث عن كتاب PDF، دورة فيديو، قالب...',
    hero_title: 'المعرفة<br/>في أبهى<br/>توازن.',
    hero_desc: 'كتب PDF رقمية، دورات فيديو عالية الدقة، وأنظمة عمل مصممة بإتقان. دفع آمن عبر PayPal ووصول فوري لملفاتك.',
    hero_cta: 'استكشاف الإصدارات',
    btn_acquire: 'اقتناء',
    rail_discover: 'اكتشف',
    cat_eyebrow: 'المجموعة الكاملة',
    cat_title: 'كتب PDF، دورات فيديو وحزم رقمية',
    f_all: 'الكل',
    f_pdf: 'كتب PDF',
    f_video: 'دورات فيديو',
    f_templates: 'قوالب',
    f_code: 'برمجة وUI',
    f_audio: 'صوتيات وفلاتر',
    phil_eyebrow: 'الفلسفة',
    phil_title: 'فخامة المطبوعات، وسرعة المنتجات الرقمية.',
    phil_desc: 'كل كتاب ودورة فيديو وحزمة رقمية تُسلّم فوراً بعد تأكيد PayPal بترخيص شخصي محمي.',
    p1_t: 'تسليم فوري',
    p1_d: 'وصول مباشر إلى ملفاتك (.pdf, .mp4, .zip) على الشاشة وعبر الإيميل.',
    p2_t: 'دفع آمن عبر PayPal',
    p2_d: 'الدفع بالأورو أو الدولار عبر PayPal أو بطاقة Visa/Mastercard دون حساب.',
    p3_t: 'حماية وتحديثات',
    p3_d: 'روابط مشفرة ووصول مجاني لكافة الإصدارات والتحديثات القادمة.',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلّم كتب الـ PDF ودورات الفيديو والموارد الرقمية برابط محمي فور تأكيد الدفع عبر PayPal.',
    cart_title: 'مختاراتك',
    promo_ph: 'كود الامتياز (NEXIS20)',
    promo_apply: 'تطبيق',
    subtotal: 'المجموع الفرعي',
    discount: 'خصم NEXIS20',
    total: 'الإجمالي',
    checkout_btn: 'إتمام الاقتناء',
    preview: 'المحتويات',
    add: '+ إضافة',
    buy_now: 'اقتناء',
    cart_empty: 'سلة الاختيارات فارغة.',
    files_included: 'الملفات المشمولة:',
    checkout_h: 'الدفع الآمن عبر PayPal',
    email_lbl: 'الإيميل لاستلام الملفات',
    pay_btn: 'دفع',
    loading: 'جاري تأكيد PayPal...',
    confirmed: 'تم تأكيد الطلب!',
    download: 'تحميل إيصال الوصول (.pdf)'
  }
};

const state = { lang: 'fr', currency: 'EUR', filter: 'all', search: '', cart: [], promo: false, exhibitIdx: 0 };
const t = (k) => I18N[state.lang][k] || I18N.fr[k] || k;
const fmt = (eur) => (state.currency === 'USD' ? `$${Math.round(eur * 1.08)}` : `${eur} €`);

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2400);
}

/* Velvet Golden Dust Background Canvas */
function initVelvetCanvas() {
  const canvas = document.getElementById('velvetCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  const motes = Array.from({ length: 28 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 1.6,
    vy: 0.00005 + Math.random() * 0.00009,
    alpha: 0.12 + Math.random() * 0.25,
    depth: 0.2 + Math.random() * 0.8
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

    // Warm atmospheric glow near mouse
    const grad = ctx.createRadialGradient(mx * w, my * h, 10, mx * w, my * h, 380);
    grad.addColorStop(0, 'rgba(212, 170, 99, 0.075)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (const m of motes) {
      if (!reduced) {
        m.y -= m.vy;
        if (m.y < -0.05) m.y = 1.05;
      }
      const px = m.x * w + (mx - 0.5) * -36 * m.depth;
      const py = m.y * h + (my - 0.5) * -36 * m.depth;
      ctx.beginPath();
      ctx.arc(px, py, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 170, 99, ${m.alpha})`;
      ctx.fill();
    }

    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
}

/* Interactive Orbital Stage: Orbiting Fragments react to pointer & assemble on hover */
function initOrbitalStage() {
  const stage = document.getElementById('heroOrbitalStage');
  const assembled = document.getElementById('assembledProduct');
  const fragments = stage.querySelectorAll('.orbit-fragment');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  stage.addEventListener('mousemove', (e) => {
    if (reduced) return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    assembled.style.transform = `scale(1) perspective(950px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
  });

  stage.addEventListener('mouseleave', () => {
    assembled.style.transform = '';
    fragments.forEach((f) => { f.style.opacity = ''; });
  });

  // Right vertical rail switcher (01 / 02 / 03) triggers a fresh deconstruct -> assemble animation
  document.querySelectorAll('.rail-num').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.exhibitIdx = Number(btn.dataset.exhibit);
      document.querySelectorAll('.rail-num').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('railDot').style.top = `${10 + state.exhibitIdx * 38}%`;

      // Brief deconstruct, swap asset, then smoothly assemble
      stage.classList.remove('is-assembled');
      setTimeout(() => {
        updateHeroExhibit();
        stage.classList.add('is-assembled');
      }, 260);
    });
  });
}

function updateHeroExhibit() {
  const ex = HERO_EXHIBITS[state.exhibitIdx];
  document.getElementById('heroExhibitImg').src = ex.img;
  document.getElementById('heroExhibitTag').textContent = ex.tag[state.lang];
  document.getElementById('heroExhibitTitle').textContent = ex.title[state.lang];
  document.getElementById('heroExhibitPrice').textContent = fmt(ex.priceEur);
}

function bindTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = (0.5 - (e.clientY - r.top) / r.height) * 10;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 10;
      card.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => { card.classList.remove('is-tilting'); card.style.transform = ''; });
  });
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
    <article class="lux-card" data-tilt>
      <div class="lux-stage">
        <span class="lux-badge">${p.badge[state.lang]}</span>
        <div class="mini-shard s-a" aria-hidden="true"></div>
        <div class="mini-shard s-b" aria-hidden="true"></div>
        <img src="${p.image}" alt="${p.title[state.lang]}" class="lux-photo" loading="lazy" />
        <button type="button" class="lux-preview" data-preview="${p.id}">${t('preview')}</button>
      </div>
      <div>
        <div class="lux-meta" dir="auto">${p.meta[state.lang]}</div>
        <h3 class="lux-title">${p.title[state.lang]}</h3>
        <p class="lux-desc">${p.desc[state.lang]}</p>
      </div>
      <div class="lux-foot">
        <div class="lux-price">
          <strong>${fmt(p.priceEur)}</strong>
          ${p.oldEur ? `<span class="strike">${fmt(p.oldEur)}</span>` : ''}
        </div>
        <div class="lux-btns">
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
    <span class="gold-eyebrow" dir="auto">${p.meta[state.lang]}</span>
    <h3 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:6px;">${p.title[state.lang]}</h3>
    <p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">${p.desc[state.lang]}</p>
    <div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:16px;">
      <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">${t('files_included')}</strong>
      <ul style="list-style:none;display:flex;flex-direction:column;gap:7px;margin-bottom:14px;font-size:0.84rem;font-family:monospace;color:var(--muted);" dir="ltr">
        ${p.files.map((f) => `<li>• ${f}</li>`).join('')}
      </ul>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
        <strong style="font-family:var(--font-serif);font-size:1.4rem;color:var(--gold);">${fmt(p.priceEur)}</strong>
        <button type="button" class="btn-gold-sm" id="prevBuy">${t('btn_acquire')}</button>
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
    <h3 style="font-family:var(--font-serif);font-size:1.5rem;margin:8px 0 4px;">${t('checkout_h')}</h3>
    <p style="color:var(--muted);font-size:0.88rem;margin-bottom:14px;">${items.map((i) => i.title[state.lang]).join(' + ')} — <strong>${fmt(total)}</strong></p>
    <label style="display:block;font-size:0.82rem;font-weight:600;margin-bottom:6px;">${t('email_lbl')}</label>
    <input type="email" id="buyerEmail" value="client@exemple.com" style="width:100%;padding:10px;background:var(--bg);color:var(--ivory);border:1px solid var(--border);border-radius:6px;margin-bottom:14px;" />
    <button type="button" class="btn-paypal" id="confirmPay">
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
          <div style="width:44px;height:44px;border-radius:50%;background:var(--gold);color:#080706;display:grid;place-items:center;margin:0 auto 10px;font-weight:800;">✓</div>
          <h3 style="font-family:var(--font-serif);font-size:1.5rem;">${t('confirmed')}</h3>
          <p style="color:var(--muted);font-size:0.86rem;" dir="ltr">#${ref} • ${email}</p>
        </div>
        <ul style="list-style:none;background:var(--bg);padding:12px;border-radius:8px;font-size:0.82rem;font-family:monospace;color:var(--muted);margin-bottom:14px;" dir="ltr">${filesHtml}</ul>
        <button type="button" class="btn-gold-sm" style="width:100%;padding:12px;" id="dlPdf">${t('download')}</button>`;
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
    `BT /F1 15 Tf 50 750 Td (NEXIS EDITION - ${clean(ref)}) Tj ET`,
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
  updateHeroExhibit();
  renderProducts();
  updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
  initVelvetCanvas();
  initOrbitalStage();
  updateHeroExhibit();
  renderProducts();
  updateCart();
  bindTilt();

  document.getElementById('toggleSearchBtn').onclick = () => {
    const d = document.getElementById('searchDrawer');
    d.hidden = !d.hidden;
    if (!d.hidden) document.getElementById('searchInput').focus();
  };
  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  document.getElementById('currencyToggle').addEventListener('click', () => {
    state.currency = state.currency === 'EUR' ? 'USD' : 'EUR';
    document.getElementById('currencyLabel').textContent = state.currency === 'EUR' ? 'EUR €' : 'USD $';
    updateHeroExhibit();
    renderProducts();
    updateCart();
  });
  document.getElementById('filterBar').addEventListener('click', (e) => {
    const b = e.target.closest('.filter-tab');
    if (!b) return;
    document.querySelectorAll('.filter-tab').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    state.filter = b.dataset.filter;
    renderProducts();
  });
  document.getElementById('searchInput').addEventListener('input', (e) => { state.search = e.target.value; renderProducts(); });
  document.getElementById('productsGrid').addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    const buy = e.target.closest('[data-buy]');
    if (add) {
      const p = PRODUCTS.find((x) => x.id === add.dataset.add);
      if (p && !state.cart.some((c) => c.id === p.id)) state.cart.push(p);
      updateCart();
      toast(`✓ ${p.title[state.lang]}`);
    }
    if (buy) startCheckout([PRODUCTS.find((x) => x.id === buy.dataset.buy)]);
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
  document.getElementById('heroBuyBtn').onclick = () => {
    const ex = HERO_EXHIBITS[state.exhibitIdx];
    const prod = PRODUCTS.find((p) => p.id === ex.id) || PRODUCTS[5];
    startCheckout([prod]);
  };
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
});
