const PRODUCTS = [
  {
    id: 'ebook-business',
    category: 'pdf',
    badge: { fr: 'Top', en: 'Top', ar: 'الأعلى مبيعاً' },
    meta: { fr: 'PDF • 140 PAGES', en: 'PDF • 140 PAGES', ar: 'PDF • 140 صفحة' },
    title: { fr: 'Système de Vente Digitale', en: 'Digital Sales Playbook', ar: 'نظام المبيعات الرقمية' },
    desc: { fr: 'Créer, packager et automatiser vos ventes de fichiers PDF.', en: 'Create, package, and automate your PDF product sales.', ar: 'إنشاء وتجهيز وأتمتة بيع ملفات الـ PDF.' },
    priceEur: 29,
    oldEur: 45,
    bg: '#1D4ED8',
    tag: 'PDF-01',
    toc: {
      fr: ['01. Choix de l\'offre', '02. Mise en page PDF', '03. Intégration PayPal', '04. Acquisition trafic'],
      en: ['01. Offer selection', '02. PDF typesetting', '03. PayPal integration', '04. Traffic acquisition'],
      ar: ['01. اختيار العرض', '02. تنسيق الـ PDF', '03. ربط PayPal', '04. جلب الزوار']
    }
  },
  {
    id: 'pack-notion',
    category: 'templates',
    badge: { fr: 'Kit', en: 'Kit', ar: 'حزمة' },
    meta: { fr: 'NOTION + PDF', en: 'NOTION + PDF', ar: 'Notion + PDF' },
    title: { fr: '50 Modèles Gestion & Devis', en: '50 Ops & Invoicing Templates', ar: '50 قالب إدارة وفوترة' },
    desc: { fr: 'Tableaux de bord clients, trésorerie et suivi de projets.', en: 'Client dashboards, cashflow, and project trackers.', ar: 'لوحات متابعة العملاء، الميزانية، والمشاريع.' },
    priceEur: 39,
    oldEur: 59,
    bg: '#09090B',
    tag: 'KIT-02',
    toc: {
      fr: ['01. CRM & Devis', '02. Trésorerie', '03. Planning', '04. Guide PDF'],
      en: ['01. CRM & Quotes', '02. Cashflow', '03. Schedule', '04. PDF Manual'],
      ar: ['01. إدارة الزبائن', '02. الميزانية', '03. التخطيط', '04. دليل PDF']
    }
  },
  {
    id: 'guide-ads',
    category: 'pdf',
    badge: { fr: '2026', en: '2026', ar: '2026' },
    meta: { fr: 'PDF • 95 PAGES', en: 'PDF • 95 PAGES', ar: 'PDF • 95 صفحة' },
    title: { fr: 'Publicité Meta & TikTok', en: 'Meta & TikTok Ads Guide', ar: 'دليل إعلانات ميتا وتيك توك' },
    desc: { fr: 'Structurer vos campagnes pour vendre des produits numériques.', en: 'Campaign structures built for selling digital downloads.', ar: 'هيكلة الحملات الإعلانية لبيع المنتجات الرقمية.' },
    priceEur: 24,
    oldEur: null,
    bg: '#334155',
    tag: 'PDF-03',
    toc: {
      fr: ['01. Pixel & Tracking', '02. Créatives', '03. Budgets', '04. Scaling'],
      en: ['01. Pixel & Tracking', '02. Creatives', '03. Budgets', '04. Scaling'],
      ar: ['01. التتبع والبيكسل', '02. الإعلانات', '03. الميزانية', '04. التوسع']
    }
  },
  {
    id: 'kit-legal',
    category: 'templates',
    badge: { fr: 'PayPal', en: 'PayPal', ar: 'PayPal' },
    meta: { fr: 'PDF & WORD', en: 'PDF & WORD', ar: 'PDF و Word' },
    title: { fr: 'Kit CGV & Conformité Web', en: 'Legal & PayPal Terms Kit', ar: 'حزمة الشروط والامتثال' },
    desc: { fr: 'Modèles juridiques prêts à copier pour boutiques numériques.', en: 'Ready-to-use legal templates for digital storefronts.', ar: 'نماذج قانونية جاهزة للمتاجر الرقمية.' },
    priceEur: 19,
    oldEur: 29,
    bg: '#0F766E',
    tag: 'DOC-04',
    toc: {
      fr: ['01. CGV digitales', '02. Confidentialité', '03. Licence usage', '04. Checklist PayPal'],
      en: ['01. Digital Terms', '02. Privacy', '03. User license', '04. PayPal checklist'],
      ar: ['01. شروط البيع', '02. الخصوصية', '03. الترخيص', '04. قائمة PayPal']
    }
  },
  {
    id: 'ui-system',
    category: 'templates',
    badge: { fr: 'Figma', en: 'Figma', ar: 'Figma' },
    meta: { fr: 'FIGMA + PDF', en: 'FIGMA + PDF', ar: 'Figma + PDF' },
    title: { fr: 'Architecture Interface Web', en: 'Web UI Layout System', ar: 'نظام تصميم الواجهات' },
    desc: { fr: 'Grilles, composants et guide typographique en PDF.', en: 'Grids, components, and PDF typography manual.', ar: 'شبكات التخطيط والمكونات ودليل الخطوط.' },
    priceEur: 35,
    oldEur: null,
    bg: '#1E293B',
    tag: 'UI-05',
    toc: {
      fr: ['01. Grilles 12 col', '02. Composants', '03. Contrastes', '04. Export Figma'],
      en: ['01. 12-col grids', '02. Components', '03. Contrast', '04. Figma export'],
      ar: ['01. الشبكات', '02. المكونات', '03. التباين', '04. ملفات Figma']
    }
  },
  {
    id: 'bundle-all',
    category: 'bundle',
    badge: { fr: '-38 %', en: '-38%', ar: '-38%' },
    meta: { fr: 'PACK • 180 PAGES', en: 'BUNDLE • 180 PAGES', ar: 'باقة • 180 صفحة' },
    title: { fr: 'Système Business & 5 Guides PDF', en: 'Business System & 5 PDF Guides', ar: 'نظام العمل و5 كتب PDF' },
    desc: { fr: 'Tous les guides PDF, les 50 modèles et le kit juridique réunis.', en: 'All PDF guides, 50 templates, and the legal kit combined.', ar: 'جميع كتب الـ PDF مع الـ 50 قالباً والحزمة القانونية.' },
    priceEur: 49,
    oldEur: 79,
    bg: '#111827',
    tag: 'PACK-06',
    toc: {
      fr: ['01. 5 Guides PDF complets', '02. 50 Modèles Notion', '03. Kit Juridique PayPal', '04. Mises à jour à vie'],
      en: ['01. 5 Full PDF Guides', '02. 50 Notion Templates', '03. PayPal Legal Kit', '04. Lifetime updates'],
      ar: ['01. 5 كتب PDF كاملة', '02. 50 قالب Notion', '03. الحزمة القانونية', '04. تحديثات مجانية']
    }
  }
];

