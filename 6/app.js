/* ============================================================
   NEXIS — Version 06 (Elevated Velvet Black & Orbiting Assembly)
   Books PDF, Strategy Workbooks, Notion Systems & UI Kits
   ============================================================ */

const HERO_EXHIBITS = [
  {
    id: 'prod-bundle',
    img: 'assets/hero-nexis.jpg',
    pill: { fr: 'PDF HD + LICENCE', en: 'HD PDF + LICENSE', ar: 'PDF عالي الدقة' },
    tag: { fr: 'ÉDITION 01 • PDF + WORKBOOK + KITS', en: 'EDITION 01 • PDF + WORKBOOK + KITS', ar: 'إصدار 01 • PDF + دفاتر + قوالب' },
    title: { fr: 'L\'Architecture Digitale', en: 'Digital Work Architecture', ar: 'الهندسة الرقمية الكاملة' },
    priceEur: 69
  },
  {
    id: 'prod-pdf',
    img: 'assets/pdf-dark.jpg',
    pill: { fr: 'E-BOOK 140 P.', en: 'E-BOOK 140 P.', ar: 'كتاب 140 صفحة' },
    tag: { fr: 'ÉDITION 02 • LIVRE PDF 140 P.', en: 'EDITION 02 • PDF BOOK 140 P.', ar: 'إصدار 02 • كتاب PDF' },
    title: { fr: 'Manuel Business Digital', en: 'Digital Business Handbook', ar: 'دليل التجارة الرقمية' },
    priceEur: 29
  },
  {
    id: 'prod-workbook',
    img: 'assets/workbook-dark.jpg',
    pill: { fr: 'CAHIER 96 P.', en: 'WORKBOOK 96 P.', ar: 'دفتر 96 صفحة' },
    tag: { fr: 'ÉDITION 03 • CAHIER STRATÉGIQUE', en: 'EDITION 03 • STRATEGY WORKBOOK', ar: 'إصدار 03 • دفتر الاستراتيجية' },
    title: { fr: 'Cahier Stratégie & Croissance', en: 'Strategy & Growth Workbook', ar: 'دفتر الاستراتيجية والنمو' },
    priceEur: 49
  }
];

