const PRODUCTS = [
  {
    id: 'ebook-business',
    category: 'pdf',
    badge: { fr: 'Référence', en: 'Reference', ar: 'مرجع' },
    meta: { fr: 'DOSSIER PDF • 140 PAGES', en: 'PDF DOSSIER • 140 PAGES', ar: 'ملف PDF • 140 صفحة' },
    title: { fr: 'Stratégie & Actifs Numériques', en: 'Digital Assets Strategy', ar: 'استراتيجية الأصول الرقمية' },
    desc: { fr: 'Structurer, valoriser et automatiser un catalogue d\'ouvrages PDF.', en: 'Structure, price, and automate a digital PDF catalog.', ar: 'هيكلة وتسعير وأتمتة بيع الكتب والمستندات الرقمية.' },
    priceEur: 29,
    oldEur: 45,
    bg: '#1E4D3B',
    tag: 'FOLIO 01',
    toc: {
      fr: ['I. Positionnement haute valeur', 'II. Édition & mise en page PDF', 'III. Paiement PayPal & sécurité', 'IV. Diffusion internationale'],
      en: ['I. High-value positioning', 'II. PDF editorial layout', 'III. PayPal & file security', 'IV. Global distribution'],
      ar: ['I. التموضع وتحديد القيمة', 'II. إخراج ملفات الـ PDF', 'III. الدفع بـ PayPal والحماية', 'IV. الانتشار والبيع']
    }
  },
  {
    id: 'pack-notion',
    category: 'templates',
    badge: { fr: 'Direction', en: 'Executive', ar: 'تنفيذي' },
    meta: { fr: 'SYSTÈME + PDF', en: 'SYSTEM + PDF', ar: 'نظام + PDF' },
    title: { fr: 'Pilotage Financier & Contrats', en: 'Financial & Ops Suite', ar: 'نظام الإدارة والعقود' },
    desc: { fr: '50 gabarits exécutifs pour devis, trésorerie et suivi client.', en: '50 executive templates for quotes, cashflow, and client tracking.', ar: '50 قالباً احترافياً للعقود، عروض الأسعار والمالية.' },
    priceEur: 39,
    oldEur: 59,
    bg: '#3B231E',
    tag: 'FOLIO 02',
    toc: {
      fr: ['I. Registre de devis & clients', 'II. Trésorerie prévisionnelle', 'III. Suivi des livrables', 'IV. Guide PDF inclus'],
      en: ['I. Quote & client ledger', 'II. Cashflow forecast', 'III. Delivery tracking', 'IV. PDF handbook'],
      ar: ['I. سجل عروض الأسعار', 'II. التدفقات المالية', 'III. متابعة التسليم', 'IV. دليل PDF مرفق']
    }
  },
  {
    id: 'guide-ads',
    category: 'pdf',
    badge: { fr: 'Édition 2026', en: '2026 Edition', ar: 'إصدار 2026' },
    meta: { fr: 'MANUEL PDF • 95 PAGES', en: 'PDF MANUAL • 95 PAGES', ar: 'دليل PDF • 95 صفحة' },
    title: { fr: 'Acquisition & Croissance Ciblée', en: 'Targeted Growth Playbook', ar: 'دليل النمو والاستقطاب' },
    desc: { fr: 'Méthodologie de campagnes rentables sur Meta et TikTok.', en: 'Profitable acquisition frameworks for Meta and TikTok.', ar: 'منهجية الحملات الإعلانية المربحة على ميتا وتيك توك.' },
    priceEur: 24,
    oldEur: null,
    bg: '#1D283A',
    tag: 'FOLIO 03',
    toc: {
      fr: ['I. Audiences qualifiées', 'II. Rédaction de l\'offre', 'III. Pilotage du budget', 'IV. Mesure du ROI'],
      en: ['I. Qualified audiences', 'II. Offer copywriting', 'III. Budget governance', 'IV. ROI analysis'],
      ar: ['I. استهداف الجمهور المناسب', 'II. صياغة العرض', 'III. إدارة الميزانية', 'IV. قياس العائد']
    }
  },
  {
    id: 'kit-legal',
    category: 'templates',
    badge: { fr: 'Conformité', en: 'Compliance', ar: 'امتثال' },
    meta: { fr: 'MODÈLES PDF & WORD', en: 'PDF & WORD', ar: 'PDF و Word' },
    title: { fr: 'Cadre Juridique & CGV PayPal', en: 'Legal & PayPal Framework', ar: 'الإطار القانوني وشروط PayPal' },
    desc: { fr: 'Clauses rédigées pour la vente sécurisée de biens numériques.', en: 'Drafted clauses tailored for secure digital commerce.', ar: 'بنود قانونية جاهزة لمتاجر المنتجات الرقمية.' },
    priceEur: 19,
    oldEur: 29,
    bg: '#2E261B',
    tag: 'FOLIO 04',
    toc: {
      fr: ['I. CGV produits numériques', 'II. Politique de confidentialité', 'III. Licence individuelle', 'IV. Conformité PayPal'],
      en: ['I. Digital Terms of Sale', 'II. Privacy Policy', 'III. Single-user license', 'IV. PayPal compliance'],
      ar: ['I. شروط البيع الرقمية', 'II. سياسة الخصوصية', 'III. الترخيص الفردي', 'IV. متطلبات PayPal']
    }
  },
  {
    id: 'ui-system',
    category: 'templates',
    badge: { fr: 'Design', en: 'Design', ar: 'تصميم' },
    meta: { fr: 'FIGMA + GUIDE PDF', en: 'FIGMA + PDF', ar: 'Figma + PDF' },
    title: { fr: 'Direction Artistique & Typo', en: 'Editorial Art Direction', ar: 'التوجيه الفني وتنسيق الخطوط' },
    desc: { fr: 'Grilles de précision et gabarits Figma pour interfaces sobres.', en: 'Precision grids and Figma systems for refined storefronts.', ar: 'شبكات التصميم وقوالب Figma للمتاجر الراقية.' },
    priceEur: 35,
    oldEur: null,
    bg: '#222220',
    tag: 'FOLIO 05',
    toc: {
      fr: ['I. Palettes durables', 'II. Typographie éditoriale', 'III. Espacements & rythme', 'IV. Fichiers Figma'],
      en: ['I. Timeless palettes', 'II. Editorial typography', 'III. Rhythm & spacing', 'IV. Figma files'],
      ar: ['I. اختيار الألوان الراقية', 'II. الخطوط والعناوين', 'III. التوازن والمساحات', 'IV. ملفات Figma']
    }
  },
  {
    id: 'bundle-all',
    category: 'bundle',
    badge: { fr: 'Intégrale -38 %', en: 'Full -38%', ar: 'الشاملة -38%' },
    meta: { fr: 'COFFRET • 180 PAGES', en: 'COLLECTION • 180 PAGES', ar: 'المجموعة • 180 صفحة' },
    title: { fr: 'Maîtrise & Architecture Digitale', en: 'Digital Mastery Collection', ar: 'المجموعة الشاملة والقيادة الرقمية' },
    desc: { fr: 'L\'ensemble des dossiers PDF, 50 modèles et le cadre juridique.', en: 'All PDF dossiers, 50 executive templates, and legal framework.', ar: 'كافة ملفات الـ PDF مع الـ 50 قالباً والحزمة القانونية.' },
    priceEur: 49,
    oldEur: 79,
    bg: '#161513',
    tag: 'FOLIO 06',
    toc: {
      fr: ['I. 5 Dossiers PDF complets', 'II. 50 Modèles exécutifs', 'III. Cadre Juridique PayPal', 'IV. Rééditions à vie'],
      en: ['I. 5 Complete PDF Dossiers', 'II. 50 Executive Templates', 'III. PayPal Legal Kit', 'IV. Lifetime editions'],
      ar: ['I. 5 ملفات PDF كاملة', 'II. 50 قالباً تنفيذياً', 'III. الحزمة القانونية', 'IV. تحديثات مدى الحياة']
    }
  }
];

