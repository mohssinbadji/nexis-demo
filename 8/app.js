/* ============================================================
   NEXIS — Version 08 (Flagship Studio Photography & Interactive Lab)
   Pure Digital Products (Zero Video) • High-Craft Interactive UI
   ============================================================ */

const HERO_EXHIBITS = [
  {
    id: 'prod-bundle',
    img: 'assets/hero-nexis.jpg',
    chip: { fr: 'PDF HD • 180 PAGES', en: 'PDF HD • 180 PAGES', ar: 'PDF • 180 صفحة' },
    tag: { fr: 'ÉDITION 01 • PDF + TEMPLATES + UI', en: 'EDITION 01 • PDF + TEMPLATES + UI', ar: 'إصدار 01 • PDF + قوالب + واجهات' },
    title: { fr: 'L\'Architecture Digitale', en: 'Digital Work Architecture', ar: 'الهندسة الرقمية الكاملة' },
    priceEur: 69
  },
  {
    id: 'prod-pdf',
    img: 'assets/pdf-dark.jpg',
    chip: { fr: 'MANUEL • 140 PAGES', en: 'MANUAL • 140 PAGES', ar: 'كتاب • 140 صفحة' },
    tag: { fr: 'ÉDITION 02 • LIVRE PDF', en: 'EDITION 02 • PDF BOOK', ar: 'إصدار 02 • كتاب PDF' },
    title: { fr: 'Manuel Business Digital', en: 'Digital Business Handbook', ar: 'دليل التجارة الرقمية' },
    priceEur: 29
  },
  {
    id: 'prod-workbook',
    img: 'assets/workbook-dark.jpg',
    chip: { fr: 'CAHIER • 95 PAGES', en: 'WORKBOOK • 95 PAGES', ar: 'دفتر • 95 صفحة' },
    tag: { fr: 'ÉDITION 03 • STRATÉGIE PDF', en: 'EDITION 03 • STRATEGY PDF', ar: 'إصدار 03 • دفتر استراتيجي' },
    title: { fr: 'Cahier Stratégie & Croissance', en: 'Strategy & Growth Workbook', ar: 'دفتر الاستراتيجية والنمو' },
    priceEur: 39
  }
];

