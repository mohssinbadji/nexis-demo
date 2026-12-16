/* ============================================================
   NEXIS ÉDITIONS — Storefront Logic & Tactile 3D Hover Physics
   ============================================================ */

const PRODUCTS = [
  {
    id: 'ebook-business',
    category: 'pdf',
    badge: { fr: 'N°1 des ventes', en: 'Bestseller', ar: 'الأكثر مبيعاً' },
    meta: { fr: 'GUIDE PDF • 140 PAGES', en: 'PDF GUIDE • 140 PAGES', ar: 'دليل PDF • 140 صفحة' },
    title: {
      fr: 'Structurer & Vendre son Savoir en Ligne',
      en: 'Structuring & Selling Knowledge Online',
      ar: 'هيكلة وبيع المعرفة الرقمية'
    },
    desc: {
      fr: 'De la conception du manuscrit à la mise en ligne automatisée : la méthode claire pour bâtir un catalogue durable.',
      en: 'From manuscript outline to automated checkout: a clear method to build a lasting digital catalog.',
      ar: 'من إعداد المحتوى حتى البيع الآلي: منهجية واضحة لبناء مكتبة رقمية مستدامة.'
    },
    priceEur: 29,
    oldEur: 45,
    coverBg: '#1D263B',
    coverTag: 'CAHIER N°01',
    toc: {
      fr: [
        'Chapitre 1 — Choisir un sujet à forte utilité pratique',
        'Chapitre 2 — Rédiger et mettre en page un PDF agréable à lire',
        'Chapitre 3 — Configurer PayPal et la livraison automatique',
        'Chapitre 4 — Acquérir ses 100 premiers lecteurs'
      ],
      en: [
        'Chapter 1 — Choosing a high-utility topic',
        'Chapter 2 — Writing and typesetting a readable PDF',
        'Chapter 3 — Setting up PayPal & instant delivery',
        'Chapter 4 — Reaching your first 100 readers'
      ],
      ar: [
        'الفصل 1 — اختيار موضوع عملي مطلوب في السوق',
        'الفصل 2 — تنسيق ملف PDF احترافي ومريح للقراءة',
        'الفصل 3 — ربط PayPal وأتمتة تسليم الملفات',
        'الفصل 4 — الوصول إلى أول 100 قارئ ومشتري'
      ]
    }
  },
  {
    id: 'pack-notion',
    category: 'templates',
    badge: { fr: 'Édition Pratique', en: 'Practical Kit', ar: 'عملي' },
    meta: { fr: 'CAHIERS NOTION + PDF', en: 'NOTION + PDF MANUAL', ar: 'قوالب Notion + دليل PDF' },
    title: {
      fr: 'Système Complet de Gestion & Finances',
      en: 'Complete Operations & Finance System',
      ar: 'نظام إدارة المشاريع والمالية'
    },
    desc: {
      fr: '50 modèles prêts à l\'emploi pour suivre vos devis, vos clients, votre trésorerie et votre planning éditorial.',
      en: '50 ready-to-use templates to track quotes, clients, cashflow, and your publishing schedule.',
      ar: '50 قالباً جاهزاً لمتابعة عروض الأسعار، الزبائن، الميزانية وجدول العمل.'
    },
    priceEur: 39,
    oldEur: 59,
    coverBg: '#9E3B27',
    coverTag: 'CAHIER N°02',
    toc: {
      fr: [
        '01. Registre clients & suivi des devis',
        '02. Tableau de trésorerie mensuelle',
        '03. Planificateur de lancement éditorial',
        '04. Notice illustrée en PDF (32 pages)'
      ],
      en: [
        '01. Client directory & quote tracker',
        '02. Monthly cashflow ledger',
        '03. Publishing launch planner',
        '04. Illustrated PDF manual (32 pages)'
      ],
      ar: [
        '01. سجل العملاء ومتابعة الفواتير',
        '02. جدول التدفق المالي الشهري',
        '03. مخطط إطلاق المنتجات الرقمية',
        '04. دليل استخدام مصوّر بصيغة PDF'
      ]
    }
  },
  {
    id: 'guide-ads',
    category: 'pdf',
    badge: { fr: 'Nouvelle parution', en: 'New Release', ar: 'إصدار جديد' },
    meta: { fr: 'MANUEL PDF • 95 PAGES', en: 'PDF MANUAL • 95 PAGES', ar: 'دليل PDF • 95 صفحة' },
    title: {
      fr: 'Acquisition & Publicité Responsable',
      en: 'Effective Digital Acquisition Playbook',
      ar: 'دليل الاستقطاب والإعلانات المربحة'
    },
    desc: {
      fr: 'Construire des campagnes sobres et rentables sur Meta et TikTok pour promouvoir des livres et formations.',
      en: 'Build focused, profitable campaigns on Meta and TikTok tailored for books and digital guides.',
      ar: 'بناء حملات إعلانية واضحة ومربحة على ميتا وتيك توك لتسويق الكتب الرقمية.'
    },
    priceEur: 24,
    oldEur: null,
    coverBg: '#5E2129',
    coverTag: 'CAHIER N°03',
    toc: {
      fr: [
        'Chapitre 1 — Rédiger une promesse claire sans exagération',
        'Chapitre 2 — Visuels éditoriaux qui inspirent confiance',
        'Chapitre 3 — Maîtriser son budget quotidien',
        'Chapitre 4 — Analyser le coût par commande'
      ],
      en: [
        'Chapter 1 — Writing clear, credible positioning',
        'Chapter 2 — Editorial creatives that build trust',
        'Chapter 3 — Managing daily ad spend cleanly',
        'Chapter 4 — Tracking cost per order'
      ],
      ar: [
        'الفصل 1 — صياغة عرض مقنع وواضح للعميل',
        'الفصل 2 — تصميم إعلانات احترافية تبني الثقة',
        'الفصل 3 — إدارة الميزانية الإعلانية بذكاء',
        'الفصل 4 — قراءة النتائج وتكلفة كل مبيعة'
      ]
    }
  },
  {
    id: 'kit-legal',
    category: 'templates',
    badge: { fr: 'Essentiel', en: 'Essential', ar: 'أساسي' },
    meta: { fr: 'MODÈLES PDF & WORD', en: 'PDF & WORD TEMPLATES', ar: 'نماذج PDF و Word' },
    title: {
      fr: 'Recueil Juridique : CGV & Conformité',
      en: 'Digital Store Legal & Terms Collection',
      ar: 'مجموعة الشروط القانونية والامتثال'
    },
    desc: {
      fr: 'Modèles rédigés pour les vendeurs de fichiers numériques : CGV, mentions légales et politique PayPal.',
      en: 'Pre-drafted templates for digital sellers: Terms of Sale, privacy notice, and PayPal compliance.',
      ar: 'نماذج قانونية مخصصة لبائعي الملفات الرقمية: الشروط والأحكام وسياسة PayPal.'
    },
    priceEur: 19,
    oldEur: 29,
    coverBg: '#8F652A',
    coverTag: 'CAHIER N°04',
    toc: {
      fr: [
        '01. Conditions Générales de Vente (produits numériques)',
        '02. Politique de confidentialité RGPD',
        '03. Clause de licence individuelle',
        '04. Checklist de vérification PayPal Business'
      ],
      en: [
        '01. Terms of Sale for digital downloads',
        '02. Privacy & data protection policy',
        '03. Single-user license clause',
        '04. PayPal Business verification checklist'
      ],
      ar: [
        '01. شروط البيع الخاصة بالمنتجات الرقمية',
        '02. سياسة الخصوصية وحماية البيانات',
        '03. بند الترخيص الفردي ومنع المشاركة',
        '04. قائمة التحقق لحساب PayPal Business'
      ]
    }
  },
  {
    id: 'ui-system',
    category: 'templates',
    badge: { fr: 'Design & Web', en: 'Design & Web', ar: 'تصميم وويب' },
    meta: { fr: 'FIGMA + GUIDE PDF', en: 'FIGMA + PDF GUIDE', ar: 'ملفات Figma + دليل PDF' },
    title: {
      fr: 'Principes de Mise en Page Éditoriale',
      en: 'Editorial Layout & Typography Principles',
      ar: 'مبادئ التصميم التحريري والواجهات'
    },
    desc: {
      fr: 'Grilles typographiques, hiérarchie visuelle et gabarits Figma pour concevoir des boutiques sobres et crédibles.',
      en: 'Typographic grids, visual hierarchy, and Figma templates for credible, refined storefronts.',
      ar: 'شبكات التخطيط، تناسق الخطوط، وقوالب Figma لتصميم متاجر أنيقة وموثوقة.'
    },
    priceEur: 35,
    oldEur: null,
    coverBg: '#262A2C',
    coverTag: 'CAHIER N°05',
    toc: {
      fr: [
        '01. Choisir une palette naturelle et lisible',
        '02. Associer sérif éditoriale et sans-sérif',
        '03. Rythme des marges et respiration visuelle',
        '04. Fichiers Figma inclus avec composants'
      ],
      en: [
        '01. Selecting grounded, readable color palettes',
        '02. Pairing editorial serifs with clean sans-serifs',
        '03. Whitespace rhythm and layout grid',
        '04. Included Figma component library'
      ],
      ar: [
        '01. اختيار ألوان طبيعية مريحة واحترافية',
        '02. تنسيق الخطوط وتدرج العناوين',
        '03. توازن المساحات والهوامش في الصفحة',
        '04. مكتبة مكونات Figma جاهزة'
      ]
    }
  },
  {
    id: 'bundle-empire',
    category: 'bundle',
    badge: { fr: 'Coffret -38 %', en: 'Bundle -38%', ar: 'تخفيض 38%' },
    meta: { fr: 'ÉDITION INTÉGRALE • 180 PAGES', en: 'FULL EDITION • 180 PAGES', ar: 'الإصدار الكامل • 180 صفحة' },
    title: {
      fr: "L'Architecture du Travail Indépendant",
      en: 'The Independent Work Architecture',
      ar: 'المجموعة الشاملة للعمل الرقمي المستقل'
    },
    desc: {
      fr: 'Le coffret complet réunissant les 5 ouvrages PDF, les modèles Notion et le recueil juridique.',
      en: 'The complete collection combining all 5 PDF guides, Notion templates, and the legal kit.',
      ar: 'الباقة الكاملة التي تجمع الكتب الخمسة بصيغة PDF مع القوالب والملف القانوني.'
    },
    priceEur: 49,
    oldEur: 79,
    coverBg: '#1B3B30',
    coverTag: 'ÉDITION N°06',
    toc: {
      fr: [
        '01. Les 5 guides complets au format PDF HD',
        '02. Les 50 modèles Notion prêts à dupliquer',
        '03. Le recueil juridique & CGV e-commerce',
        '04. Accès à toutes les rééditions futures'
      ],
      en: [
        '01. All 5 complete guides in high-res PDF',
        '02. 50 ready-to-duplicate Notion templates',
        '03. E-commerce legal & terms collection',
        '04. Lifetime access to future revisions'
      ],
      ar: [
        '01. الكتب الخمسة كاملة بصيغة PDF عالية الدقة',
        '02. الـ 50 قالباً الجاهزة للاستخدام المباشر',
        '03. الحزمة القانونية وشروط البيع لـ PayPal',
        '04. تحديثات وإصدارات مستقبلية مجانية'
      ]
    }
  }
];