const PRODUCTS = [
  {
    id: 'prod-pdf',
    category: 'pdf',
    badge: { fr: 'LIVRE PDF • 140 p.', en: 'PDF BOOK • 140 p.', ar: 'كتاب PDF • 140 ص' },
    meta: { fr: 'E-BOOK PDF • LIVRAISON DIRECTE', en: 'PDF E-BOOK • DIRECT DELIVERY', ar: 'كتاب PDF • تسليم فوري' },
    title: { fr: 'Manuel Business Digital', en: 'Digital Business Handbook', ar: 'دليل التجارة الرقمية' },
    desc: { fr: 'Guide méthodologique complet pour lancer, structurer et vendre vos livres PDF.', en: 'Complete handbook to launch, structure, and sell PDF books worldwide.', ar: 'دليل منهجي متكامل لإطلاق وأتمتة بيع الكتب والملفات الرقمية.' },
    priceEur: 29,
    oldEur: 45,
    image: 'assets/pdf-dark.jpg',
    files: ['Manuel-Business-2026.pdf (14.2 Mo)', 'Checklist-PayPal.pdf (1.8 Mo)'],
    excerpt: {
      fr: 'Chapitre 02 — Construire une boutique crédible en moins de 72 heures : tarification psychologique, pages de prévisualisation PDF et livraison PayPal automatique.',
      en: 'Chapter 02 — Building a high-trust digital publishing storefront in 72 hours: pricing architecture, live PDF specimens, and automated PayPal fulfillment.',
      ar: 'الفصل 02 — بناء متجر منتجات رقمية احترافي خلال 72 ساعة: هيكلة التسعير، معاينة صفحات الـ PDF، وأتمتة التسليم الفوري عبر PayPal.'
    }
  },
  {
    id: 'prod-workbook',
    category: 'workbooks',
    badge: { fr: 'CAHIER • 96 p.', en: 'WORKBOOK • 96 p.', ar: 'دفتر عمل • 96 ص' },
    meta: { fr: 'WORKBOOK PDF + FICHES ACTION', en: 'PDF WORKBOOK + SHEETS', ar: 'دفتر PDF + بطاقات تطبيق' },
    title: { fr: 'Cahier Stratégie & Croissance', en: 'Strategy & Growth Workbook', ar: 'دفتر الاستراتيجية والنمو' },
    desc: { fr: '96 pages d\'exercices guidés, grilles tarifaires et plans de lancement imprimables.', en: '96 pages of guided frameworks, pricing matrices, and launch roadmaps.', ar: '96 صفحة من التمارين التطبيقية وجداول التسعير وخطط الإطلاق القابلة للطباعة.' },
    priceEur: 49,
    oldEur: 75,
    image: 'assets/workbook-dark.jpg',
    files: ['Cahier-Strategie-2026.pdf (24.6 Mo)', 'Fiches-Calcul-Prix.xlsx (2.1 Mo)', 'Plan-Lancement.pdf (3.2 Mo)'],
    excerpt: {
      fr: 'Atelier 04 — Matrice d\'offre digitale : passer d\'un simple fichier à une collection structurée (Édition Standard, Cahier Pratique, Coffret Intégral).',
      en: 'Workshop 04 — Product Ladder Matrix: elevating a single ebook into a cohesive three-tier digital collection with clear anchoring.',
      ar: 'ورشة 04 — مصفوفة العرض الرقمي: التحول من ملف واحد إلى سلسلة متكاملة ترفع متوسط سلة الشراء.'
    }
  },
  {
    id: 'prod-templates',
    category: 'templates',
    badge: { fr: '80 MODÈLES', en: '80 TEMPLATES', ar: '80 قالباً' },
    meta: { fr: 'NOTION + CANVA + EXCEL', en: 'NOTION + CANVA + EXCEL', ar: 'Notion + Canva + Excel' },
    title: { fr: 'Systèmes Gestion & Finances', en: 'Ops & Finance Systems', ar: 'أنظمة الإدارة والمالية' },
    desc: { fr: '80 tableaux Notion, visuels éditoriaux et calculateurs de marge prêts à dupliquer.', en: '80 Notion workspaces, editorial visuals, and finance calculators ready to duplicate.', ar: '80 مساحة عمل Notion وتصاميم قابلة للتعديل وجداول مالية جاهزة.' },
    priceEur: 34,
    oldEur: 49,
    image: 'assets/templates-dark.jpg',
    files: ['Liens-Notion.pdf (1.4 Mo)', 'Canva-Templates.txt (0.4 Mo)', 'Tresorerie-2026.xlsx (4.8 Mo)'],
    excerpt: {
      fr: 'Inclus : Tableau de trésorerie multi-devises (EUR/USD), suivi des licences clients, et bibliothèque de 45 couvertures éditoriales personnalisables.',
      en: 'Included: Multi-currency treasury ledger (EUR/USD), buyer license tracker, and 45 customizable editorial cover layouts.',
      ar: 'يشمل: جدول محاسبة متعدد العملات (EUR/USD)، متابعة تراخيص الزبائن، ومكتبة من 45 غلافاً احترافياً.'
    }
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
    files: ['Nexis-UI-Kit.fig (42 Mo)', 'HTML-Templates.zip (18 Mo)', 'Doc-Integration.pdf (2.9 Mo)'],
    excerpt: {
      fr: 'Architecture Design System : variables Dark/Light natives, grilles responsives 12 colonnes, cartes produits 3D et intégration PayPal épurée.',
      en: 'Design System Architecture: native Dark/Light tokens, 12-column responsive grids, interactive product cards, and PayPal UI flows.',
      ar: 'هندسة نظام التصميم: متغيرات داكنة وفاتحة أصلية، شبكات متجاوبة، وواجهات سلة ودفع PayPal جاهزة.'
    }
  },
  {
    id: 'prod-audio',
    category: 'audio',
    badge: { fr: 'WAV + PRESETS', en: 'WAV + PRESETS', ar: 'صوتيات + فلاتر' },
    meta: { fr: '150 EFFETS AUDIO + 30 LUTS', en: '150 SFX + 30 PRESETS', ar: '150 مؤثر صوتي + 30 فلتر' },
    title: { fr: 'Pack Studio : Sons & Couleurs', en: 'Creator Audio & Color Pack', ar: 'حزمة الاستوديو: صوت وألوان' },
    desc: { fr: 'Effets sonores 24-bit (.wav) et préréglages colorimétriques (.cube / Lightroom).', en: '24-bit sound effects (.wav) and color grading presets (.cube / Lightroom).', ar: 'مؤثرات صوتية عالية النقاء 24-bit وإعدادات ألوان احترافية.' },
    priceEur: 24,
    oldEur: 39,
    image: 'assets/audio-dark.jpg',
    files: ['SFX-Studio-24bit.zip (620 Mo)', 'Color-Presets.zip (45 Mo)', 'Licence-Commerciale.pdf (1.1 Mo)'],
    excerpt: {
      fr: '150 textures sonores minimalistes pour présentations et podcasts + 30 profils colorimétriques Lightroom & LUT (.cube) libres de droits.',
      en: '150 minimalist sound textures for presentations and podcasts + 30 royalty-free Lightroom & color grading presets.',
      ar: '150 مؤثر صوتي نقي للعروض التقديمية والبودكاست + 30 إعداد ألوان احترافي مرخص للاستخدام التجاري.'
    }
  },
  {
    id: 'prod-bundle',
    category: 'pdf',
    badge: { fr: 'INTÉGRALE -46 %', en: 'ALL-IN-ONE -46%', ar: 'الشاملة -46%' },
    meta: { fr: 'COFFRET • PDF + CAHIERS + KITS', en: 'BOX SET • PDF + WORKBOOKS + KITS', ar: 'الباقة • PDF + دفاتر + قوالب' },
    title: { fr: 'L\'Architecture Digitale', en: 'Digital Work Architecture', ar: 'الهندسة الرقمية الكاملة' },
    desc: { fr: 'L\'ensemble des guides PDF, les cahiers pratiques, les templates Notion et le UI Kit.', en: 'All PDF handbooks, workbooks, Notion templates, and UI Kit combined.', ar: 'جميع كتب الـ PDF ودفاتر العمل وقوالب Notion وحزمة الواجهات معاً.' },
    priceEur: 69,
    oldEur: 129,
    image: 'assets/hero-nexis.jpg',
    files: ['01-Manuels-PDF.zip (18.4 Mo)', '02-Cahier-Strategie.pdf (24.6 Mo)', '03-Templates-Notion.zip (9.2 Mo)', '04-UI-Kit-Figma.zip (42.0 Mo)'],
    excerpt: {
      fr: 'Édition Collection complète — Inclut les 5 ressources NEXIS sous licence nominative étendue + mises à jour perpétuelles sans frais supplémentaires.',
      en: 'Complete Collector Edition — Includes all 5 NEXIS digital editions with extended commercial license + lifetime complimentary updates.',
      ar: 'الإصدار الجامع الكامل — يشمل كافة إصدارات NEXIS الخمسة مع رخصة استخدام موسعة وتحديثات مجانية مدى الحياة.'
    }
  }
];