const PRODUCTS = [
  {
    id: 'prod-pdf',
    category: 'pdf',
    badge: { fr: 'LIVRE PDF • 140 p.', en: 'PDF BOOK • 140 p.', ar: 'كتاب PDF • 140 ص' },
    meta: { fr: 'E-BOOK PDF • LIVRAISON DIRECTE', en: 'PDF E-BOOK • DIRECT DELIVERY', ar: 'كتاب PDF • تسليم فوري' },
    title: { fr: 'Manuel Business Digital', en: 'Digital Business Handbook', ar: 'دليل التجارة الرقمية' },
    desc: { fr: 'Guide méthodologique complet pour lancer et automatiser la vente de vos PDF.', en: 'Complete handbook to launch and automate your digital PDF storefront.', ar: 'دليل منهجي متكامل لإطلاق وأتمتة بيع الكتب والملفات الرقمية.' },
    priceEur: 29,
    oldEur: 45,
    image: 'assets/pdf-dark.jpg',
    files: ['Manuel-Business-2026.pdf (14.2 Mo)', 'Checklist-PayPal.pdf (1.8 Mo)']
  },
  {
    id: 'prod-workbook',
    category: 'workbooks',
    badge: { fr: 'CAHIER PRO • 95 p.', en: 'WORKBOOK • 95 p.', ar: 'دفتر عمل • 95 ص' },
    meta: { fr: 'CAHIER PDF + CHECKLISTS', en: 'PDF WORKBOOK + CHECKLISTS', ar: 'دفتر PDF + قوائم تدقيق' },
    title: { fr: 'Cahier Stratégie & Croissance', en: 'Strategy & Growth Workbook', ar: 'دفتر الاستراتيجية والنمو' },
    desc: { fr: '95 pages de plans d\'action, diagrammes financiers et checklists prêtes à remplir.', en: '95 pages of action plans, financial diagrams, and fillable PDF checklists.', ar: '95 صفحة من خطط العمل والرسوم المالية وقوائم التنفيذ التفاعلية.' },
    priceEur: 39,
    oldEur: 59,
    image: 'assets/workbook-dark.jpg',
    files: ['Cahier-Strategie-2026.pdf (11.4 Mo)', 'Checklists-Conversion.pdf (3.2 Mo)']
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
    meta: { fr: '150 EFFETS AUDIO + 30 LUTS', en: '150 SFX + 30 COLOR LUTS', ar: '150 مؤثر صوتي + 30 فلتر' },
    title: { fr: 'Pack Studio : Sons & Couleurs', en: 'Creator Audio & Color Pack', ar: 'حزمة الاستوديو: صوت وألوان' },
    desc: { fr: 'Effets sonores 24-bit (.wav) et préréglages couleurs (.cube).', en: '24-bit sound effects (.wav) and color grading presets (.cube).', ar: 'مؤثرات صوتية عالية النقاء وفلاتر ألوان احترافية.' },
    priceEur: 24,
    oldEur: 39,
    image: 'assets/audio-dark.jpg',
    files: ['SFX-Studio-24bit.zip (620 Mo)', 'Color-Presets.cube.zip (45 Mo)', 'Licence.pdf']
  },
  {
    id: 'prod-bundle',
    category: 'pdf',
    badge: { fr: 'INTÉGRALE -46 %', en: 'ALL-IN-ONE -46%', ar: 'الشاملة -46%' },
    meta: { fr: 'COFFRET • PDF + TEMPLATES + UI', en: 'BOX SET • PDF + TEMPLATES + UI', ar: 'الباقة • PDF + قوالب + واجهات' },
    title: { fr: 'L\'Architecture Digitale', en: 'Digital Work Architecture', ar: 'الهندسة الرقمية الكاملة' },
    desc: { fr: 'L\'ensemble des guides PDF, cahiers stratégiques, templates Notion et le UI Kit.', en: 'All PDF handbooks, strategy workbooks, Notion templates, and UI Kit combined.', ar: 'جميع كتب الـ PDF ودفاتر العمل والقوالب وحزمة الواجهات.' },
    priceEur: 69,
    oldEur: 129,
    image: 'assets/hero-nexis.jpg',
    files: ['01-Manuels-PDF.zip', '02-Cahier-Strategie.pdf', '03-Templates-Notion.zip', '04-UI-Kit-Figma.zip']
  }
];