const I18N = {
  fr: {
    announcement_text: 'Téléchargement immédiat en PDF HD • -20 % sur votre commande avec le code <strong>NEXIS20</strong>',
    brand_tag: 'ÉDITIONS',
    nav_catalog: 'Catalogue',
    nav_commitments: 'Nos engagements',
    nav_reviews: 'Avis lecteurs',
    nav_faq: 'Questions',
    nav_cart: 'Panier',
    hero_eyebrow: 'LIBRAIRIE NUMÉRIQUE INDÉPENDANTE',
    hero_title: 'Des guides pratiques en <em>PDF</em> pensés pour passer à l\'action.',
    hero_subtitle: 'Ouvrages méthodologiques, cahiers d\'exercices et modèles de travail conçus par des praticiens. Recevez votre exemplaire instantanément par e-mail après règlement sécurisé.',
    hero_cta_primary: 'Découvrir les ouvrages',
    hero_cta_secondary: 'Feuilleter l\'édition vedette',
    hero_proof: '<strong>4,9 / 5</strong> — Plus de 3 400 lecteurs et entrepreneurs équipés',
    hero_edition_label: 'ÉDITION INTÉGRALE • 2026',
    hero_book_title: "L'Architecture<br/>du Travail<br/>Indépendant",
    hero_book_sub: 'Manuel complet &amp; 50 modèles opérationnels',
    hero_book_pages_count: '180 PAGES',
    hero_book_rev: 'ÉDITION RÉVISÉE',
    hero_delivery_note: 'Envoi immédiat par e-mail après paiement PayPal',
    btn_acquire: 'Commander',
    c1_title: 'Livraison instantanée',
    c1_desc: 'Accès immédiat au fichier PDF haute définition et lien de secours envoyé dans votre boîte mail.',
    c2_title: 'Paiement sécurisé PayPal',
    c2_desc: 'Règlement protégé par PayPal ou carte bancaire Visa/Mastercard, sans création de compte obligatoire.',
    c3_title: 'Mises à jour incluses',
    c3_desc: 'Chaque ouvrage acheté vous donne accès gratuitement aux rééditions et ajouts ultérieurs.',
    cat_eyebrow: 'COLLECTION COMPLÈTE',
    cat_title: 'Ouvrages &amp; Cahiers Numériques',
    search_placeholder: 'Rechercher un titre, un thème...',
    filter_all: 'Tout voir',
    filter_pdf: 'Guides PDF',
    filter_templates: 'Cahiers &amp; Modèles',
    filter_bundle: 'Coffrets',
    rev_eyebrow: 'RETOURS DE LECTEURS',
    rev_title: 'Ce qu\'en pensent nos lecteurs',
    r1_text: '« Clair, structuré et sans remplissage inutile. J\'ai reçu le PDF dans la seconde après mon paiement PayPal et j\'ai appliqué la méthode dès le lendemain. »',
    r1_role: 'Consultant indépendant',
    r2_text: '« Les modèles de contrats et CGV m\'ont fait gagner des jours de recherche. La mise en page du guide est digne d\'un vrai livre imprimé. »',
    r2_role: 'Fondatrice de studio créatif',
    r3_text: '« Le coffret complet est extrêmement complet. Pouvoir retrouver ses factures et re-télécharger le fichier depuis l\'e-mail est très pratique. »',
    r3_role: 'Formateur &amp; auteur',
    faq_eyebrow: 'INFORMATIONS PRATIQUES',
    faq_title: 'Questions fréquentes',
    faq_note: 'Tout ce qu\'il faut savoir sur le format des ouvrages, le règlement par PayPal et le téléchargement.',
    faq_q1: 'Comment et quand vais-je recevoir mon livre PDF ?',
    faq_a1: 'Immédiatement après confirmation du paiement, la fenêtre de téléchargement s\'affiche à l\'écran et un lien personnel vous est envoyé par e-mail.',
    faq_q2: 'Dois-je obligatoirement avoir un compte PayPal pour payer ?',
    faq_a2: 'Non. La passerelle PayPal vous permet également de régler directement par carte Visa ou Mastercard sans ouvrir de compte.',
    faq_q3: 'Sur quels appareils puis-je lire les guides ?',
    faq_a3: 'Tous nos ouvrages sont fournis au format PDF haute résolution compatible avec ordinateur, tablette, liseuse et smartphone.',
    footer_desc: 'Maison d\'édition numérique dédiée aux guides pratiques, méthodes de travail et ressources professionnelles en PDF.',
    footer_legal: 'Conditions générales &amp; Confidentialité',
    footer_powered: 'Conception',
    cart_title: 'Votre panier',
    promo_placeholder: 'Code promotionnel (ex: NEXIS20)',
    promo_apply: 'Appliquer',
    cart_subtotal: 'Sous-total',
    cart_discount: 'Remise (NEXIS20)',
    cart_total: 'Total TTC',
    btn_checkout: 'Régler la commande',
    btn_preview: 'Feuilleter',
    btn_add_cart: '+ Panier',
    btn_buy: 'Acheter',
    cart_empty: 'Votre panier est actuellement vide.',
    empty_search: 'Aucun ouvrage ne correspond à votre recherche.',
    toc_heading: 'Extrait du sommaire :',
    watermark_badge: 'EXEMPLAIRE NUMÉRIQUE • LICENCE NOMINATIVE',
    checkout_title: 'Finaliser votre commande',
    checkout_email_label: 'Adresse e-mail de réception du PDF',
    checkout_pay_btn: 'Payer avec PayPal',
    checkout_note: 'Transaction chiffrée — livraison immédiate après validation.',
    checkout_loading_title: 'Connexion à PayPal en cours...',
    checkout_loading_sub: 'Validation du règlement et préparation de votre exemplaire PDF.',
    checkout_done_title: 'Commande confirmée',
    checkout_ready_badge: 'VOTRE FICHIER EST PRÊT (LIEN VALIDE 48H • 3 TÉLÉCHARGEMENTS)',
    checkout_sent_to: 'Un exemplaire a été envoyé à',
    checkout_download_btn: 'Télécharger votre PDF',
    legal_intro: 'Informations légales relatives à la vente de publications numériques :',
    legal_1: '<strong>Livraison numérique :</strong> Les fichiers PDF et modèles associés sont mis à disposition immédiatement après confirmation du règlement.',
    legal_2: '<strong>Licence personnelle :</strong> Chaque exemplaire porte une identification unique destinée à un usage individuel strict.',
    legal_3: '<strong>Sécurité des paiements :</strong> Les règlements sont traités directement par l\'infrastructure chiffrée de PayPal.'
  },
  en: {
    announcement_text: 'Instant HD PDF Download • 20% off your order with code <strong>NEXIS20</strong>',
    brand_tag: 'PRESS',
    nav_catalog: 'Catalog',
    nav_commitments: 'Commitments',
    nav_reviews: 'Reviews',
    nav_faq: 'FAQ',
    nav_cart: 'Cart',
    hero_eyebrow: 'INDEPENDENT DIGITAL PUBLISHING HOUSE',
    hero_title: 'Practical <em>PDF</em> guides crafted to put ideas into action.',
    hero_subtitle: 'Methodical handbooks, workbooks, and operational templates written by practitioners. Receive your copy immediately by email after secure checkout.',
    hero_cta_primary: 'Browse the collection',
    hero_cta_secondary: 'Preview featured edition',
    hero_proof: '<strong>4.9 / 5</strong> — Over 3,400 readers and founders equipped',
    hero_edition_label: 'COMPLETE EDITION • 2026',
    hero_book_title: 'The Independent<br/>Work<br/>Architecture',
    hero_book_sub: 'Full handbook &amp; 50 operational templates',
    hero_book_pages_count: '180 PAGES',
    hero_book_rev: 'REVISED EDITION',
    hero_delivery_note: 'Instant email delivery right after PayPal payment',
    btn_acquire: 'Order now',
    c1_title: 'Instant delivery',
    c1_desc: 'Immediate access to your high-resolution PDF plus a backup download link in your inbox.',
    c2_title: 'Secure PayPal checkout',
    c2_desc: 'Protected payment via PayPal or Visa/Mastercard with no mandatory account signup.',
    c3_title: 'Lifetime revisions',
    c3_desc: 'Every purchase includes free access to future updated editions and improvements.',
    cat_eyebrow: 'FULL COLLECTION',
    cat_title: 'Digital Books &amp; Workbooks',
    search_placeholder: 'Search a title or topic...',
    filter_all: 'View all',
    filter_pdf: 'PDF Guides',
    filter_templates: 'Workbooks &amp; Kits',
    filter_bundle: 'Bundles',
    rev_eyebrow: 'READER REVIEWS',
    rev_title: 'What our readers say',
    r1_text: '"Clear, structured, and zero fluff. I received the PDF seconds after paying via PayPal and put the framework into practice the next morning."',
    r1_role: 'Independent Consultant',
    r2_text: '"The contract and terms templates saved me days of work. The typesetting feels like a genuine printed book."',
    r2_role: 'Creative Studio Founder',
    r3_text: '"The full bundle is remarkably thorough. Having invoices and re-download links right in my email is seamless."',
    r3_role: 'Educator &amp; Author',
    faq_eyebrow: 'PRACTICAL DETAILS',
    faq_title: 'Frequently asked questions',
    faq_note: 'Everything you need to know about book formats, PayPal payments, and downloads.',
    faq_q1: 'How and when will I receive my PDF book?',
    faq_a1: 'Immediately upon payment confirmation, the download button appears on screen and a personal link is emailed to you.',
    faq_q2: 'Do I need a PayPal account to pay?',
    faq_a2: 'No. The PayPal gateway also allows direct payment by Visa or Mastercard without creating an account.',
    faq_q3: 'Which devices can I read the guides on?',
    faq_a3: 'All publications are delivered in high-resolution PDF compatible with desktop, tablet, e-reader, and smartphone.',
    footer_desc: 'Independent digital publisher dedicated to practical handbooks, workflows, and professional PDF resources.',
    footer_legal: 'Terms of Sale &amp; Privacy',
    footer_powered: 'Crafted by',
    cart_title: 'Your cart',
    promo_placeholder: 'Promo code (e.g. NEXIS20)',
    promo_apply: 'Apply',
    cart_subtotal: 'Subtotal',
    cart_discount: 'Discount (NEXIS20)',
    cart_total: 'Total',
    btn_checkout: 'Complete order',
    btn_preview: 'Look inside',
    btn_add_cart: '+ Cart',
    btn_buy: 'Buy',
    cart_empty: 'Your cart is currently empty.',
    empty_search: 'No publications match your search.',
    toc_heading: 'Table of contents excerpt:',
    watermark_badge: 'DIGITAL EDITION • PERSONAL LICENSE',
    checkout_title: 'Complete your order',
    checkout_email_label: 'Email address for PDF delivery',
    checkout_pay_btn: 'Pay with PayPal',
    checkout_note: 'Encrypted checkout — instant delivery upon confirmation.',
    checkout_loading_title: 'Connecting to PayPal...',
    checkout_loading_sub: 'Verifying payment and preparing your personal PDF copy.',
    checkout_done_title: 'Order confirmed',
    checkout_ready_badge: 'YOUR FILE IS READY (VALID 48H • 3 DOWNLOADS)',
    checkout_sent_to: 'A copy has been sent to',
    checkout_download_btn: 'Download your PDF',
    legal_intro: 'Legal terms governing digital publication purchases:',
    legal_1: '<strong>Digital delivery:</strong> PDF files and accompanying templates are delivered immediately after payment confirmation.',
    legal_2: '<strong>Personal license:</strong> Each copy carries a unique identifier intended strictly for individual use.',
    legal_3: '<strong>Payment security:</strong> All transactions are processed directly via PayPal encrypted infrastructure.'
  },
  ar: {
    announcement_text: 'تحميل فوري بصيغة PDF عالية الدقة • خصم 20% عند استخدام الكود <strong>NEXIS20</strong>',
    brand_tag: 'للنشر',
    nav_catalog: 'الإصدارات',
    nav_commitments: 'التزاماتنا',
    nav_reviews: 'آراء القراء',
    nav_faq: 'الأسئلة',
    nav_cart: 'السلة',
    hero_eyebrow: 'دار نشر رقمية مستقلة',
    hero_title: 'أدلة عملية بصيغة <em>PDF</em> مصممة للتطبيق المباشر.',
    hero_subtitle: 'كتب منهجية، دفاتر عمل، ونماذج احترافية أعدّها ممارسون في الميدان. استلم نسختك فوراً عبر البريد الإلكتروني بعد الدفع الآمن.',
    hero_cta_primary: 'تصفح الإصدارات',
    hero_cta_secondary: 'تصفح الإصدار الرئيسي',
    hero_proof: '<strong>4.9 / 5</strong> — أكثر من 3,400 قارئ ورائد أعمال',
    hero_edition_label: 'الإصدار الشامل • 2026',
    hero_book_title: 'هندسة<br/>العمل الرقمي<br/>المستقل',
    hero_book_sub: 'دليل متكامل و50 نموذج عمل جاهز',
    hero_book_pages_count: '180 صفحة',
    hero_book_rev: 'إصدار منقّح',
    hero_delivery_note: 'إرسال فوري للإيميل مباشرة بعد الدفع عبر PayPal',
    btn_acquire: 'اطلب الآن',
    c1_title: 'تسليم فوري',
    c1_desc: 'وصول مباشر لملف الـ PDF عالي الدقة مع نسخة احتياطية تصل فوراً إلى بريدك الإلكتروني.',
    c2_title: 'دفع آمن عبر PayPal',
    c2_desc: 'دفع محمي عبر حساب PayPal أو بطاقة Visa/Mastercard دون إلزامية فتح حساب.',
    c3_title: 'تحديثات مجانية',
    c3_desc: 'كل كتاب تقتنيه يمنحك وصولاً مجانياً للإصدارات والتحديثات المستقبلية.',
    cat_eyebrow: 'المكتبة الكاملة',
    cat_title: 'الكتب الرقمية ودفاتر العمل',
    search_placeholder: 'ابحث عن عنوان أو موضوع...',
    filter_all: 'عرض الكل',
    filter_pdf: 'أدلة PDF',
    filter_templates: 'قوالب ونماذج',
    filter_bundle: 'المجموعات',
    rev_eyebrow: 'انطباعات القراء',
    rev_title: 'ماذا يقول قراؤنا',
    r1_text: '« محتوى واضح ومرتب بعيد عن الحشو. استلمت ملف الـ PDF في نفس الثانية بعد الدفع عبر PayPal وبدأت التطبيق في اليوم الموالي. »',
    r1_role: 'مستشار مستقل',
    r2_text: '« نماذج العقود والشروط القانونية وفرت عليّ أياماً من البحث. إخراج الكتاب يضاهي الكتب المطبوعة الفاخرة. »',
    r2_role: 'مؤسسة استوديو إبداعي',
    r3_text: '« المجموعة الشاملة ثرية جداً. إمكانية استلام الفاتورة وإعادة تحميل الملف من الإيميل ميزة مريحة للغاية. »',
    r3_role: 'مدرب ومؤلف',
    faq_eyebrow: 'معلومات عملية',
    faq_title: 'الأسئلة الشائعة',
    faq_note: 'كل ما تحتاج معرفته حول صيغة الكتب، الدفع عبر PayPal، وآلية التحميل.',
    faq_q1: 'كيف ومتى أستلم كتاب الـ PDF الخاص بي؟',
    faq_a1: 'فور تأكيد الدفع، يظهر زر التحميل مباشرة على الشاشة ويصلك رابط شخصي عبر البريد الإلكتروني.',
    faq_q2: 'هل يشترط أن أملك حساب PayPal لإتمام الدفع؟',
    faq_a2: 'لا، تتيح بوابة PayPal أيضاً الدفع المباشر ببطاقة Visa أو Mastercard دون الحاجة لإنشاء حساب.',
    faq_q3: 'على أي أجهزة يمكنني قراءة الكتب؟',
    faq_a3: 'تتوفر جميع الإصدارات بصيغة PDF عالية الدقة ومتوافقة مع الحاسوب، اللوح الإلكتروني، والهاتف.',
    footer_desc: 'دار نشر رقمية متخصصة في الأدلة العملية، منهجيات العمل، والموارد المهنية بصيغة PDF.',
    footer_legal: 'شروط البيع وسياسة الخصوصية',
    footer_powered: 'تطوير',
    cart_title: 'سلة المشتريات',
    promo_placeholder: 'كود الخصم (مثال: NEXIS20)',
    promo_apply: 'تطبيق',
    cart_subtotal: 'المجموع الفرعي',
    cart_discount: 'التخفيض (NEXIS20)',
    cart_total: 'الإجمالي',
    btn_checkout: 'إتمام الطلب',
    btn_preview: 'تصفح الفهرس',
    btn_add_cart: '+ للسلة',
    btn_buy: 'شراء',
    cart_empty: 'سلة المشتريات فارغة حالياً.',
    empty_search: 'لا توجد إصدارات مطابقة لبحثك.',
    toc_heading: 'مقتطف من الفهرس:',
    watermark_badge: 'نسخة رقمية • ترخيص شخصي',
    checkout_title: 'إتمام طلبك',
    checkout_email_label: 'البريد الإلكتروني لاستلام ملف الـ PDF',
    checkout_pay_btn: 'الدفع عبر PayPal',
    checkout_note: 'عملية مشفرة — تسليم فوري بمجرد التأكيد.',
    checkout_loading_title: 'جاري الاتصال بـ PayPal...',
    checkout_loading_sub: 'التحقق من العملية وتجهيز نسختك الخاصة من الـ PDF.',
    checkout_done_title: 'تم تأكيد الطلب بنجاح',
    checkout_ready_badge: 'ملفك جاهز للتحميل (صالح 48 ساعة • 3 محاولات)',
    checkout_sent_to: 'تم إرسال نسخة إلى البريد',
    checkout_download_btn: 'تحميل ملف الـ PDF',
    legal_intro: 'الشروط القانونية الخاصة باقتناء الإصدارات الرقمية:',
    legal_1: '<strong>التسليم الرقمي:</strong> تتاح ملفات الـ PDF والنماذج المرفقة فوراً بعد تأكيد الدفع.',
    legal_2: '<strong>الترخيص الشخصي:</strong> تحمل كل نسخة تعريفاً خاصاً للاستخدام الشخصي الفردي فقط.',
    legal_3: '<strong>أمان المعاملات:</strong> تتم معالجة جميع المدفوعات مباشرة عبر البنية المشفرة لـ PayPal.'
  }
};