const I18N = {
  fr: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06 / 07 / 08',
    top_notice: 'Livraison numérique instantanée • Code <strong>NEXIS20</strong> (-20 %)',
    nav_notes: 'ÉDITIONS',
    nav_collection: 'COLLECTION',
    nav_philosophy: 'GARANTIES',
    nav_faq: 'FAQ',
    search_ph: 'Rechercher un livre PDF, cahier, template, kit UI...',
    hero_kicker: 'MAISON D\'ÉDITION NUMÉRIQUE',
    hero_title: 'Le Savoir<br/>En Parfait<br/><em>Équilibre.</em>',
    hero_desc: 'Livres numériques PDF, cahiers stratégiques et systèmes opérationnels conçus avec rigueur. Paiement sécurisé par PayPal et accès immédiat à vos fichiers.',
    hero_cta: 'EXPLORER LES ÉDITIONS',
    hero_cta_2: 'Voir un extrait PDF',
    hero_proof: '<strong>4,9 / 5</strong> — Plus de 3 400 lecteurs &amp; studios équipés',
    stage_hint: 'Survolez ou touchez pour assembler',
    btn_acquire: 'Acquérir',
    rail_discover: 'Découvrir',
    s1_t: 'Aperçu & Sommaire Réel',
    s1_d: 'Inspectez les fichiers inclus et feuilletez un extrait PDF avant d\'acheter.',
    s2_t: 'PayPal & Carte Sans Compte',
    s2_d: 'Règlement sécurisé en EUR ou USD par PayPal ou carte Visa/Mastercard.',
    s3_t: 'Livraison chiffrée < 3s',
    s3_d: 'Téléchargement immédiat à l\'écran et par e-mail avec licence nominative.',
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
    r2_txt: '« Les tableaux Notion et le cahier stratégique sont d\'une clarté remarquable. On sent un vrai travail éditorial derrière chaque page. »',
    r2_role: 'Fondatrice de studio',
    r3_txt: '« Le coffret complet rassemble exactement ce qu\'il faut pour lancer et structurer un catalogue digital sérieux. »',
    r3_role: 'Directeur produit',
    phil_eyebrow: 'GARANTIES ÉDITORIALES',
    phil_title: 'L\'exigence de l\'objet imprimé, l\'immédiateté du numérique.',
    phil_desc: 'Chaque ouvrage PDF, cahier de travail et kit créatif est livré instantanément après validation PayPal avec une licence nominative protégée.',
    p1_t: 'Livraison immédiate',
    p1_d: 'Accès direct à vos fichiers (.pdf, .xlsx, .fig, .zip) à l\'écran et par e-mail.',
    p2_t: 'Paiement PayPal sécurisé',
    p2_d: 'Règlement en EUR ou USD via PayPal ou carte Visa/Mastercard sans compte.',
    p3_t: 'Protection & Mises à jour',
    p3_d: 'Liens chiffrés et accès gratuit à toutes les rééditions futures.',
    faq_title: 'Questions fréquentes',
    faq_note: 'Réponses rapides sur les formats PDF, la livraison automatisée et le paiement PayPal.',
    fq1: 'Comment recevoir mes fichiers après le paiement ?',
    fa1: 'Dès la confirmation PayPal, votre lien de téléchargement chiffré apparaît à l\'écran et une copie est envoyée sur votre e-mail.',
    fq2: 'Puis-je payer par carte Visa ou Mastercard sans compte PayPal ?',
    fa2: 'Oui, PayPal accepte le paiement invité par carte bancaire en toute sécurité sans inscription préalable.',
    fq3: 'Comment les fichiers PDF sont-ils protégés ?',
    fa3: 'Chaque lien expire après 48 h (3 téléchargements max) et porte un filigrane nominatif avec le nom et l\'e-mail de l\'acheteur.',
    legal_link: 'CGV & Confidentialité',
    legal_body: 'Les livres PDF, cahiers stratégiques et ressources numériques sont livrés par lien sécurisé immédiatement après validation PayPal.',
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
    tab_files: 'Fichiers inclus',
    tab_excerpt: 'Extrait PDF',
    files_included: 'Fichiers livrés instantanément :',
    wm_note: 'FILIGRANE DYNAMIQUE : LICENCE NOMINATIVE • NOM & EMAIL DE L\'ACHETEUR',
    checkout_h: 'Règlement sécurisé PayPal',
    email_lbl: 'Email de réception des fichiers',
    pay_btn: 'Régler',
    loading: 'Validation PayPal en cours...',
    confirmed: 'Commande confirmée !',
    download: 'Télécharger le reçu & accès (.pdf)'
  },
  en: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06 / 07 / 08',
    top_notice: 'Instant digital delivery • Code <strong>NEXIS20</strong> (-20%)',
    nav_notes: 'EDITIONS',
    nav_collection: 'COLLECTION',
    nav_philosophy: 'GUARANTEES',
    nav_faq: 'FAQ',
    search_ph: 'Search PDF book, workbook, template, UI kit...',
    hero_kicker: 'DIGITAL PUBLISHING HOUSE',
    hero_title: 'Knowledge<br/>In Perfect<br/><em>Balance.</em>',
    hero_desc: 'PDF books, strategy workbooks, and operational systems crafted with precision. Verified PayPal checkout and instant file access.',
    hero_cta: 'EXPLORE THE EDITIONS',
    hero_cta_2: 'Read PDF excerpt',
    hero_proof: '<strong>4.9 / 5</strong> — Over 3,400 readers &amp; studios equipped',
    stage_hint: 'Hover or tap to assemble',
    btn_acquire: 'Acquire',
    rail_discover: 'Discover',
    s1_t: 'Live PDF Specimen',
    s1_d: 'Inspect included files and read a live PDF excerpt before checkout.',
    s2_t: 'PayPal & Guest Card',
    s2_d: 'Pay securely in EUR or USD via PayPal or Visa/Mastercard without signup.',
    s3_t: 'Encrypted delivery < 3s',
    s3_d: 'Instant on-screen and email delivery with personal watermark licensing.',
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
    r2_txt: '"The Notion boards and Strategy Workbook are remarkably clear. Genuine editorial craft on every single page."',
    r2_role: 'Studio Founder',
    r3_txt: '"The complete bundle brings together everything needed to launch and scale a refined digital catalog."',
    r3_role: 'Product Director',
    phil_eyebrow: 'EDITORIAL GUARANTEES',
    phil_title: 'The craft of print, the speed of digital.',
    phil_desc: 'Every PDF publication, workbook, and creative kit is delivered immediately after PayPal confirmation under a protected personal license.',
    p1_t: 'Instant delivery',
    p1_d: 'Direct access to (.pdf, .xlsx, .fig, .zip) right on screen and via email.',
    p2_t: 'Verified PayPal checkout',
    p2_d: 'Pay in EUR or USD via PayPal or Visa/Mastercard with no account required.',
    p3_t: 'Protected & updated',
    p3_d: 'Encrypted download links plus free access to future revisions.',
    faq_title: 'Frequently asked questions',
    faq_note: 'Quick answers on PDF formats, automated delivery, and PayPal checkout.',
    fq1: 'How do I receive my files after payment?',
    fa1: 'Your encrypted download link appears immediately on screen after PayPal confirmation and a backup copy is emailed to you.',
    fq2: 'Can I pay by Visa/Mastercard without a PayPal account?',
    fa2: 'Yes, PayPal supports guest credit/debit card checkout with no signup required.',
    fq3: 'How are PDF files protected?',
    fa3: 'Each link expires after 48h (3 downloads max) and carries a personal watermark with the buyer\'s name and email.',
    legal_link: 'Terms & Privacy',
    legal_body: 'PDF books, strategy workbooks, and digital assets are delivered via encrypted link immediately after PayPal confirmation.',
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
    tab_files: 'Included files',
    tab_excerpt: 'PDF Excerpt',
    files_included: 'Files delivered immediately:',
    wm_note: 'LIVE WATERMARK: LICENSED TO BUYER NAME & EMAIL',
    checkout_h: 'Secure PayPal Checkout',
    email_lbl: 'Email for file delivery',
    pay_btn: 'Pay',
    loading: 'Verifying PayPal transaction...',
    confirmed: 'Order confirmed!',
    download: 'Download receipt & access (.pdf)'
  },
  ar: {
    back_hub: '← 01 / 02 / 03 / 04 / 05 / 06 / 07 / 08',
    top_notice: 'تسليم رقمي فوري • كود الخصم <strong>NEXIS20</strong> (-20%)',
    nav_notes: 'الإصدارات',
    nav_collection: 'المجموعة',
    nav_philosophy: 'الضمانات',
    nav_faq: 'الأسئلة',
    search_ph: 'ابحث عن كتاب PDF، دفتر عمل، قالب، واجهة UI...',
    hero_kicker: 'دار نشر رقمية مستقلة',
    hero_title: 'المعرفة<br/>في أبهى<br/><em>توازن.</em>',
    hero_desc: 'كتب PDF رقمية، دفاتر استراتيجية، وأنظمة عمل مصممة بإتقان. دفع آمن عبر PayPal ووصول فوري لملفاتك.',
    hero_cta: 'استكشاف الإصدارات',
    hero_cta_2: 'معاينة مقتطف PDF',
    hero_proof: '<strong>4.9 / 5</strong> — أكثر من 3,400 قارئ واستوديو',
    stage_hint: 'مرّر المؤشر أو المس لتجميع الإصدار',
    btn_acquire: 'اقتناء',
    rail_discover: 'اكتشف',
    s1_t: 'معاينة وفهرس حقيقي',
    s1_d: 'عاين الملفات المشمولة واقرأ مقتطفاً من كتاب الـ PDF قبل الشراء.',
    s2_t: 'PayPal وبطاقة دون حساب',
    s2_d: 'ادفع بالأورو أو الدولار عبر PayPal أو Visa/Mastercard بكل أمان.',
    s3_t: 'تسليم مشفر في أقل من 3 ثوانٍ',
    s3_d: 'تحميل فوري على الشاشة وعبر الإيميل مع علامة مائية شخصية.',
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
    r1_txt: '« هيكلية كتاب الـ PDF وقوائم التحقق وفّرت عليّ أسابيع من الأخطاء. وصلني الملف في الثانية نفسها بعد الدفع عبر PayPal. »',
    r1_role: 'مستشار مستقل',
    r2_txt: '« جداول Notion ودفتر الاستراتيجية في منتهى الوضوح. يظهر الإتقان التحريري في كل صفحة. »',
    r2_role: 'مؤسسة استوديو',
    r3_txt: '« الباقة الشاملة تجمع بالضبط كل ما تحتاجه لإطلاق وتنظيم كتالوج رقمي احترافي. »',
    r3_role: 'مدير منتج',
    phil_eyebrow: 'الضمانات التحريرية',
    phil_title: 'فخامة المطبوعات، وسرعة المنتجات الرقمية.',
    phil_desc: 'كل كتاب PDF ودفتر عمل وحزمة رقمية يُسلّم فوراً بعد تأكيد PayPal بترخيص شخصي محمي.',
    p1_t: 'تسليم فوري',
    p1_d: 'وصول مباشر إلى ملفاتك (.pdf, .xlsx, .fig, .zip) على الشاشة وعبر الإيميل.',
    p2_t: 'دفع آمن عبر PayPal',
    p2_d: 'الدفع بالأورو أو الدولار عبر PayPal أو بطاقة Visa/Mastercard دون حساب.',
    p3_t: 'حماية وتحديثات',
    p3_d: 'روابط مشفرة ووصول مجاني لكافة الإصدارات والتحديثات القادمة.',
    faq_title: 'الأسئلة الشائعة',
    faq_note: 'إجابات واضحة حول صيغ الـ PDF، التسليم التلقائي والدفع عبر PayPal.',
    fq1: 'كيف أستلم ملفاتي بعد الدفع؟',
    fa1: 'فور تأكيد PayPal يظهر رابط التحميل المشفر مباشرة على الشاشة وتصلك نسخة على بريدك الإلكتروني.',
    fq2: 'هل يمكنني الدفع ببطاقة Visa/Mastercard دون حساب PayPal؟',
    fa2: 'نعم، يدعم PayPal الدفع المباشر بالبطاقة كضيف بأمان تام دون الحاجة لإنشاء حساب.',
    fq3: 'كيف تتم حماية ملفات الـ PDF من التوزيع غير المشروع؟',
    fa3: 'كل رابط ينتهي خلال 48 ساعة (بحد أقصى 3 تحميلات) ويحمل علامة مائية باسم وإيميل المشتري.',
    legal_link: 'الشروط والخصوصية',
    legal_body: 'تُسلّم كتب الـ PDF ودفاتر العمل والموارد الرقمية برابط محمي فور تأكيد الدفع عبر PayPal.',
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
    tab_files: 'الملفات المشمولة',
    tab_excerpt: 'مقتطف PDF',
    files_included: 'الملفات المسلمة فوراً:',
    wm_note: 'علامة مائية ذكية: مرخص باسم وإيميل المشتري',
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

/* Velvet Golden Dust & Constellation Canvas */
function initVelvetCanvas() {
  const canvas = document.getElementById('velvetCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  const motes = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.6,
    vy: 0.000045 + Math.random() * 0.00008,
    alpha: 0.14 + Math.random() * 0.28,
    depth: 0.25 + Math.random() * 0.75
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

    const grad = ctx.createRadialGradient(mx * w, my * h, 10, mx * w, my * h, 420);
    grad.addColorStop(0, 'rgba(212, 170, 99, 0.085)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const pts = motes.map((m) => {
      if (!reduced) {
        m.y -= m.vy;
        if (m.y < -0.05) m.y = 1.05;
      }
      const px = m.x * w + (mx - 0.5) * -38 * m.depth;
      const py = m.y * h + (my - 0.5) * -38 * m.depth;
      return { px, py, r: m.r, alpha: m.alpha };
    });

    // Subtle golden threads between nearby motes
    ctx.lineWidth = 0.6;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].px - pts[j].px;
        const dy = pts[i].py - pts[j].py;
        const d2 = dx * dx + dy * dy;
        if (d2 < 19000) {
          ctx.strokeStyle = `rgba(212, 170, 99, ${(1 - d2 / 19000) * 0.09})`;
          ctx.beginPath();
          ctx.moveTo(pts[i].px, pts[i].py);
          ctx.lineTo(pts[j].px, pts[j].py);
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(pts[i].px, pts[i].py, pts[i].r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 170, 99, ${pts[i].alpha})`;
      ctx.fill();
    }

    if (!reduced) requestAnimationFrame(draw);
  }
  draw();
}

/* Interactive Orbital Stage */
function initOrbitalStage() {
  const stage = document.getElementById('heroOrbitalStage');
  const assembled = document.getElementById('assembledProduct');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  stage.addEventListener('mousemove', (e) => {
    if (reduced) return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    assembled.style.transform = `scale(1) perspective(950px) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg)`;
  });

  stage.addEventListener('mouseleave', () => {
    assembled.style.transform = '';
  });

  // Tap/click on stage toggles assembled focus (especially useful on mobile/touch)
  stage.addEventListener('click', (e) => {
    if (e.target.closest('#heroBuyBtn')) return;
    stage.classList.toggle('is-assembled');
  });

  // Right vertical rail switcher (01 / 02 / 03)
  document.querySelectorAll('.rail-num').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.exhibitIdx = Number(btn.dataset.exhibit);
      document.querySelectorAll('.rail-num').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('railDot').style.top = `${10 + state.exhibitIdx * 38}%`;

      stage.classList.remove('is-assembled');
      setTimeout(() => {
        updateHeroExhibit();
        stage.classList.add('is-assembled');
      }, 240);
    });
  });
}

function updateHeroExhibit() {
  const ex = HERO_EXHIBITS[state.exhibitIdx];
  document.getElementById('heroExhibitImg').src = ex.img;
  document.getElementById('heroExhibitPill').textContent = ex.pill[state.lang];
  document.getElementById('heroExhibitTag').textContent = ex.tag[state.lang];
  document.getElementById('heroExhibitTitle').textContent = ex.title[state.lang];
  document.getElementById('heroExhibitPrice').textContent = fmt(ex.priceEur);
}

/* Catalog Cards Tilt + Specular Mouse Spotlight */
function bindTilt() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      if (reduced) return;
      const rx = (0.5 - (e.clientY - r.top) / r.height) * 9;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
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
      showPreview(btn.dataset.preview, 'files');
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

/* Rich Multi-Tab Modal: Files List + Live PDF Specimen Excerpt */
function showPreview(id, activeTab = 'files') {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  const renderBody = (tab) => {
    const bodyHtml = tab === 'excerpt'
      ? `<div class="pdf-excerpt-box">
           <span class="gold-eyebrow" style="color:#8c6a2b;margin-bottom:4px;">NEXIS EDITION • ${p.badge[state.lang]}</span>
           <h4>${p.title[state.lang]}</h4>
           <p>${p.excerpt[state.lang]}</p>
           <div class="pdf-wm" dir="auto">${t('wm_note')}</div>
         </div>`
      : `<div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:16px;">
           <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">${t('files_included')}</strong>
           <ul style="list-style:none;display:flex;flex-direction:column;gap:7px;font-size:0.84rem;font-family:monospace;color:var(--muted);" dir="ltr">
             ${p.files.map((f) => `<li>✓ ${f}</li>`).join('')}
           </ul>
         </div>`;

    document.getElementById('previewModalContent').innerHTML = `
      <img src="${p.image}" alt="${p.title[state.lang]}" style="width:100%;height:185px;object-fit:cover;border-radius:8px;margin-bottom:14px;border:1px solid var(--border);" />
      <span class="gold-eyebrow" dir="auto">${p.meta[state.lang]}</span>
      <h3 style="font-family:var(--font-serif);font-size:1.55rem;margin-bottom:6px;">${p.title[state.lang]}</h3>
      <p style="color:var(--muted);font-size:0.9rem;margin-bottom:14px;">${p.desc[state.lang]}</p>
      <div class="modal-tabs">
        <button type="button" class="modal-tab ${tab === 'files' ? 'active' : ''}" data-mtab="files">${t('tab_files')}</button>
        <button type="button" class="modal-tab ${tab === 'excerpt' ? 'active' : ''}" data-mtab="excerpt">${t('tab_excerpt')}</button>
      </div>
      ${bodyHtml}
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px;margin-top:14px;border-top:1px solid var(--border);">
        <strong style="font-family:var(--font-serif);font-size:1.45rem;color:var(--gold);">${fmt(p.priceEur)}</strong>
        <button type="button" class="btn-gold-sm" id="prevBuy">${t('btn_acquire')}</button>
      </div>`;

    document.querySelectorAll('[data-mtab]').forEach((b) => {
      b.onclick = () => renderBody(b.dataset.mtab);
    });
    document.getElementById('prevBuy').onclick = () => {
      closeModal('previewModal');
      startCheckout([p]);
    };
  };

  renderBody(activeTab);
  openModal('previewModal');
}

function startCheckout(direct) {
  const items = direct || state.cart;
  if (!items.length) return;
  const sub = items.reduce((s, i) => s + i.priceEur, 0);
  const disc = !direct && state.promo ? Math.round(sub * 0.2) : 0;
  const finalEur = sub - disc;

  document.getElementById('checkoutModalContent').innerHTML = `
    <span class="gold-eyebrow">PAYPAL EXPRESS CHECKOUT</span>
    <h3 style="font-family:var(--font-serif);font-size:1.55rem;margin-bottom:12px;">${t('checkout_h')}</h3>
    <div style="background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:14px;">
      ${items.map((i) => `<div class="sum-row" style="margin-bottom:4px;"><span>${i.title[state.lang]}</span><strong>${fmt(i.priceEur)}</strong></div>`).join('')}
      <div class="sum-row tot" style="margin-top:8px;"><span>${t('total')}</span><strong style="color:var(--gold);">${fmt(finalEur)}</strong></div>
    </div>
    <label style="display:block;font-size:0.84rem;color:var(--muted);margin-bottom:6px;">${t('email_lbl')}</label>
    <input type="email" id="buyerEmail" value="client@exemple.com" style="width:100%;padding:10px 12px;border-radius:6px;background:var(--bg);border:1px solid var(--border);color:var(--ivory);margin-bottom:14px;font-family:inherit;" />
    <button type="button" class="btn-paypal" id="confirmPayBtn">
      <span class="pp-mark"><span>Pay</span><span>Pal</span></span>
      <span>${t('pay_btn')} ${fmt(finalEur)}</span>
    </button>`;

  toggleDrawer(false);
  openModal('checkoutModal');

  document.getElementById('confirmPayBtn').onclick = () => {
    const email = document.getElementById('buyerEmail').value.trim() || 'client@exemple.com';
    document.getElementById('checkoutModalContent').innerHTML = `<div style="text-align:center;padding:30px 10px;"><div class="spinner"></div><p>${t('loading')}</p></div>`;
    setTimeout(() => {
      const ref = `NX-${Math.floor(100000 + Math.random() * 900000)}`;
      const files = items.flatMap((i) => i.files);
      document.getElementById('checkoutModalContent').innerHTML = `
        <div style="text-align:center;margin-bottom:14px;">
          <div style="width:46px;height:46px;border-radius:50%;background:var(--gold);color:#080706;display:grid;place-items:center;margin:0 auto 10px;font-weight:800;font-size:1.2rem;">✓</div>
          <h3 style="font-family:var(--font-serif);font-size:1.55rem;">${t('confirmed')}</h3>
          <p style="color:var(--muted);font-size:0.84rem;">#${ref} • ${email}</p>
        </div>
        <ul style="list-style:none;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:14px;font-size:0.84rem;display:flex;flex-direction:column;gap:6px;" dir="ltr">
          ${files.map((f) => `<li style="color:var(--gold);font-family:monospace;">✓ ${f}</li>`).join('')}
        </ul>
        <button type="button" class="btn-gold-sm" style="width:100%;padding:12px;" id="dlReceiptBtn">${t('download')}</button>`;
      document.getElementById('dlReceiptBtn').onclick = () => downloadPdf(ref, email, fmt(finalEur), files);
      if (!direct) { state.cart = []; state.promo = false; updateCart(); }
    }, 850);
  };
}

function downloadPdf(ref, email, total, files) {
  const safe = (s) => String(s).replace(/[^\x20-\x7E]/g, '').replace(/([()\\])/g, '\\$1');
  const lines = ['NEXIS - RECEIPT & ACCESS', `Ref: ${ref}`, `Email: ${email}`, `Total: ${total}`, '------------------------', ...files.map((f) => `* ${f}`)];
  let y = 740;
  const ops = lines.map((l, i) => `BT /F1 ${i === 0 ? 15 : 10} Tf 50 ${y - i * 20} Td (${safe(l)}) Tj ET`).join('\n');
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
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.slice(1).map((n) => `${String(n).padStart(10, '0')} 0000 n \n`).join('') + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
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

function initScrollEffects() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && h > 0) bar.style.width = `${Math.min(100, (window.scrollY / h) * 100)}%`;
  }, { passive: true });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initVelvetCanvas();
  initOrbitalStage();
  initScrollEffects();
  updateHeroExhibit();
  renderProducts();
  updateCart();

  document.getElementById('toggleSearchBtn').onclick = () => {
    const d = document.getElementById('searchDrawer');
    d.hidden = !d.hidden;
    if (!d.hidden) document.getElementById('searchInput').focus();
  };
  document.getElementById('heroPreviewBtn').onclick = () => {
    const ex = HERO_EXHIBITS[state.exhibitIdx];
    showPreview(ex.id || 'prod-bundle', 'excerpt');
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