const I18N = {
  fr: {
    top_notice: 'Téléchargement instantané PDF • -20 % avec le code <strong>NEXIS20</strong>',
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    search_ph: 'Rechercher un guide, kit, modèle...',
    nav_cart: 'Panier',
    hero_tag: 'CATALOGUE NUMÉRIQUE • FORMAT PDF',
    hero_title: 'Outils concrets &amp; guides PDF prêts à l\'emploi.',
    hero_desc: 'Chaque ressource est conçue pour une application immédiate. Paiement PayPal ou carte bancaire et réception instantanée.',
    hero_cta: 'Parcourir les fiches ↓',
    hero_pill: 'PACK INTÉGRAL • -38 %',
    hero_book_title: 'Système Business &amp; 5 Guides PDF',
    hero_book_sub: '180 pages structurées + 50 modèles Notion + Kit juridique PayPal.',
    btn_preview: 'Sommaire',
    btn_buy: 'Commander',
    sheet_title: 'BLUEPRINT 2026',
    b1_lbl: 'LIVRAISON',
    b1_txt: 'Lien de téléchargement immédiat après paiement et copie envoyée par e-mail.',
    b2_lbl: 'PAIEMENT',
    b2_txt: 'Règlement sécurisé par compte PayPal ou carte Visa/Mastercard sans compte.',
    cat_title: 'Fiches Produits',
    filter_all: 'Tous (6)',
    filter_pdf: 'PDF',
    filter_templates: 'Kits',
    filter_bundle: 'Packs',
    spec_heading: 'Inclus avec chaque achat',
    s1_t: 'PDF Haute Définition',
    s1_d: 'Compatible Mac, Windows, iPad, Android et liseuses.',
    s2_t: 'Liens Protégés',
    s2_d: 'Accès personnel temporisé avec protection anti-partage.',
    s3_t: 'PayPal Business',
    s3_d: 'Encaissement EUR/USD par PayPal ou carte bancaire.',
    s4_t: 'Mises à jour',
    s4_d: 'Nouvelles versions envoyées sans frais supplémentaires.',
    footer_copy: 'Boutique de ressources numériques',
    legal_link: 'CGV & Confidentialité',
    legal_body: 'Les fichiers PDF sont livrés immédiatement par voie électronique après confirmation PayPal. Chaque licence est strictement personnelle et les paiements sont chiffrés directement par PayPal.',
    cart_title: 'Panier',
    promo_ph: 'Code promo (NEXIS20)',
    promo_apply: 'OK',
    subtotal: 'Sous-total',
    discount: 'Remise NEXIS20',
    total: 'Total',
    checkout_btn: 'Payer maintenant',
    add: '+ Panier',
    buy_now: 'Acheter',
    cart_empty: 'Panier vide.',
    checkout_h: 'Règlement PayPal',
    email_lbl: 'Email de livraison du PDF',
    pay_btn: 'Payer',
    loading: 'Validation PayPal en cours...',
    confirmed: 'Paiement confirmé',
    download: 'Télécharger votre PDF (.pdf)'
  },
  en: {
    top_notice: 'Instant PDF delivery • 20% off with code <strong>NEXIS20</strong>',
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    search_ph: 'Search guide, kit, template...',
    nav_cart: 'Cart',
    hero_tag: 'DIGITAL CATALOG • PDF FORMAT',
    hero_title: 'Practical tools &amp; ready-to-use PDF guides.',
    hero_desc: 'Every resource is built for immediate execution. Pay via PayPal or card and receive your files instantly.',
    hero_cta: 'Browse sheets ↓',
    hero_pill: 'FULL BUNDLE • -38%',
    hero_book_title: 'Business System &amp; 5 PDF Guides',
    hero_book_sub: '180 structured pages + 50 Notion templates + PayPal legal kit.',
    btn_preview: 'Contents',
    btn_buy: 'Order',
    sheet_title: 'BLUEPRINT 2026',
    b1_lbl: 'DELIVERY',
    b1_txt: 'Immediate download link after checkout plus a copy sent to your inbox.',
    b2_lbl: 'CHECKOUT',
    b2_txt: 'Encrypted payment via PayPal or Visa/Mastercard with no account required.',
    cat_title: 'Product Sheets',
    filter_all: 'All (6)',
    filter_pdf: 'PDF',
    filter_templates: 'Kits',
    filter_bundle: 'Bundles',
    spec_heading: 'Included with every order',
    s1_t: 'High-Res PDF',
    s1_d: 'Works on Mac, Windows, iPad, Android, and e-readers.',
    s2_t: 'Protected Links',
    s2_d: 'Time-limited personal access with anti-sharing protection.',
    s3_t: 'PayPal Business',
    s3_d: 'Accept EUR/USD via PayPal balance or credit/debit cards.',
    s4_t: 'Free Updates',
    s4_d: 'Revised editions delivered automatically at no extra cost.',
    footer_copy: 'Digital resources storefront',
    legal_link: 'Terms & Privacy',
    legal_body: 'PDF files are delivered electronically immediately after PayPal confirmation. Each license is strictly personal and payments are encrypted directly by PayPal.',
    cart_title: 'Cart',
    promo_ph: 'Promo code (NEXIS20)',
    promo_apply: 'Apply',
    subtotal: 'Subtotal',
    discount: 'Discount NEXIS20',
    total: 'Total',
    checkout_btn: 'Pay now',
    add: '+ Cart',
    buy_now: 'Buy',
    cart_empty: 'Your cart is empty.',
    checkout_h: 'PayPal Checkout',
    email_lbl: 'Email for PDF delivery',
    pay_btn: 'Pay',
    loading: 'Verifying PayPal payment...',
    confirmed: 'Payment confirmed',
    download: 'Download your PDF (.pdf)'
  },
  ar: {
    top_notice: 'تسليم فوري لملفات PDF • خصم 20% بالكود <strong>NEXIS20</strong>',
    back_hub: '← 01 / 02 / 03 / 04 / 05',
    search_ph: 'ابحث عن دليل أو قالب...',
    nav_cart: 'السلة',
    hero_tag: 'مكتبة رقمية • صيغة PDF',
    hero_title: 'أدوات عملية وأدلة PDF جاهزة للتنفيذ المباشر.',
    hero_desc: 'كل ملف مصمم للتطبيق الفوري. ادفع عبر PayPal أو البطاقة البنكية واستلم نسختك في نفس اللحظة.',
    hero_cta: 'تصفح البطاقات ↓',
    hero_pill: 'الباقة الشاملة • -38%',
    hero_book_title: 'نظام العمل و5 كتب PDF',
    hero_book_sub: '180 صفحة منظمة + 50 قالب Notion + الحزمة القانونية لـ PayPal.',
    btn_preview: 'الفهرس',
    btn_buy: 'اطلب الآن',
    sheet_title: 'BLUEPRINT 2026',
    b1_lbl: 'التسليم',
    b1_txt: 'رابط تحميل مباشر فور الدفع مع نسخة تصل فوراً لبريدك الإلكتروني.',
    b2_lbl: 'الدفع',
    b2_txt: 'دفع آمن عبر حساب PayPal أو بطاقة Visa/Mastercard دون اشتراط حساب.',
    cat_title: 'بطاقات المنتجات',
    filter_all: 'الكل (6)',
    filter_pdf: 'PDF',
    filter_templates: 'قوالب',
    filter_bundle: 'باقات',
    spec_heading: 'مشمول مع كل عملية شراء',
    s1_t: 'PDF عالي الدقة',
    s1_d: 'يعمل على الحاسوب، التابلت، والهاتف بسلاسة.',
    s2_t: 'روابط محمية',
    s2_d: 'وصول شخصي مؤقت مع حماية ضد النشر غير المصرح.',
    s3_t: 'PayPal Business',
    s3_d: 'استقبال المدفوعات بالأورو والدولار عبر PayPal والبطاقات.',
    s4_t: 'تحديثات مجانية',
    s4_d: 'تصلك الإصدارات المحدثة مجاناً دون أي رسوم إضافية.',
    footer_copy: 'متجر الموارد والكتب الرقمية',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلم ملفات الـ PDF إلكترونياً فور تأكيد PayPal. كل ترخيص مخصص للاستخدام الشخصي فقط.',
    cart_title: 'السلة',
    promo_ph: 'كود الخصم (NEXIS20)',
    promo_apply: 'تطبيق',
    subtotal: 'المجموع الفرعي',
    discount: 'خصم NEXIS20',
    total: 'الإجمالي',
    checkout_btn: 'ادفع الآن',
    add: '+ للسلة',
    buy_now: 'شراء',
    cart_empty: 'السلة فارغة.',
    checkout_h: 'الدفع عبر PayPal',
    email_lbl: 'الإيميل لاستلام الـ PDF',
    pay_btn: 'دفع',
    loading: 'جاري تأكيد الدفع عبر PayPal...',
    confirmed: 'تم تأكيد الدفع',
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
    const max = Number(card.dataset.tiltMax || 6);
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = (0.5 - (e.clientY - r.top) / r.height) * max * 2;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * max * 2;
      card.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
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
    <article class="h-card tilt-card" data-tilt data-tilt-max="5">
      <div class="h-visual">
        <span class="h-badge">${p.badge[state.lang]}</span>
        <div class="h-doc" style="background:${p.bg}">
          <span class="h-doc-tag">${p.tag}</span>
          <div class="h-doc-title">${p.title[state.lang]}</div>
          <div class="h-doc-foot">NEXIS PDF</div>
        </div>
      </div>

      <div class="h-body">
        <div>
          <div class="h-meta">${p.meta[state.lang]}</div>
          <h3 class="h-title">${p.title[state.lang]}</h3>
          <p class="h-desc">${p.desc[state.lang]}</p>
        </div>

        <div class="h-foot">
          <div class="h-price">
            <strong>${fmt(p.priceEur)}</strong>
            ${p.oldEur ? `<span class="strike">${fmt(p.oldEur)}</span>` : ''}
          </div>
          <div class="h-actions">
            <button type="button" class="btn-mini" data-preview="${p.id}">${t('btn_preview')}</button>
            <button type="button" class="btn-mini" data-add="${p.id}">${t('add')}</button>
            <button type="button" class="btn-mini buy" data-buy="${p.id}">${t('buy_now')}</button>
          </div>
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
    <span class="swiss-kicker">${p.meta[state.lang]}</span>
    <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:6px;">${p.title[state.lang]}</h3>
    <p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">${p.desc[state.lang]}</p>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:16px;">
      <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:14px;font-size:0.88rem;">
        ${p.toc[state.lang].map((l) => `<li>• ${l}</li>`).join('')}
      </ul>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
        <strong style="font-size:1.2rem;">${fmt(p.priceEur)}</strong>
        <button type="button" class="btn btn-cobalt btn-sm" id="prevBuy">${t('btn_buy')}</button>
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
      box.innerHTML = `
        <div style="text-align:center;margin-bottom:16px;">
          <div style="width:44px;height:44px;border-radius:50%;background:var(--cobalt);color:#fff;display:grid;place-items:center;margin:0 auto 10px;font-weight:700;">✓</div>
          <h3>${t('confirmed')}</h3>
          <p style="color:var(--muted);font-size:0.86rem;">#${ref} • ${email}</p>
        </div>
        <button type="button" class="btn btn-cobalt" style="width:100%;" id="dlPdf">${t('download')}</button>`;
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
    `BT /F1 15 Tf 50 750 Td (NEXIS DIGITAL - ${clean(ref)}) Tj ET`,
    `BT /F1 11 Tf 50 720 Td (Product: ${clean(title)}) Tj ET`,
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
});