const I18N = {
  fr: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06 / 07 / 08',
    top_notice: 'Livraison instantanée par e-mail • Code privilège <strong>NEXIS20</strong> (-20 %)',
    nav_editions: 'ÉDITIONS',
    nav_explorer: 'APERÇU EN DIRECT',
    nav_reviews: 'AVIS',
    nav_faq: 'FAQ',
    search_ph: 'Rechercher un livre PDF, cahier, template, kit UI...',
    hero_kicker: 'MAISON D\'ÉDITION NUMÉRIQUE',
    hero_title: 'Le Savoir<br/>En Parfait<br/><em>Équilibre.</em>',
    hero_desc: 'Livres numériques PDF, cahiers stratégiques, systèmes Notion et kits UI conçus avec rigueur. Paiement sécurisé par PayPal et accès immédiat à vos fichiers.',
    hero_cta: 'EXPLORER LA COLLECTION',
    hero_cta_2: 'Tester un aperçu interactif',
    hero_proof: '<strong>4,9 / 5</strong> — Plus de 3 400 lecteurs &amp; studios équipés',
    chip_2: 'PayPal & Carte • Réception < 3s',
    btn_acquire: 'Acquérir',
    rail_discover: 'Découvrir',
    s1_t: 'Aperçu avant achat',
    s1_d: 'Consultez le sommaire, les fichiers inclus et testez un extrait réel.',
    s2_t: 'Règlement PayPal sécurisé',
    s2_d: 'Payez en EUR ou USD via PayPal ou carte Visa/Mastercard sans compte.',
    s3_t: 'Livraison & Licence PDF',
    s3_d: 'Lien chiffré immédiat à l\'écran et par e-mail avec protection nominative.',
    exp_eyebrow: 'INSPECTEUR INTERACTIF',
    exp_title: 'Explorez la qualité de chaque format avant d\'acheter',
    exp_desc: 'Basculez entre nos trois familles de produits numériques pour tester la mise en page PDF, les systèmes Notion et les kits d\'interface.',
    exp_t1: '01. Livre & Extrait PDF',
    exp_t2: '02. Système Notion & Finance',
    exp_t3: '03. UI Kit & Composants',
    ui_light_btn: 'Mode Clair',
    ui_dark_btn: 'Mode Sombre',
    ui_desc: 'Composants Figma auto-layout &amp; pages HTML/CSS prêtes à intégrer.',
    ui_tokens: 'Design Tokens',
    ui_pages: '8 Landing Pages',
    cat_eyebrow: 'COLLECTION COMPLÈTE',
    cat_title: 'Livres PDF, Cahiers & Ressources',
    f_all: 'Tout',
    f_pdf: 'Livres PDF',
    f_workbooks: 'Cahiers Pro',
    f_templates: 'Templates',
    f_code: 'UI & Code',
    f_audio: 'Audio & LUTs',
    rev_eyebrow: 'RETOURS VÉRIFIÉS',
    rev_title: 'Ils utilisent nos éditions au quotidien',
    r1_txt: '« La structure du manuel PDF et les checklists m\'ont évité des semaines d\'erreurs. Reçu dans la seconde après paiement PayPal. »',
    r1_role: 'Consultant indépendant',
    r2_txt: '« Les tableaux Notion et le recueil de CGV sont d\'une clarté remarquable. On sent le travail éditorial derrière chaque page. »',
    r2_role: 'Fondatrice de studio',
    r3_txt: '« Le coffret complet rassemble tout ce dont un créateur numérique a besoin. Design impeccable et téléchargement immédiat. »',
    r3_role: 'Directeur produit',
    faq_title: 'Questions fréquentes',
    faq_note: 'Réponses rapides sur les formats PDF, la livraison automatique et le paiement PayPal.',
    fq1: 'Comment recevoir mes fichiers après le paiement ?',
    fa1: 'Le lien de téléchargement sécurisé apparaît immédiatement à l\'écran dès confirmation PayPal et un double vous est envoyé par e-mail.',
    fq2: 'Puis-je payer par carte Visa/Mastercard sans compte PayPal ?',
    fa2: 'Oui, PayPal autorise le paiement direct par carte bancaire en mode invité sans inscription préalable.',
    fq3: 'Comment les fichiers PDF sont-ils protégés ?',
    fa3: 'Chaque lien expire après 48h (3 téléchargements max) et porte un marquage nominatif au nom et à l\'e-mail de l\'acheteur.',
    legal_link: 'CGV & Confidentialité',
    legal_body: 'Les livres PDF, templates et ressources numériques sont livrés par lien sécurisé immédiatement après validation PayPal.',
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
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06 / 07 / 08',
    top_notice: 'Instant email delivery • Privilege code <strong>NEXIS20</strong> (-20%)',
    nav_editions: 'EDITIONS',
    nav_explorer: 'LIVE PREVIEW',
    nav_reviews: 'REVIEWS',
    nav_faq: 'FAQ',
    search_ph: 'Search PDF book, workbook, template, UI kit...',
    hero_kicker: 'DIGITAL PUBLISHING HOUSE',
    hero_title: 'Knowledge<br/>In Perfect<br/><em>Balance.</em>',
    hero_desc: 'PDF books, strategy workbooks, Notion systems, and UI kits crafted with precision. Verified PayPal checkout and instant file access.',
    hero_cta: 'EXPLORE COLLECTION',
    hero_cta_2: 'Try interactive preview',
    hero_proof: '<strong>4.9 / 5</strong> — Over 3,400 readers &amp; studios equipped',
    chip_2: 'PayPal & Card • Delivery < 3s',
    btn_acquire: 'Acquire',
    rail_discover: 'Discover',
    s1_t: 'Preview before buying',
    s1_d: 'Inspect the table of contents, included files, and test a live excerpt.',
    s2_t: 'Verified PayPal checkout',
    s2_d: 'Pay in EUR or USD via PayPal or Visa/Mastercard with no account required.',
    s3_t: 'Instant PDF delivery',
    s3_d: 'Encrypted download link right on screen and by email with personal licensing.',
    exp_eyebrow: 'INTERACTIVE INSPECTOR',
    exp_title: 'Inspect every format before you buy',
    exp_desc: 'Switch between our three digital product formats to preview PDF typography, Notion dashboards, and UI kit components.',
    exp_t1: '01. PDF Book & Excerpt',
    exp_t2: '02. Notion & Finance System',
    exp_t3: '03. UI Kit & Components',
    ui_light_btn: 'Light Mode',
    ui_dark_btn: 'Dark Mode',
    ui_desc: 'Auto-layout Figma components &amp; production-ready HTML/CSS pages.',
    ui_tokens: 'Design Tokens',
    ui_pages: '8 Landing Pages',
    cat_eyebrow: 'FULL COLLECTION',
    cat_title: 'PDF Books, Workbooks & Kits',
    f_all: 'All',
    f_pdf: 'PDF Books',
    f_workbooks: 'Workbooks',
    f_templates: 'Templates',
    f_code: 'UI & Code',
    f_audio: 'Audio & LUTs',
    rev_eyebrow: 'VERIFIED FEEDBACK',
    rev_title: 'Trusted by founders & creators',
    r1_txt: '"The PDF manual structure and checklists saved me weeks of trial and error. Delivered seconds after PayPal payment."',
    r1_role: 'Independent Consultant',
    r2_txt: '"The Notion boards and Terms kit are remarkably clear. You can feel genuine editorial craft on every page."',
    r2_role: 'Studio Founder',
    r3_txt: '"The complete bundle brings together everything a digital creator needs. Crisp design and instant download."',
    r3_role: 'Product Director',
    faq_title: 'Frequently asked questions',
    faq_note: 'Quick answers on PDF formats, automated delivery, and PayPal checkout.',
    fq1: 'How do I receive my files after payment?',
    fa1: 'Your encrypted download link appears immediately on screen after PayPal confirmation and a backup copy is emailed to you.',
    fq2: 'Can I pay by Visa/Mastercard without a PayPal account?',
    fa2: 'Yes, PayPal supports guest credit/debit card checkout with no signup required.',
    fq3: 'How are PDF files protected?',
    fa3: 'Each link expires after 48h (3 downloads max) and carries a personal watermark with the buyer\'s name and email.',
    legal_link: 'Terms & Privacy',
    legal_body: 'PDF books, templates, and digital assets are delivered via encrypted link immediately after PayPal confirmation.',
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
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06 / 07 / 08',
    top_notice: 'تسليم فوري عبر الإيميل • كود الخصم <strong>NEXIS20</strong> (-20%)',
    nav_editions: 'الإصدارات',
    nav_explorer: 'معاينة حية',
    nav_reviews: 'الآراء',
    nav_faq: 'الأسئلة',
    search_ph: 'ابحث عن كتاب PDF، دفتر عمل، قالب، واجهة UI...',
    hero_kicker: 'دار نشر رقمية مستقلة',
    hero_title: 'المعرفة<br/>في أبهى<br/><em>توازن.</em>',
    hero_desc: 'كتب PDF رقمية، دفاتر استراتيجية، أنظمة Notion، وحزم واجهات مصممة بإتقان. دفع آمن عبر PayPal ووصول فوري لملفاتك.',
    hero_cta: 'استكشاف المجموعة',
    hero_cta_2: 'جرّب المعاينة التفاعلية',
    hero_proof: '<strong>4.9 / 5</strong> — أكثر من 3,400 قارئ واستوديو',
    chip_2: 'PayPal والبطاقة • تسليم في أقل من 3 ثوانٍ',
    btn_acquire: 'اقتناء',
    rail_discover: 'اكتشف',
    s1_t: 'معاينة قبل الشراء',
    s1_d: 'عاين الفهرس والملفات المشمولة وجرّب مقتطفاً حياً.',
    s2_t: 'دفع آمن عبر PayPal',
    s2_d: 'ادفع بالأورو أو الدولار عبر PayPal أو بطاقة Visa/Mastercard دون حساب.',
    s3_t: 'تسليم وحماية PDF',
    s3_d: 'رابط مشفر يظهر فوراً على الشاشة وعبر الإيميل بترخيص شخصي.',
    exp_eyebrow: 'مستكشف تفاعلي',
    exp_title: 'اختبر جودة كل صيغة رقمية قبل الشراء',
    exp_desc: 'تنقّل بين فئات منتجاتنا الثلاث لمعاينة إخراج الـ PDF، أنظمة Notion التفاعلية، وحزم الواجهات.',
    exp_t1: '01. كتاب ومقتطف PDF',
    exp_t2: '02. نظام Notion والمالية',
    exp_t3: '03. حزمة UI والمكونات',
    ui_light_btn: 'الوضع الفاتح',
    ui_dark_btn: 'الوضع الداكن',
    ui_desc: 'مكونات Figma متجاوبة وصفحات HTML/CSS جاهزة للدمج الفوري.',
    ui_tokens: 'رموز التصميم',
    ui_pages: '8 صفحات هبوط',
    cat_eyebrow: 'المجموعة الكاملة',
    cat_title: 'كتب PDF، دفاتر عمل وحزم رقمية',
    f_all: 'الكل',
    f_pdf: 'كتب PDF',
    f_workbooks: 'دفاتر عمل',
    f_templates: 'قوالب',
    f_code: 'برمجة وUI',
    f_audio: 'صوتيات وفلاتر',
    rev_eyebrow: 'آراء حقيقية',
    rev_title: 'تقييمات مستخدمي إصداراتنا',
    r1_txt: '« هيكلة الدليل وقوائم التنفيذ وفّرت عليّ أسابيع من التجربة. وصلني الملف في الثانية نفسها بعد الدفع عبر PayPal. »',
    r1_role: 'مستشار مستقل',
    r2_txt: '« لوحات Notion وحزمة الشروط القانونية في قمة الوضوح والاحترافية. »',
    r2_role: 'مؤسسة استوديو',
    r3_txt: '« المجموعة الشاملة تجمع كل ما يحتاجه صانع المنتجات الرقمية في مكان واحد بتحميل فوري. »',
    r3_role: 'مدير منتجات',
    faq_title: 'الأسئلة الشائعة',
    faq_note: 'إجابات سريعة حول صيغ الـ PDF، التسليم الآلي، والدفع عبر PayPal.',
    fq1: 'كيف أستلم ملفاتي بعد إتمام الدفع؟',
    fa1: 'يظهر رابط التحميل المحمي فوراً على الشاشة بعد تأكيد PayPal وتصلك نسخة منه عبر البريد الإلكتروني.',
    fq2: 'هل يمكنني الدفع ببطاقة Visa/Mastercard دون حساب PayPal؟',
    fa2: 'نعم، تتيح بوابة PayPal الدفع المباشر بالبطاقة كضيف دون اشتراط التسجيل.',
    fq3: 'كيف تتم حماية ملفات الـ PDF؟',
    fa3: 'ينتهي الرابط تلقائياً بعد 48 ساعة (بحد أقصى 3 تحميلات) ويحمل علامة ترخيص باسم وإيميل المشتري.',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلم كتب الـ PDF والقوالب والموارد الرقمية برابط محمي فور تأكيد الدفع عبر PayPal.',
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

const state = {
  lang: 'fr',
  currency: 'EUR',
  filter: 'all',
  search: '',
  cart: [],
  promo: false,
  exhibitIdx: 0,
  explorerMode: 'pdf',
  pdfPage: 0,
  wmName: 'Karim Mansouri — client@exemple.com',
  tasksDone: [true, false, false],
  uiDark: true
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

/* Subtle Golden Dust Canvas */
function initVelvetCanvas() {
  const canvas = document.getElementById('velvetCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  const motes = Array.from({ length: 24 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.7 + Math.random() * 1.4,
    vy: 0.00004 + Math.random() * 0.00007, alpha: 0.1 + Math.random() * 0.22, depth: 0.2 + Math.random() * 0.8
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => { tx = e.clientX / Math.max(1, w); ty = e.clientY / Math.max(1, h); });
  resize();

  function draw() {
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createRadialGradient(mx * w, my * h, 10, mx * w, my * h, 360);
    grad.addColorStop(0, 'rgba(212, 170, 99, 0.065)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);

    for (const m of motes) {
      if (!reduced) { m.y -= m.vy; if (m.y < -0.05) m.y = 1.05; }
      const px = m.x * w + (mx - 0.5) * -30 * m.depth;
      const py = m.y * h + (my - 0.5) * -30 * m.depth;
      ctx.beginPath(); ctx.arc(px, py, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 170, 99, ${m.alpha})`; ctx.fill();
    }
    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
}

/* Hero Studio Photography Parallax & Rail Switcher */
function initHeroStage() {
  const stage = document.getElementById('studioStage');
  const c1 = document.getElementById('parallaxChip1');
  const c2 = document.getElementById('parallaxChip2');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  stage.addEventListener('mousemove', (e) => {
    if (reduced) return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    c1.style.transform = `translate(${(-nx * 16).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px)`;
    c2.style.transform = `translate(${(nx * 14).toFixed(1)}px, ${(ny * 10).toFixed(1)}px)`;
  });
  stage.addEventListener('mouseleave', () => {
    c1.style.transform = '';
    c2.style.transform = '';
  });

  document.querySelectorAll('.rail-num').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.exhibitIdx = Number(btn.dataset.exhibit);
      document.querySelectorAll('.rail-num').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('railDot').style.top = `${10 + state.exhibitIdx * 38}%`;

      const img = document.getElementById('heroPhoto');
      img.classList.add('fading');
      setTimeout(() => {
        updateHeroExhibit();
        img.classList.remove('fading');
      }, 180);
    });
  });
}

function updateHeroExhibit() {
  const ex = HERO_EXHIBITS[state.exhibitIdx];
  document.getElementById('heroPhoto').src = ex.img;
  document.getElementById('heroTopChipText').textContent = ex.chip[state.lang];
  document.getElementById('heroExhibitTag').textContent = ex.tag[state.lang];
  document.getElementById('heroExhibitTitle').textContent = ex.title[state.lang];
  document.getElementById('heroExhibitPrice').textContent = fmt(ex.priceEur);
}

/* Interactive Digital Product Explorer */
function renderExplorer() {
  const box = document.getElementById('explorerStage');
  if (state.explorerMode === 'pdf') {
    const pages = {
      fr: [
        { h: 'PAGE 01 / 140 — COUVERTURE', t: 'Manuel Business Digital', b: '<p>Méthode complète pour structurer, tarifer et automatiser la vente de vos guides PDF avec PayPal Business.</p>' },
        { h: 'PAGE 06 / 140 — SOMMAIRE', t: 'Table des matières', b: '<ul><li>• 01. Positionner un guide PDF haute valeur</li><li>• 02. Mise en page &amp; typographie lisible</li><li>• 03. Tunnel PayPal &amp; protection des liens</li></ul>' },
        { h: 'PAGE 42 / 140 — EXTRAIT', t: 'Livraison sans friction', b: '<p>Offrir un accès immédiat dès confirmation PayPal réduit de 80 % le support client tout en renforçant la confiance.</p>' }
      ],
      en: [
        { h: 'PAGE 01 / 140 — COVER', t: 'Digital Business Handbook', b: '<p>Complete blueprint to structure, price, and automate PDF product sales with PayPal Business.</p>' },
        { h: 'PAGE 06 / 140 — CONTENTS', t: 'Structured Outline', b: '<ul><li>• 01. Positioning a high-value PDF guide</li><li>• 02. Clean editorial layout &amp; typography</li><li>• 03. PayPal checkout &amp; protected links</li></ul>' },
        { h: 'PAGE 42 / 140 — EXCERPT', t: 'Frictionless Delivery', b: '<p>Delivering the encrypted download link instantly upon PayPal confirmation boosts trust and cuts support requests.</p>' }
      ],
      ar: [
        { h: 'صفحة 01 / 140 — الغلاف', t: 'دليل التجارة الرقمية', b: '<p>منهجية متكاملة لهيكلة وتسعير وأتمتة بيع الكتب الرقمية عبر PayPal Business.</p>' },
        { h: 'صفحة 06 / 140 — الفهرس', t: 'محتويات الكتاب', b: '<ul><li>• 01. بناء منتج PDF عالي القيمة</li><li>• 02. تنسيق الصفحات والخطوط باحترافية</li><li>• 03. ربط PayPal وحماية روابط التحميل</li></ul>' },
        { h: 'صفحة 42 / 140 — مقتطف', t: 'التسليم الفوري للعملاء', b: '<p>توفير رابط التحميل المشفر لحظة تأكيد الدفع يرفع ثقة المشتري ويضاعف المبيعات.</p>' }
      ]
    };
    const p = pages[state.lang][state.pdfPage] || pages.fr[0];
    box.innerHTML = `
      <div class="paper-preview">
        <div class="paper-head"><span>NEXIS.PDF</span><span>${p.h}</span></div>
        <div class="paper-body"><h4>${p.t}</h4>${p.b}</div>
        <div class="paper-wm">LICENCE : ${escapeHtml(state.wmName || 'client@exemple.com')}</div>
      </div>
      <div class="exp-subbar">
        <div class="mini-pill-row">
          <button type="button" class="mini-pill ${state.pdfPage === 0 ? 'active' : ''}" data-pg="0">01</button>
          <button type="button" class="mini-pill ${state.pdfPage === 1 ? 'active' : ''}" data-pg="1">02</button>
          <button type="button" class="mini-pill ${state.pdfPage === 2 ? 'active' : ''}" data-pg="2">03</button>
        </div>
        <input type="text" id="wmInput" value="${escapeHtml(state.wmName)}" maxlength="42" placeholder="Votre nom / email..." />
      </div>`;
    box.querySelectorAll('[data-pg]').forEach((b) => {
      b.onclick = () => { state.pdfPage = Number(b.dataset.pg); renderExplorer(); };
    });
    box.querySelector('#wmInput').addEventListener('input', (e) => {
      state.wmName = e.target.value;
      box.querySelector('.paper-wm').textContent = `LICENCE : ${state.wmName || 'client@exemple.com'}`;
    });
    return;
  }

  if (state.explorerMode === 'notion') {
    const labels = state.lang === 'ar'
      ? ['ربط بوابة PayPal Business', 'رفع ملفات الـ PDF المحمية', 'تفعيل كود الخصم NEXIS20']
      : state.lang === 'en'
        ? ['Connect PayPal Business gateway', 'Upload protected PDF editions', 'Enable NEXIS20 promo code']
        : ['Connecter PayPal Business', 'Importer les éditions PDF', 'Activer le code NEXIS20'];
    const doneCount = state.tasksDone.filter(Boolean).length;
    box.innerHTML = `
      <div class="notion-board">
        <div class="notion-kpis">
          <div class="nkpi"><span>MODÈLES</span><strong>80+</strong></div>
          <div class="nkpi"><span>PROGRESSION</span><strong>${Math.round((doneCount / 3) * 100)} %</strong></div>
          <div class="nkpi"><span>EXPORT</span><strong>PDF / XLSX</strong></div>
        </div>
        <div class="notion-tasks">
          ${labels.map((lbl, idx) => `
            <div class="ntask ${state.tasksDone[idx] ? 'done' : ''}" data-task="${idx}">
              <input type="checkbox" ${state.tasksDone[idx] ? 'checked' : ''} aria-label="${lbl}" />
              <span>${lbl}</span>
            </div>`).join('')}
        </div>
      </div>`;
    box.querySelectorAll('[data-task]').forEach((row) => {
      row.onclick = () => {
        const idx = Number(row.dataset.task);
        state.tasksDone[idx] = !state.tasksDone[idx];
        renderExplorer();
      };
    });
    return;
  }

  // UI Kit mode
  const t = I18N[state.lang];
  box.innerHTML = `
    <div class="ui-preview-box ${state.uiDark ? 'dark-mode' : 'light-mode'}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <strong style="font-family:var(--font-serif);font-size:1.25rem;">NEXIS UI KIT • 120+</strong>
        <button type="button" class="mini-pill active" id="toggleUiTheme">${state.uiDark ? t.ui_light_btn : t.ui_dark_btn}</button>
      </div>
      <p style="font-size:0.86rem;opacity:0.78;margin-bottom:16px;">${t.ui_desc}</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div style="padding:12px;border-radius:8px;border:1px solid rgba(212,170,99,0.4);">
          <span style="font-size:0.7rem;color:var(--gold);font-weight:700;">FIGMA</span>
          <div style="font-weight:700;margin-top:4px;">${t.ui_tokens}</div>
        </div>
        <div style="padding:12px;border-radius:8px;border:1px solid rgba(212,170,99,0.4);">
          <span style="font-size:0.7rem;color:var(--gold);font-weight:700;">CODE</span>
          <div style="font-weight:700;margin-top:4px;">${t.ui_pages}</div>
        </div>
      </div>
    </div>`;
  box.querySelector('#toggleUiTheme').onclick = () => { state.uiDark = !state.uiDark; renderExplorer(); };
}

/* Catalog Cards & Tilt */
function bindTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = (0.5 - y / r.height) * 9;
      const ry = (x / r.width - 0.5) * 9;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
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
      <div class="card-sheen"></div>
      <div class="lux-stage">
        <span class="lux-badge">${p.badge[state.lang]}</span>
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

/* Cart, Modals & PDF Receipt */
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
        <button type="button" class="btn-gold" id="prevBuy">${t('btn_acquire')}</button>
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
          <p style="color:var(--muted);font-size:0.86rem;" dir="ltr">#${ref} • ${escapeHtml(email)}</p>
        </div>
        <ul style="list-style:none;background:var(--bg);padding:12px;border-radius:8px;font-size:0.82rem;font-family:monospace;color:var(--muted);margin-bottom:14px;" dir="ltr">${filesHtml}</ul>
        <button type="button" class="btn-gold" style="width:100%;padding:12px;" id="dlPdf">${t('download')}</button>`;
      document.getElementById('dlPdf').onclick = () => downloadPdf(ref, email, items[0].title.fr);
      state.cart = [];
      updateCart();
    }, 1100);
  };
  openModal('checkoutModal');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function downloadPdf(ref, email, title) {
  const clean = (s) => s.replace(/[^\x20-\x7E]/g, '-').replace(/[()\\]/g, '');
  const ops = [
    `BT /F1 15 Tf 50 750 Td (NEXIS EDITIONS - ${clean(ref)}) Tj ET`,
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

function initScrollEffects() {
  const bar = document.getElementById('scrollLine');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? ((window.scrollY / max) * 100).toFixed(1) : 0}%`;
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add('in-view'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal-up').forEach((el) => io.observe(el));
}

function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n]').forEach((el) => { if (I18N[lang][el.dataset.i18n]) el.innerHTML = I18N[lang][el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { if (I18N[lang][el.dataset.i18nPlaceholder]) el.placeholder = I18N[lang][el.dataset.i18nPlaceholder]; });
  updateHeroExhibit();
  renderExplorer();
  renderProducts();
  updateCart();
}

document.addEventListener('DOMContentLoaded', () => {
  initVelvetCanvas();
  initHeroStage();
  initScrollEffects();
  updateHeroExhibit();
  renderExplorer();
  renderProducts();
  updateCart();
  bindTilt();

  document.getElementById('explorerTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.exp-tab');
    if (!btn) return;
    document.querySelectorAll('.exp-tab').forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    state.explorerMode = btn.dataset.mode;
    renderExplorer();
  });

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
  document.querySelectorAll('.faq-q').forEach((q) => q.addEventListener('click', () => q.closest('.faq-item').classList.toggle('open')));
});