const state = {
  lang: 'fr',
  currency: 'EUR',
  filter: 'all',
  search: '',
  cart: [],
  promoApplied: false
};

const CURRENCY_RATE_USD = 1.08;

function formatPrice(eurAmount) {
  if (state.currency === 'USD') {
    return `$${Math.round(eurAmount * CURRENCY_RATE_USD)}`;
  }
  return `${eurAmount} €`;
}

function t(key) {
  return I18N[state.lang][key] || I18N.fr[key] || key;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* Tactile 3D hover tilt when pointer approaches/moves over cards */
function attachTiltListeners() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    const maxTilt = Number(card.dataset.tiltMax || 8);

    card.addEventListener('mouseenter', () => card.classList.add('is-tilting'));

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      card.style.transform = `perspective(1050px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilting');
      card.style.transform = 'perspective(1050px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const query = state.search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchesFilter = state.filter === 'all' || p.category === state.filter;
    const hay = `${p.title[state.lang]} ${p.desc[state.lang]} ${p.meta[state.lang]}`.toLowerCase();
    return matchesFilter && (!query || hay.includes(query));
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px 0;">${t('empty_search')}</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card tilt-card" data-tilt data-tilt-max="8">
        <div class="product-stage">
          <span class="product-tag">${p.badge[state.lang]}</span>
          <div class="tactile-book" style="background: ${p.coverBg};">
            <span class="tactile-book-kicker">${p.coverTag}</span>
            <div class="tactile-book-title">${p.title[state.lang]}</div>
            <div class="tactile-book-foot">NEXIS ÉDITIONS</div>
          </div>
          <button type="button" class="preview-pill" data-preview="${p.id}">${t('btn_preview')}</button>
        </div>

        <div class="product-info">
          <span class="product-meta">${p.meta[state.lang]}</span>
          <h3 class="product-title">${p.title[state.lang]}</h3>
          <p class="product-desc">${p.desc[state.lang]}</p>
        </div>

        <div class="product-bottom">
          <div class="price-group">
            <span class="price-current">${formatPrice(p.priceEur)}</span>
            ${p.oldEur ? `<span class="price-strike">${formatPrice(p.oldEur)}</span>` : ''}
          </div>
          <div class="product-btns">
            <button type="button" class="btn-cart-add" data-add="${p.id}">${t('btn_add_cart')}</button>
            <button type="button" class="btn-buy-direct" data-buy="${p.id}">${t('btn_buy')}</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  attachTiltListeners();
}

/* Cart Logic */
function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  if (!state.cart.some((item) => item.id === productId)) {
    state.cart.push(product);
  }
  updateCartUI();
  showToast(`✓ ${product.title[state.lang]}`);
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  updateCartUI();
}

function calculateTotals() {
  const subtotalEur = state.cart.reduce((sum, item) => sum + item.priceEur, 0);
  const discountEur = state.promoApplied ? Math.round(subtotalEur * 0.2) : 0;
  const totalEur = Math.max(0, subtotalEur - discountEur);
  return { subtotalEur, discountEur, totalEur };
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = state.cart.length;
  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    container.innerHTML = `<div class="cart-empty">${t('cart_empty')}</div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'flex';
  container.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.title[state.lang]}</h4>
          <span>${formatPrice(item.priceEur)} • PDF</span>
        </div>
        <button type="button" class="remove-item-btn" data-remove="${item.id}" aria-label="Retirer">✕</button>
      </div>
    `
    )
    .join('');

  const { subtotalEur, discountEur, totalEur } = calculateTotals();
  document.getElementById('cartSubtotal').textContent = formatPrice(subtotalEur);
  const discountRow = document.getElementById('discountRow');
  if (state.promoApplied && discountEur > 0) {
    discountRow.hidden = false;
    document.getElementById('cartDiscount').textContent = `-${formatPrice(discountEur)}`;
  } else {
    discountRow.hidden = true;
  }
  document.getElementById('cartTotal').textContent = formatPrice(totalEur);
}

function toggleCartDrawer(forceState) {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('active');
  drawer.classList.toggle('active', shouldOpen);
  overlay.classList.toggle('active', shouldOpen);
  drawer.setAttribute('aria-hidden', String(!shouldOpen));
}

/* Modals */
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add('active');
  el.setAttribute('aria-hidden', 'false');
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('active');
  el.setAttribute('aria-hidden', 'true');
}

function openPreviewModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const content = document.getElementById('previewModalContent');
  content.innerHTML = `
    <p class="section-eyebrow" style="margin-bottom:6px;">${p.meta[state.lang]}</p>
    <h3 class="modal-serif-title">${p.title[state.lang]}</h3>
    <p style="color: var(--text-muted); font-size: 0.92rem;">${p.desc[state.lang]}</p>

    <div class="preview-sheet">
      <div class="preview-watermark">${t('watermark_badge')}</div>
      <strong>${t('toc_heading')}</strong>
      <ul class="preview-toc">
        ${p.toc[state.lang].map((line) => `<li>• ${line}</li>`).join('')}
      </ul>
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:12px; border-top:1px solid var(--border);">
        <strong style="font-family: var(--font-serif); font-size:1.3rem;">${formatPrice(p.priceEur)}</strong>
        <button type="button" class="btn btn-terracotta" id="previewModalBuyBtn">${t('btn_acquire')}</button>
      </div>
    </div>
  `;

  document.getElementById('previewModalBuyBtn').addEventListener('click', () => {
    closeModal('previewModal');
    startCheckout([p]);
  });

  openModal('previewModal');
}

function startCheckout(itemsOverride = null) {
  const items = itemsOverride || (state.cart.length > 0 ? state.cart : [PRODUCTS[5]]);
  const totalEur = itemsOverride
    ? items.reduce((s, i) => s + i.priceEur, 0)
    : calculateTotals().totalEur;

  toggleCartDrawer(false);
  const box = document.getElementById('checkoutModalContent');
  box.innerHTML = `
    <div style="margin-bottom:10px;">
      <span class="paypal-wordmark" style="font-size:1.3rem;"><span>Pay</span><span>Pal</span></span>
    </div>
    <h3 class="modal-serif-title">${t('checkout_title')}</h3>
    <p style="color:var(--text-muted); font-size:0.9rem;">
      ${items.map((i) => i.title[state.lang]).join(' + ')} — <strong>${formatPrice(totalEur)}</strong>
    </p>

    <div class="checkout-field">
      <label for="buyerEmail">${t('checkout_email_label')}</label>
      <input type="email" id="buyerEmail" value="lecteur@exemple.com" placeholder="nom@domaine.com" />
    </div>

    <button type="button" class="btn btn-paypal-full" id="confirmPayPalBtn">
      <span class="paypal-wordmark"><span>Pay</span><span>Pal</span></span>
      <span>${t('checkout_pay_btn')} (${formatPrice(totalEur)})</span>
    </button>
    <p style="text-align:center; font-size:0.78rem; color:var(--text-soft); margin-top:10px;">
      ${t('checkout_note')}
    </p>
  `;

  document.getElementById('confirmPayPalBtn').addEventListener('click', () => {
    const email = (document.getElementById('buyerEmail').value || 'lecteur@exemple.com').trim();
    simulatePayPalProcessing(items, totalEur, email);
  });

  openModal('checkoutModal');
}

function simulatePayPalProcessing(items, totalEur, email) {
  const box = document.getElementById('checkoutModalContent');
  box.innerHTML = `
    <div style="text-align:center; padding: 26px 10px;">
      <div class="spinner"></div>
      <h3 class="modal-serif-title">${t('checkout_loading_title')}</h3>
      <p style="color:var(--text-muted); font-size:0.88rem;">${t('checkout_loading_sub')}</p>
    </div>
  `;

  setTimeout(() => {
    const orderId = `NX-${Math.floor(100000 + Math.random() * 899999)}`;
    box.innerHTML = `
      <div style="text-align:center;">
        <div style="width:48px; height:48px; border-radius:50%; background:var(--forest); color:#fff; display:grid; place-items:center; margin:0 auto 14px; font-size:1.35rem; font-weight:700;">✓</div>
        <h3 class="modal-serif-title">${t('checkout_done_title')}</h3>
        <p style="color:var(--text-muted); font-size:0.88rem;">#${orderId} • <strong>${formatPrice(totalEur)}</strong></p>
      </div>

      <div class="download-box">
        <div style="font-size:0.76rem; color:var(--accent); font-weight:700; letter-spacing:0.06em; margin-bottom:6px;">
          ${t('checkout_ready_badge')}
        </div>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px;">
          ${t('checkout_sent_to')} <strong>${escapeHtml(email)}</strong>.
        </p>
        <button type="button" class="btn btn-primary" style="width:100%;" id="downloadPdfBtn">
          ${t('checkout_download_btn')} (.pdf)
        </button>
      </div>
    `;

    document.getElementById('downloadPdfBtn').addEventListener('click', () => {
      downloadSamplePdf(orderId, email, items[0].title.fr);
      showToast('✓ PDF');
    });

    state.cart = [];
    updateCartUI();
  }, 1300);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function downloadSamplePdf(orderId, email, productTitle) {
  const safeAscii = (s) => s.replace(/[^\x20-\x7E]/g, '-').replace(/[()\\]/g, '');
  const lines = [
    'NEXIS EDITIONS - DIGITAL PUBLICATION',
    '------------------------------------------------------------',
    `Order Ref  : #${safeAscii(orderId)}`,
    `Title      : ${safeAscii(productTitle)}`,
    `Licensed to: ${safeAscii(email)}`,
    '------------------------------------------------------------',
    'Thank you for your purchase.',
    'This PDF specimen confirms instant automated file delivery',
    'and personalized buyer licensing after PayPal checkout.',
    '',
    'NEXIS EDITIONS - https://nexiscode.online/'
  ];

  const textOps = lines
    .map((line, i) => `BT /F1 ${i === 0 ? 15 : 11} Tf 50 ${750 - i * 22} Td (${line}) Tj ET`)
    .join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${textOps.length} >>\nstream\n${textOps}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NEXIS-${orderId}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* Language, Theme, Currency */
