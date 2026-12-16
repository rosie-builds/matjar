// Content: Mohamed Ghannem's own apps, built as Flutter, React and PWA projects.
export const DEV = 'Mohamed Ghannem'

export const CATEGORIES = [
  { id: 'Education', glyph: 'cap', bg: '#fff3e0', ink: '#e8710a' },
  { id: 'Business', glyph: 'briefcase', bg: '#e8f0fe', ink: '#1a73e8' },
  { id: 'Finance', glyph: 'card', bg: '#e6f4ea', ink: '#01875f' },
  { id: 'Tools', glyph: 'wrench', bg: '#f3e8fd', ink: '#7c3aed' },
  { id: 'Health', glyph: 'heart', bg: '#e4f7fb', ink: '#00838f' },
  { id: 'Shopping', glyph: 'bag', bg: '#fde7e9', ink: '#d93025' },
  { id: 'Food', glyph: 'utensils', bg: '#fff8e1', ink: '#b06000' },
  { id: 'Games', glyph: 'game', bg: '#fce4ec', ink: '#c2185b' },
  { id: 'Books', glyph: 'book', bg: '#eceff1', ink: '#455a64' },
]

export const APPS = [
  {
    id: 'quran', name: 'Quran', nameAr: 'القرآن', dev: DEV, cat: 'Books',
    rating: 4.9, reviews: '18K', downloads: '50K+', size: '38 MB', version: '2.1.0',
    updated: '12 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: true,
    glyph: 'book', c: ['#12b981', '#01875f'],
    tag: { en: 'Mushaf, six reciters, azkar and a tasbeeh counter. Works fully offline.',
           ar: 'مصحف بست قراءات وأذكار وعداد تسبيح، ويعمل بالكامل بدون إنترنت.' },
    about: {
      en: 'A complete mushaf with page-by-page reading, six reciters for audio playback, search across the whole text, azkar for morning and evening, duas by occasion and a tasbeeh counter that keeps your daily count. Everything ships inside the app, so reading and audio work with no connection.',
      ar: 'مصحف كامل بقراءة صفحة بصفحة، وست قراءات صوتية، وبحث في النص كله، وأذكار الصباح والمساء، وأدعية حسب المناسبة، وعداد تسبيح بيحفظ عدّك اليومي. كل حاجة جوّه التطبيق، فالقراءة والصوت شغالين بدون نت.'
    },
    shots: ['read', 'list', 'audio']
  },
  {
    id: 'lecture-ai', name: 'Lecture AI', nameAr: 'محاضرات AI', dev: 'Nitro Labs', cat: 'Education',
    rating: 4.7, reviews: '4.2K', downloads: '10K+', size: '46 MB', version: '1.4.2',
    updated: '10 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: true, kids: false,
    glyph: 'mic', c: ['#8b5cf6', '#5b21b6'],
    tag: { en: 'Records a lecture, then turns it into notes, summaries and questions.',
           ar: 'يسجل المحاضرة ويحوّلها لمذكرات وملخصات وأسئلة.' },
    about: {
      en: 'Start a recording and Lecture AI keeps listening while you focus on the board. When the lecture ends it produces a transcript, a short summary, key terms and a set of practice questions, in Arabic or English. Recordings and notes stay on the device.',
      ar: 'ابدأ التسجيل وخلّي التطبيق يسمع وإنت مركز في السبورة. بعد المحاضرة بيطلع نص كامل وملخص قصير ومصطلحات مهمة ومجموعة أسئلة تدريب، بالعربي أو الإنجليزي. التسجيلات والمذكرات بتفضل على الجهاز.'
    },
    shots: ['media', 'list', 'chat']
  },
  {
    id: 'masrofi', name: 'Masrofi', nameAr: 'مصروفي', dev: DEV, cat: 'Finance',
    rating: 4.6, reviews: '9.1K', downloads: '50K+', size: '22 MB', version: '3.0.4',
    updated: '8 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'wallet', c: ['#2ec4a6', '#0f766e'],
    tag: { en: 'An expense tracker that shows where the month actually went.',
           ar: 'متتبع مصاريف بيوريك فلوس الشهر راحت فين بالظبط.' },
    about: {
      en: 'Log spending in two taps, sort it into categories you actually use, and watch a monthly budget fill up. Masrofi keeps charts by category and by week, exports everything to a spreadsheet, and works offline with no account.',
      ar: 'سجّل مصاريفك في لمستين، وقسّمها على فئات بتستخدمها فعلًا، وشوف ميزانية الشهر بتتملى. التطبيق بيرسم لك رسوم حسب الفئة وحسب الأسبوع، وبيصدّر كل حاجة لملف، وشغال أوفلاين من غير حساب.'
    },
    shots: ['dash', 'list', 'chart']
  },
  {
    id: 'cashier-pro', name: 'Cashier Pro', nameAr: 'كاشير برو', dev: DEV, cat: 'Business',
    rating: 4.8, reviews: '6.3K', downloads: '10K+', size: '41 MB', version: '2.0.0',
    updated: '9 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'receipt', c: ['#4a90e2', '#1d5fbf'],
    tag: { en: 'A point of sale for small shops: sell, print a receipt, close the day.',
           ar: 'نقطة بيع للمحلات الصغيرة: بيع، اطبع فاتورة، واقفل اليوم.' },
    about: {
      en: 'Cashier Pro runs a till on a phone or a tablet. Scan or tap to add items, take cash or card, print or share the receipt, and close the day with a report of sales, returns and the cash drawer. The catalogue, prices and stock live in a local database.',
      ar: 'كاشير برو بيشغّل كاشير على موبايل أو تابلت. ضيف الأصناف بالمسح أو باللمس، استلم كاش أو كارت، اطبع أو شارك الفاتورة، واقفل اليوم بتقرير للمبيعات والمرتجعات والدرج. الأصناف والأسعار والمخزون كلها في قاعدة بيانات محلية.'
    },
    shots: ['list', 'dash', 'chart']
  },
  {
    id: 'screen-recorder', name: 'Screen Recorder', nameAr: 'تسجيل الشاشة', dev: DEV, cat: 'Tools',
    rating: 4.5, reviews: '24K', downloads: '100K+', size: '34 MB', version: '1.1.0',
    updated: '1 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'record', c: ['#ff6b6b', '#c92a2a'],
    tag: { en: 'Clean screen recording with a floating control and a quick settings tile.',
           ar: 'تسجيل شاشة نضيف بزر عائم وأيقونة في الإعدادات السريعة.' },
    about: {
      en: 'Record the screen with a draggable floating button, start and stop from the quick settings tile, and pick resolution, frame rate and bitrate before you begin. Recordings save straight to the gallery with no watermark and no upsell screens.',
      ar: 'سجّل الشاشة بزرار عائم بتسحبه في أي مكان، وابدأ أو وقّف من الإعدادات السريعة، واختار الدقة ومعدل الإطارات والجودة قبل ما تبدأ. التسجيلات بتتحفظ في المعرض على طول من غير علامة مائية ومن غير شاشات ترقية.'
    },
    shots: ['media', 'dash', 'list']
  },
  {
    id: 'edu-center', name: 'EduCenter', nameAr: 'إدو سنتر', dev: DEV, cat: 'Education',
    rating: 4.4, reviews: '1.8K', downloads: '5K+', size: '52 MB', version: '1.6.1',
    updated: '5 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: true,
    glyph: 'cap', c: ['#f5b544', '#d97706'],
    tag: { en: 'Runs a teaching centre: students, groups, attendance, fees and reports.',
           ar: 'إدارة سنتر تعليمي: طلبة، مجموعات، حضور، مصاريف وتقارير.' },
    about: {
      en: 'EduCenter is the admin side of a teaching centre. Add students and groups, mark attendance, record monthly fees and print a receipt, follow each student across the term, and export the whole term to a report. Bilingual Arabic and English interface.',
      ar: 'إدو سنتر هو الجزء الإداري للسنتر. ضيف الطلبة والمجموعات، سجّل الحضور، احسب المصاريف الشهرية واطبع إيصال، تابع كل طالب على مدار الترم، وصدّر الترم كله في تقرير. واجهة عربي وإنجليزي.'
    },
    shots: ['dash', 'list', 'chart']
  },
  {
    id: 'care-clinic', name: 'CareClinic', nameAr: 'كير كلينيك', dev: DEV, cat: 'Health',
    rating: 4.3, reviews: '1.1K', downloads: '5K+', size: '48 MB', version: '1.2.3',
    updated: '2 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'stethoscope', c: ['#22d3ee', '#0e7490'],
    tag: { en: 'Clinic desk: appointments, patient files, prescriptions and invoices.',
           ar: 'استقبال العيادة: مواعيد، ملفات مرضى، روشتات وفواتير.' },
    about: {
      en: 'CareClinic keeps a clinic day in order. Book and reorder appointments, open a patient file with history and notes, write a prescription from a saved list of medicines, and issue an invoice at the end of the visit.',
      ar: 'كير كلينيك بينظّم يوم العيادة. احجز المواعيد ورتّبها، افتح ملف المريض بتاريخه وملاحظاته، اكتب روشتة من قائمة أدوية محفوظة، وطلّع فاتورة في آخر الزيارة.'
    },
    shots: ['list', 'dash', 'read']
  },
  {
    id: 'mall-pos', name: 'MallPOS', nameAr: 'مال بوس', dev: DEV, cat: 'Business',
    rating: 4.2, reviews: '840', downloads: '1K+', size: '55 MB', version: '1.0.9',
    updated: '28 Nov 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'cart', c: ['#64748b', '#334155'],
    tag: { en: 'Multi-counter point of sale with stock and shift reports.',
           ar: 'نقطة بيع لأكثر من كاشير مع مخزون وتقارير ورديات.' },
    about: {
      en: 'MallPOS handles more than one counter at a time. Every cashier signs in, sales roll up into one stock figure, and shift reports show who sold what and what is left on the shelf at the end of the day.',
      ar: 'مال بوس بيشغّل أكثر من كاشير في نفس الوقت. كل كاشير بيدخل بحسابه، والمبيعات بتتجمع في مخزون واحد، وتقارير الوردية بتوضح مين باع إيه وإيه اللي فاضل على الرف آخر اليوم.'
    },
    shots: ['list', 'chart', 'dash']
  },
  {
    id: 'medi-plus', name: 'MediPlus', nameAr: 'ميدي بلس', dev: DEV, cat: 'Health',
    rating: 4.4, reviews: '1.3K', downloads: '5K+', size: '47 MB', version: '1.3.0',
    updated: '30 Nov 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'pill', c: ['#34d399', '#047857'],
    tag: { en: 'Pharmacy counter: stock, expiry dates, prescriptions and daily sales.',
           ar: 'كاشير صيدلية: مخزون، تواريخ انتهاء، روشتات ومبيعات يومية.' },
    about: {
      en: 'MediPlus keeps a pharmacy shelf honest. Search a medicine, see stock and the nearest expiry date, sell against a prescription, and get a warning before anything on the shelf runs out or expires.',
      ar: 'ميدي بلس بيخلّي رف الصيدلية منظّم. ابحث عن دواء، شوف المخزون وأقرب تاريخ انتهاء، بِع بروشتة، وخد تنبيه قبل ما حاجة تخلص أو تنتهي صلاحيتها.'
    },
    shots: ['list', 'dash', 'read']
  },
  {
    id: 'service-center', name: 'ServiceCenter', nameAr: 'خدمة العملاء', dev: DEV, cat: 'Business',
    rating: 4.1, reviews: '520', downloads: '1K+', size: '44 MB', version: '1.0.6',
    updated: '27 Nov 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'wrench', c: ['#818cf8', '#4338ca'],
    tag: { en: 'Repair tickets from intake to handover, with parts and labour cost.',
           ar: 'تذاكر صيانة من الاستلام للتسليم، مع تكلفة قطع ومصنعية.' },
    about: {
      en: 'Log a device in, describe the fault, and follow the ticket through diagnosis, waiting for parts and ready for pickup. Each ticket keeps its parts, labour and total, and the customer gets a clear handover slip.',
      ar: 'سجّل الجهاز، اوصف العطل، وتابع التذكرة من التشخيص لانتظار قطع الغيار لحد ما تبقى جاهزة للتسليم. كل تذكرة فيها القطع والمصنعية والإجمالي، والعميل بياخد إيصال تسليم واضح.'
    },
    shots: ['list', 'dash', 'chart']
  },
  {
    id: 'hr-desk', name: 'HR Desk', nameAr: 'إتش آر ديسك', dev: DEV, cat: 'Business',
    rating: 4.2, reviews: '780', downloads: '1K+', size: '39 MB', version: '1.1.2',
    updated: '29 Nov 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'users', c: ['#a78bfa', '#6d28d9'],
    tag: { en: 'Employee records, attendance, leave and payroll in one place.',
           ar: 'ملفات الموظفين والحضور والإجازات والمرتبات في مكان واحد.' },
    about: {
      en: 'HR Desk holds the employee file: contract dates, salary, attendance, leave balance and the documents attached to each person. Month end produces a payroll sheet you can export.',
      ar: 'إتش آر ديسك بيحفظ ملف الموظف: تواريخ العقد، المرتب، الحضور، رصيد الإجازات والمستندات المرفقة لكل شخص. آخر الشهر بيطلع لك كشف مرتبات تقدر تصدّره.'
    },
    shots: ['list', 'dash', 'chart']
  },
  {
    id: 'secure-shop', name: 'SecureShop', nameAr: 'سيكيور شوب', dev: DEV, cat: 'Shopping',
    rating: 4.6, reviews: '2.4K', downloads: '10K+', size: '18 MB', version: '1.0.4',
    updated: '8 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'shield', c: ['#38bdf8', '#0369a1'],
    tag: { en: 'A security camera store: 26 products, nine categories, working cart.',
           ar: 'متجر كاميرات مراقبة: ٢٦ منتج في ٩ أقسام وسلة شغالة.' },
    about: {
      en: 'SecureShop sells indoor and outdoor cameras, PTZ, 4G and solar models, drones, monitors, smart locks, alarms and video doorbells. Filter by category, compare specs, add to the cart and check out through a demo flow. Works offline once loaded.',
      ar: 'سيكيور شوب بيبيع كاميرات داخلية وخارجية و PTZ وكاميرات 4G وشمسية، ودرون وشاشات وأقفال ذكية وإنذارات وجرس فيديو. فلتر بالأقسام، قارن المواصفات، ضيف للسلة وكمّل شراء في مسار تجريبي. شغال أوفلاين بعد أول تحميل.'
    },
    shots: ['media', 'list', 'dash']
  },
  {
    id: 'quick-eats', name: 'QuickEats', nameAr: 'كويك إيتس', dev: DEV, cat: 'Food',
    rating: 4.5, reviews: '7.2K', downloads: '50K+', size: '16 MB', version: '1.2.0',
    updated: '1 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: true,
    glyph: 'utensils', c: ['#fb923c', '#c2410c'],
    tag: { en: 'Food delivery storefront with a live cart and a fast checkout.',
           ar: 'متجر توصيل أكل بسلة مباشرة وشراء سريع.' },
    about: {
      en: 'Browse restaurants, open a menu, add items with extras, and follow the cart total to checkout. QuickEats is a storefront template built as an installable app: it opens instantly, keeps the cart between sessions and works on a slow connection.',
      ar: 'اتصفح المطاعم، افتح المنيو، ضيف الأصناف بالإضافات، وتابع إجمالي السلة لحد الشراء. كويك إيتس قالب متجر متبني كتطبيق قابل للتثبيت: بيفتح في لحظة، بيحفظ السلة بين الجلسات، وبيشتغل على نت ضعيف.'
    },
    shots: ['media', 'list', 'dash']
  },
  {
    id: 'home-tools', name: 'HomeTools', nameAr: 'أدوات المنزل', dev: DEV, cat: 'Shopping',
    rating: 4.3, reviews: '2.1K', downloads: '10K+', size: '15 MB', version: '2.0.1',
    updated: '3 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: true,
    glyph: 'tools', c: ['#0ea5a4', '#0f766e'],
    tag: { en: 'Home tools and hardware, with a cart, favourites and orders.',
           ar: 'أدوات ومستلزمات منزلية، بسلة ومفضلة وطلبات.' },
    about: {
      en: 'HomeTools is a shop for tools and hardware around the house. Seventeen screens cover categories, product pages with specifications, a cart with quantities, favourites, shipping details and an order history that survives a restart.',
      ar: 'هوم تولز متجر لأدوات ومستلزمات البيت. سبعتاشر شاشة بتغطي الأقسام وصفحات المنتجات بمواصفاتها، وسلة بالكميات، ومفضلة، وبيانات شحن، وسجل طلبات بيفضل موجود بعد ما تقفل التطبيق.'
    },
    shots: ['media', 'list', 'dash']
  },
  {
    id: 'qutn', name: 'QUTN', nameAr: 'قُطن', dev: DEV, cat: 'Shopping',
    rating: 4.7, reviews: '3.3K', downloads: '10K+', size: '21 MB', version: '1.1.0',
    updated: '15 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: true,
    glyph: 'sofa', c: ['#d6a06a', '#8a5a2b'],
    tag: { en: 'Egyptian cotton home store: bedding, towels and a real checkout.',
           ar: 'متجر قطن مصري: مفروشات وفوط وشراء كامل.' },
    about: {
      en: 'QUTN sells Egyptian cotton bedding and towels. The catalogue is stored in a local database, so filtering and search work offline, and the cart, checkout and order history run end to end without a server.',
      ar: 'قُطن بيبيع مفروشات وفوط من القطن المصري. الكتالوج محفوظ في قاعدة بيانات محلية، فالفلاتر والبحث شغالين أوفلاين، والسلة والشراء وسجل الطلبات شغالين من الأول للآخر من غير سيرفر.'
    },
    shots: ['media', 'list', 'dash']
  },
  {
    id: 'bahr', name: 'BAHR', nameAr: 'بحر', dev: DEV, cat: 'Food',
    rating: 4.6, reviews: '2.9K', downloads: '10K+', size: '19 MB', version: '1.0.3',
    updated: '15 Dec 2026', age: 'Everyone', price: 0, ads: false, iap: false, kids: false,
    glyph: 'fish', c: ['#38bdf8', '#1e40af'],
    tag: { en: 'Fresh seafood store, priced by the kilo, delivered the same day.',
           ar: 'متجر أسماك طازة بالكيلو، والتوصيل في نفس اليوم.' },
    about: {
      en: 'BAHR lists the day catch with a price per kilo, cleaning options and same-day delivery slots. Arabic and English, light and dark, and a cart that keeps its contents when you close the app.',
      ar: 'بحر بيعرض صيد اليوم بسعر الكيلو، وخيارات التنظيف، ومواعيد توصيل في نفس اليوم. عربي وإنجليزي، فاتح وغامق، وسلة بتحفظ محتواها لما تقفل التطبيق.'
    },
    shots: ['media', 'list', 'dash']
  },
  {
    id: 'oni-drop', name: 'ONI DROP', nameAr: 'أوني دروب', dev: DEV, cat: 'Shopping',
    rating: 4.4, reviews: '1.6K', downloads: '5K+', size: '17 MB', version: '1.0.2',
    updated: '4 Dec 2026', age: 'Teen', price: 0, ads: false, iap: false, kids: false,
    glyph: 'droplet', c: ['#1f2937', '#0b1220'],
    tag: { en: 'A streetwear drop store, configurable from one config file.',
           ar: 'متجر دروبات ستريت وير، بيتظبط من ملف إعدادات واحد.' },
    about: {
      en: 'ONI DROP is a ready store template: home, shop with filters, product, cart, checkout, order confirmation, favourites and profile. Colours, products, currency and copy all come from one config file, so it can be re-skinned for another shop in minutes.',
      ar: 'أوني دروب قالب متجر جاهز: رئيسية، متجر بفلاتر، صفحة منتج، سلة، شراء، تأكيد طلب، مفضلة وبروفايل. الألوان والمنتجات والعملة والكلام كله من ملف إعدادات واحد، فتقدر تغيّر شكل المتجر لمحل تاني في دقايق.'
    },
    shots: ['media', 'list', 'dash']
  },
  {
    id: 'tentacle-brawl', name: 'Tentacle Brawl', nameAr: 'تنتاكل برول', dev: 'Nitro Studio', cat: 'Games',
    rating: 4.5, reviews: '11K', downloads: '50K+', size: '88 MB', version: '1.3.0',
    updated: '6 Dec 2026', age: 'Everyone 10+', price: 0, ads: true, iap: true, kids: true,
    glyph: 'game', c: ['#ff6b8b', '#c026d3'],
    tag: { en: 'A 2D fighter built on Flame. Eight fighters, one arena, no paywall.',
           ar: 'لعبة قتال ثنائية الأبعاد على Flame. تمانية مقاتلين وأريللا واحدة من غير جدار دفع.' },
    about: {
      en: 'Tentacle Brawl is a hand-animated 2D fighter. Eight characters, each with a short combo set, fight across one arena that reacts to hits. Single player against the AI, or two players on the same phone. No energy timers, no locked characters.',
      ar: 'تنتاكل برول لعبة قتال ثنائية الأبعاد برسوم يدوية. تمانية شخصيات، كل واحدة ليها كومبو قصير، والعراك في أريللا بتتفاعل مع الضربات. لاعب واحد ضد الذكاء الاصطناعي أو لاعبين على نفس الموبايل. من غير طاقة ومن غير شخصيات مقفولة.'
    },
    shots: ['game', 'list', 'media']
  },
  {
    id: 'knife-party', name: 'Knife Party', nameAr: 'نايف بارتي', dev: 'Nitro Studio', cat: 'Games',
    rating: 4.2, reviews: '6.4K', downloads: '10K+', size: '62 MB', version: '1.0.7',
    updated: '30 Nov 2026', age: 'Teen', price: 0, ads: true, iap: false, kids: false,
    glyph: 'target', c: ['#f59e0b', '#b91c1c'],
    tag: { en: 'A knife throwing game with your own photos as targets.',
           ar: 'لعبة رمي سكاكين بتستخدم صورك أنت كأهداف.' },
    about: {
      en: 'Knife Party is a timing game. Tap to throw, hit the spinning target without touching a knife already in it, and clear each level before the timer runs out. You can put your own photos on the targets.',
      ar: 'نايف بارتي لعبة توقيت. دوس ترمي، وخلي السكينة تخش الهدف الداير من غير ما تلمس سكينة قديمة، وخلّص كل مستوى قبل ما الوقت يخلص. وتقدر تحط صورك أنت على الأهداف.'
    },
    shots: ['game', 'media', 'list']
  }
]