const I18N = {
  fr: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'Éditions PDF Haute Définition • -20 % avec le code <strong>NEXIS20</strong>',
    nav_featured: 'Édition Vedette',
    nav_catalog: 'Collection',
    nav_faq: 'Garanties & FAQ',
    brand_sub: 'COLLECTION PRIVÉE',
    nav_cart: 'Sélection',
    hero_eyebrow: 'TIRAGES NUMÉRIQUES • 2026',
    hero_title: 'Savoir exécutif, édité en <em>PDF</em> de référence.',
    hero_desc: 'Dossiers stratégiques, cadres juridiques et manuels d\'exécution pour dirigeants et indépendants. Paiement PayPal vérifié et accès immédiat.',
    hero_cta_1: 'Découvrir les dossiers',
    hero_cta_2: 'Consulter l\'intégrale',
    hero_book_title: 'Maîtrise &amp; Architecture Digitale',
    hero_book_sub: 'Édition intégrale • 180 pages',
    hero_book_pages: 'ÉDITION 2026',
    spot_kicker: 'COFFRET INTÉGRAL',
    spot_title: 'L\'intégralité des 5 dossiers PDF et 50 gabarits exécutifs.',
    spot_desc: 'Conçu comme un ouvrage de référence complet : méthodologie de vente digitale, modèles de contrats et conformité PayPal réunis dans un téléchargement sécurisé.',
    spot_l1: '• 180 pages PDF haute définition + 50 modèles Notion',
    spot_l2: '• Livraison instantanée et lien chiffré par e-mail',
    spot_l3: '• Rééditions futures incluses sans frais',
    btn_acquire: 'Acquérir l\'intégrale',
    cat_eyebrow: 'ARCHIVES & ÉDITIONS',
    cat_title: 'Dossiers disponibles',
    f_all: 'Tout',
    f_pdf: 'Dossiers',
    f_kits: 'Systèmes',
    f_pack: 'Intégrale',
    search_ph: 'Rechercher...',
    man_kicker: 'ENGAGEMENTS',
    man_title: 'Exigence éditoriale & protection.',
    p1_t: 'Accès immédiat',
    p1_d: 'Téléchargement instantané dès validation PayPal et copie e-mail.',
    p2_t: 'Licence nominative',
    p2_d: 'Liens chiffrés et identification personnelle sur chaque exemplaire.',
    p3_t: 'Paiement PayPal',
    p3_d: 'Règlement sécurisé en EUR ou USD via PayPal et cartes bancaires.',
    faq_title: 'Questions fréquentes',
    fq1: 'Comment accéder à mes fichiers après le règlement ?',
    fa1: 'Le téléchargement s\'ouvre immédiatement après confirmation PayPal et un lien personnel vous est envoyé par e-mail.',
    fq2: 'Le paiement par carte bancaire est-il accepté ?',
    fa2: 'Oui, PayPal permet de régler par Visa ou Mastercard sans posséder de compte PayPal.',
    fq3: 'Puis-je lire les PDF sur mobile et tablette ?',
    fa3: 'Oui, tous les fichiers sont optimisés en PDF haute définition pour ordinateur, tablette et téléphone.',
    legal_link: 'Conditions & Confidentialité',
    legal_body: 'Les dossiers PDF sont délivrés instantanément après confirmation du paiement PayPal. Chaque exemplaire fait l\'objet d\'une licence strictement personnelle.',
    cart_title: 'Votre sélection',
    promo_ph: 'Code privilège (NEXIS20)',
    promo_apply: 'Appliquer',
    subtotal: 'Sous-total',
    discount: 'Remise NEXIS20',
    total: 'Total',
    checkout_btn: 'Finaliser l\'achat',
    preview: 'Sommaire',
    add: '+ Sélection',
    buy_now: 'Acquérir',
    cart_empty: 'Votre sélection est vide.',
    checkout_h: 'Règlement sécurisé PayPal',
    email_lbl: 'E-mail de livraison de votre exemplaire PDF',
    pay_btn: 'Régler',
    loading: 'Validation PayPal en cours...',
    confirmed: 'Commande confirmée',
    download: 'Télécharger votre PDF (.pdf)'
  },
  en: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'High-Resolution PDF Editions • 20% off with code <strong>NEXIS20</strong>',
    nav_featured: 'Flagship Edition',
    nav_catalog: 'Collection',
    nav_faq: 'Guarantees & FAQ',
    brand_sub: 'PRIVATE COLLECTION',
    nav_cart: 'Selection',
    hero_eyebrow: 'DIGITAL EDITIONS • 2026',
    hero_title: 'Executive knowledge, published in reference <em>PDF</em>.',
    hero_desc: 'Strategic dossiers, legal frameworks, and execution manuals for founders and consultants. Verified PayPal checkout and instant access.',
    hero_cta_1: 'Explore dossiers',
    hero_cta_2: 'View full collection',
    hero_book_title: 'Digital Mastery Collection',
    hero_book_sub: 'Complete edition • 180 pages',
    hero_book_pages: '2026 EDITION',
    spot_kicker: 'COMPLETE BOX SET',
    spot_title: 'All 5 PDF dossiers and 50 executive templates in one release.',
    spot_desc: 'Designed as a complete reference library: digital sales methodology, contract templates, and PayPal compliance in one secure download.',
    spot_l1: '• 180 high-resolution PDF pages + 50 Notion templates',
    spot_l2: '• Instant delivery and encrypted email link',
    spot_l3: '• Future revisions included at no extra cost',
    btn_acquire: 'Acquire collection',
    cat_eyebrow: 'ARCHIVES & EDITIONS',
    cat_title: 'Available dossiers',
    f_all: 'All',
    f_pdf: 'Dossiers',
    f_kits: 'Systems',
    f_pack: 'Complete',
    search_ph: 'Search...',
    man_kicker: 'COMMITMENTS',
    man_title: 'Editorial rigor & protection.',
    p1_t: 'Immediate access',
    p1_d: 'Instant download upon PayPal confirmation plus email backup.',
    p2_t: 'Personal license',
    p2_d: 'Encrypted download links and personalized identification.',
    p3_t: 'PayPal checkout',
    p3_d: 'Protected payments in EUR or USD via PayPal and major cards.',
    faq_title: 'Frequently asked questions',
    fq1: 'How do I access my files after payment?',
    fa1: 'The download opens right after PayPal confirms your order, and a personal link is emailed to you.',
    fq2: 'Are credit and debit cards accepted?',
    fa2: 'Yes, PayPal processes Visa and Mastercard directly with no PayPal account required.',
    fq3: 'Can I read the PDFs on mobile and tablet?',
    fa3: 'Yes, every file is formatted in crisp high-resolution PDF for desktop, tablet, and phone.',
    legal_link: 'Terms & Privacy',
    legal_body: 'PDF dossiers are delivered immediately after PayPal confirmation. Each copy is licensed strictly for individual use.',
    cart_title: 'Your selection',
    promo_ph: 'Privilege code (NEXIS20)',
    promo_apply: 'Apply',
    subtotal: 'Subtotal',
    discount: 'NEXIS20 Discount',
    total: 'Total',
    checkout_btn: 'Complete purchase',
    preview: 'Contents',
    add: '+ Select',
    buy_now: 'Acquire',
    cart_empty: 'Your selection is empty.',
    checkout_h: 'Secure PayPal Checkout',
    email_lbl: 'Email address for your PDF copy',
    pay_btn: 'Pay',
    loading: 'Verifying PayPal transaction...',
    confirmed: 'Order confirmed',
    download: 'Download your PDF (.pdf)'
  },
  ar: {
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    top_notice: 'إصدارات PDF عالية الدقة • خصم 20% بالكود <strong>NEXIS20</strong>',
    nav_featured: 'الإصدار الرئيسي',
    nav_catalog: 'المجموعة',
    nav_faq: 'الضمانات والأسئلة',
    brand_sub: 'المجموعة الخاصة',
    nav_cart: 'المختارات',
    hero_eyebrow: 'إصدارات رقمية • 2026',
    hero_title: 'خلاصة المعرفة التنفيذية، في ملفات <em>PDF</em> مرجعية.',
    hero_desc: 'ملفات استراتيجية، أطر قانونية، وأدلة تنفيذ عملية لأصحاب المشاريع والمستقلين. دفع موثوق عبر PayPal ووصول فوري.',
    hero_cta_1: 'استكشاف الملفات',
    hero_cta_2: 'تصفح المجموعة الكاملة',
    hero_book_title: 'المجموعة الشاملة والقيادة الرقمية',
    hero_book_sub: 'الإصدار الكامل • 180 صفحة',
    hero_book_pages: 'إصدار 2026',
    spot_kicker: 'المجموعة الكاملة',
    spot_title: 'جميع الملفات الخمسة بصيغة PDF مع 50 قالباً تنفيذياً.',
    spot_desc: 'صُممت لتكون مرجعاً متكاملاً: منهجية البيع الرقمي، نماذج العقود، ومتطلبات PayPal في تحميل واحد آمن وفوري.',
    spot_l1: '• 180 صفحة PDF عالية الدقة + 50 قالب Notion',
    spot_l2: '• تسليم فوري ورابط مشفر عبر البريد الإلكتروني',
    spot_l3: '• جميع التحديثات المستقبلية مشمولة مجاناً',
    btn_acquire: 'اقتناء المجموعة',
    cat_eyebrow: 'الأرشيف والإصدارات',
    cat_title: 'الملفات المتاحة',
    f_all: 'الكل',
    f_pdf: 'ملفات PDF',
    f_kits: 'الأنظمة',
    f_pack: 'الشاملة',
    search_ph: 'بحث...',
    man_kicker: 'التزاماتنا',
    man_title: 'دقة التحرير وحماية المحتوى.',
    p1_t: 'وصول فوري',
    p1_d: 'تحميل مباشر فور تأكيد PayPal مع حفظ نسخة في بريدك الإلكتروني.',
    p2_t: 'ترخيص شخصي',
    p2_d: 'روابط مشفرة وحماية مخصصة على كل نسخة يتم تسليمها.',
    p3_t: 'دفع عبر PayPal',
    p3_d: 'دفع محمي بالأورو أو الدولار عبر PayPal والبطاقات البنكية الدولية.',
    faq_title: 'الأسئلة الشائعة',
    fq1: 'كيف أحصل على ملفاتي بعد إتمام الدفع؟',
    fa1: 'يظهر رابط التحميل مباشرة بعد تأكيد PayPal ويصلك رابط شخصي عبر البريد الإلكتروني.',
    fq2: 'هل الدفع بالبطاقة البنكية مقبول؟',
    fa2: 'نعم، تتيح بوابة PayPal الدفع المباشر ببطاقة Visa أو Mastercard دون اشتراط فتح حساب.',
    fq3: 'هل يمكن قراءة الملفات على الهاتف واللوح؟',
    fa3: 'نعم، جميع الملفات مهيأة بصيغة PDF عالية الدقة للعمل على الحاسوب واللوح والهاتف.',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلّم ملفات الـ PDF فوراً بعد تأكيد الدفع عبر PayPal. كل نسخة مرخصة للاستخدام الشخصي فقط.',
    cart_title: 'مختاراتك',
    promo_ph: 'كود الامتياز (NEXIS20)',
    promo_apply: 'تطبيق',
    subtotal: 'المجموع الفرعي',
    discount: 'خصم NEXIS20',
    total: 'الإجمالي',
    checkout_btn: 'إتمام الاقتناء',
    preview: 'الفهرس',
    add: '+ إضافة',
    buy_now: 'اقتناء',
    cart_empty: 'السلة فارغة حالياً.',
    checkout_h: 'الدفع الآمن عبر PayPal',
    email_lbl: 'البريد الإلكتروني لاستلام نسخة الـ PDF',
    pay_btn: 'دفع',
    loading: 'جاري التحقق من PayPal...',
    confirmed: 'تم تأكيد الطلب',
    download: 'تحميل ملف الـ PDF (.pdf)'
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

function bindTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    const max = Number(card.dataset.tiltMax || 5);
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = (0.5 - (e.clientY - r.top) / r.height) * max * 2;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * max * 2;
      card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = '';
    });
  });
}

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
    <article class="g-card tilt-card" data-tilt data-tilt-max="5">
      <div class="g-stage">
        <span class="g-badge">${p.badge[state.lang]}</span>
        <div class="g-book" style="background:${p.bg}">
          <span class="g-book-tag">${p.tag}</span>
          <div class="g-book-title">${p.title[state.lang]}</div>
          <div class="g-book-foot">NEXIS PRIVÉ</div>
        </div>
        <button type="button" class="g-preview" data-preview="${p.id}">${t('preview')}</button>
      </div>
      <div>
        <div class="g-meta" dir="auto">${p.meta[state.lang]}</div>
        <h3 class="g-title">${p.title[state.lang]}</h3>
        <p class="g-desc">${p.desc[state.lang]}</p>
      </div>
      <div class="g-foot">
        <div class="price-pair">
          <strong style="font-size:1.4rem;">${fmt(p.priceEur)}</strong>
          ${p.oldEur ? `<span class="strike">${fmt(p.oldEur)}</span>` : ''}
        </div>
        <div class="g-btns">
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
    <span class="bronze-eyebrow" dir="auto">${p.meta[state.lang]}</span>
    <h3 style="font-family:var(--font-serif);font-size:1.55rem;margin-bottom:6px;">${p.title[state.lang]}</h3>
    <p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">${p.desc[state.lang]}</p>
    <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:16px;">
      <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:14px;font-size:0.9rem;color:var(--muted);">
        ${p.toc[state.lang].map((l) => `<li>• ${l}</li>`).join('')}
      </ul>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
        <strong style="font-family:var(--font-serif);font-size:1.4rem;color:var(--bronze);">${fmt(p.priceEur)}</strong>
        <button type="button" class="btn btn-bronze btn-sm" id="prevBuy">${t('buy_now')}</button>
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
          <div style="width:44px;height:44px;border-radius:50%;background:var(--emerald);color:#fff;display:grid;place-items:center;margin:0 auto 10px;font-weight:700;">✓</div>
          <h3 style="font-family:var(--font-serif);font-size:1.5rem;">${t('confirmed')}</h3>
          <p style="color:var(--muted);font-size:0.86rem;" dir="ltr">#${ref} • ${email}</p>
        </div>
        <button type="button" class="btn btn-bronze" style="width:100%;" id="dlPdf">${t('download')}</button>`;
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
    `BT /F1 15 Tf 50 750 Td (NEXIS PRIVE - ${clean(ref)}) Tj ET`,
    `BT /F1 11 Tf 50 720 Td (Title: ${clean(title)}) Tj ET`,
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
    const b = e.target.closest('.tab-btn');
    if (!b) return;
    document.querySelectorAll('.tab-btn').forEach((x) => x.classList.remove('active'));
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
  document.getElementById('heroPreviewBtn').onclick = () => showPreview('bundle-all');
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