function applyLanguage(lang) {
  state.lang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) {
      el.innerHTML = I18N[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (I18N[lang][key]) {
      el.placeholder = I18N[lang][key];
    }
  });

  renderProducts();
  updateCartUI();
}

function updateHeroPrices() {
  document.querySelectorAll('[data-price-eur]').forEach((el) => {
    el.textContent = formatPrice(Number(el.dataset.priceEur));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  attachTiltListeners();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === 'light' ? 'dark' : 'light';
  });

  document.getElementById('currencyToggle').addEventListener('click', () => {
    state.currency = state.currency === 'EUR' ? 'USD' : 'EUR';
    document.getElementById('currencyLabel').textContent = state.currency === 'EUR' ? 'EUR €' : 'USD $';
    updateHeroPrices();
    renderProducts();
    updateCartUI();
  });

  document.getElementById('filterBar').addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-tab');
    if (!pill) return;
    document.querySelectorAll('.filter-tab').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    state.filter = pill.dataset.filter;
    renderProducts();
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById('productsGrid').addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    const buyBtn = e.target.closest('[data-buy]');
    const prevBtn = e.target.closest('[data-preview]');
    if (addBtn) addToCart(addBtn.dataset.add);
    if (buyBtn) {
      const p = PRODUCTS.find((item) => item.id === buyBtn.dataset.buy);
      if (p) startCheckout([p]);
    }
    if (prevBtn) openPreviewModal(prevBtn.dataset.preview);
  });

  document.getElementById('openCartBtn').addEventListener('click', () => toggleCartDrawer(true));
  document.getElementById('closeCartBtn').addEventListener('click', () => toggleCartDrawer(false));
  document.getElementById('cartOverlay').addEventListener('click', () => toggleCartDrawer(false));

  document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
    const rmBtn = e.target.closest('[data-remove]');
    if (rmBtn) removeFromCart(rmBtn.dataset.remove);
  });

  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    const fb = document.getElementById('promoFeedback');
    if (code === 'NEXIS20') {
      state.promoApplied = true;
      fb.className = 'promo-feedback ok';
      fb.textContent = 'NEXIS20 (-20%)';
      updateCartUI();
    } else {
      state.promoApplied = false;
      fb.className = 'promo-feedback err';
      fb.textContent = 'Code invalide';
      updateCartUI();
    }
  });

  document.getElementById('heroQuickBuy').addEventListener('click', () => startCheckout([PRODUCTS[5]]));
  document.getElementById('heroFeaturedPreview').addEventListener('click', () => openPreviewModal('bundle-empire'));
  document.getElementById('proceedCheckoutBtn').addEventListener('click', () => startCheckout());

  document.getElementById('openLegalBtn').addEventListener('click', () => openModal('legalModal'));
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.active').forEach((m) => closeModal(m.id));
      toggleCartDrawer(false);
    }
  });

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
});