export const PROMOS = [
  {
    kick: { en: 'Made here', ar: 'من هنا' },
    title: { en: 'Nineteen apps.\nOne person built them.', ar: 'تسعتاشر تطبيق.\nشخص واحد بناهم.' },
    body: { en: 'Every app here is his own work: Flutter, React, offline PWAs.', ar: 'كل تطبيق هنا من شغله: Flutter وReact وويب أوفلاين.' },
    cta: { en: 'See all', ar: 'شوف الكل' },
    bg: 'linear-gradient(135deg,#0b7a5a 0%,#0f9d6e 55%,#0a6b52 100%)',
    action: 'foryou'
  },
  {
    kick: { en: 'New', ar: 'جديد' },
    title: { en: 'QUTN\nEgyptian cotton', ar: 'قُطن\nقطن مصري' },
    body: { en: 'A full store with a real cart and same-day orders.', ar: 'متجر كامل بسلة حقيقية وطلبات في نفس اليوم.' },
    cta: { en: 'Open', ar: 'افتح' },
    bg: 'linear-gradient(135deg,#b07a44,#7a4b1f)',
    action: 'qutn'
  },
  {
    kick: { en: 'Games', ar: 'ألعاب' },
    title: { en: 'Tentacle Brawl\nv1.3 is out', ar: 'تنتاكل برول\nالإصدار ١.٣ نزل' },
    body: { en: 'Two new fighters, one arena, one-time install.', ar: 'مقاتلين جداد وأريللا جديدة وتحميل مرة واحدة.' },
    cta: { en: 'Get it', ar: 'حمّله' },
    bg: 'linear-gradient(135deg,#ff6b8b,#7c3aed)',
    action: 'tentacle-brawl'
  }
]
