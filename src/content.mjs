// All words on the website. Every string is [English, Arabic]; the build fails if either is missing.

export const site = {
  url: 'https://yusuf-mohamed0.github.io/yusuf-soft/',
  linkedin: 'https://www.linkedin.com/in/yusuf-mohamed0',
  github: 'https://github.com/yusuf-mohamed0',
  // Fill these in to show "Send by email" and "Send on WhatsApp" on the start page.
  email: '',
  whatsapp: '', // digits only, with country code
};

export const nav = [
  ['work/', ['Work', 'أعمالنا']],
  ['services/', ['Services', 'خدماتنا']],
  ['approach/', ['How we work', 'كيف نعمل']],
  ['about/', ['About', 'من نحن']],
];

export const services = [
  {
    id: 'websites', art: 'window',
    name: ['Websites and booking', 'المواقع والحجز'],
    line: ['Sites that explain what you do and let people act on it.', 'مواقع تشرح ما تقدّمه وتتيح للزائر أن يتصرّف فورًا.'],
    body: ['For companies whose customers decide online. We write the structure, design the screens and build the full path from first visit to confirmed booking or enquiry.', 'للشركات التي يتخذ عملاؤها القرار عبر الإنترنت. نكتب البنية ونصمّم الشاشات ونبني المسار كاملًا من أول زيارة حتى تأكيد الحجز أو الاستفسار.'],
    get: [
      ['Page structure and copy in English and Arabic', 'بنية الصفحات ونصوصها بالعربية والإنجليزية'],
      ['Design for phone and desktop', 'تصميم للهاتف والكمبيوتر'],
      ['Booking, enquiry and payment steps', 'خطوات الحجز والاستفسار والدفع'],
      ['Search setup and speed checks', 'تهيئة محركات البحث وفحص السرعة'],
    ],
    proof: 'skydive-pharaohs',
  },
  {
    id: 'automation', art: 'rocket',
    name: ['Automation and reporting', 'الأتمتة والتقارير'],
    line: ['Recurring work that runs on schedule without anyone copying numbers.', 'عمل متكرر يسير في موعده دون أن ينقل أحد الأرقام يدويًا.'],
    body: ['For teams that rebuild the same report or move the same data every week. We connect the sources, check the figures and deliver a finished document on the day it is due.', 'للفرق التي تعيد بناء التقرير نفسه أو تنقل البيانات نفسها كل أسبوع. نربط المصادر ونراجع الأرقام ونسلّم مستندًا جاهزًا في موعده.'],
    get: [
      ['Connections to the tools you already use', 'ربط بالأدوات التي تستخدمها بالفعل'],
      ['Checks that stop a report when data is missing', 'فحوص توقف التقرير إذا نقصت البيانات'],
      ['Branded PDF, Excel or dashboard output', 'مخرجات PDF أو Excel أو لوحة متابعة بهويتك'],
      ['A runbook your team can follow', 'دليل تشغيل يستطيع فريقك اتباعه'],
    ],
    proof: 'ads-reporting',
  },
  {
    id: 'ai', art: 'bulb',
    name: ['AI tools', 'أدوات الذكاء الاصطناعي'],
    line: ['Assistants and content tools with a clear job and a person in charge.', 'مساعدات وأدوات محتوى لها مهمة واضحة وشخص مسؤول عنها.'],
    body: ['For work that involves reading, sorting or drafting. We start with one task, measure whether the tool does it well, and keep a person on every decision that matters.', 'للأعمال التي تتطلب القراءة أو الفرز أو الصياغة. نبدأ بمهمة واحدة ونقيس جودة أداء الأداة لها، ونُبقي إنسانًا على كل قرار مهم.'],
    get: [
      ['One task defined, with examples of good and bad results', 'مهمة واحدة محددة مع أمثلة للنتائج الجيدة والسيئة'],
      ['A working tool inside your own system', 'أداة عاملة داخل نظامك'],
      ['Tests you can repeat when the model changes', 'اختبارات يمكنك تكرارها عند تغيّر النموذج'],
      ['Running-cost estimate before launch', 'تقدير تكلفة التشغيل قبل الإطلاق'],
    ],
    proof: 'myfinance',
  },
  {
    id: 'systems', art: 'laptop',
    name: ['Business systems', 'أنظمة الأعمال'],
    line: ['Bookings, customers, payments and stock in one place, on Odoo or custom built.', 'الحجوزات والعملاء والمدفوعات والمخزون في مكان واحد، على Odoo أو بتطوير خاص.'],
    body: ['For companies running on spreadsheets and chat messages. We map how the work really moves, then set up Odoo where it fits and write custom software where it does not.', 'للشركات التي تُدار بالجداول ورسائل المحادثات. نرسم حركة العمل الفعلية ثم نجهّز Odoo حيث يناسب ونكتب برنامجًا خاصًا حيث لا يناسب.'],
    get: [
      ['A map of your current process', 'خريطة لسير العمل الحالي'],
      ['Odoo setup or a custom system', 'تجهيز Odoo أو نظام خاص'],
      ['Data moved across and checked', 'نقل البيانات ومراجعتها'],
      ['Training and written guides', 'تدريب وأدلة مكتوبة'],
    ],
    proof: 'razways',
  },
];

const AGENCY = ['Built by our founder, Yusuf Mohamed, as part of agency work', 'من تنفيذ مؤسسنا يوسف محمد ضمن العمل في وكالة'];

export const projects = [
  {
    id: 'skydive-pharaohs', color: '#FDBE14',
    name: ['Skydive Pharaohs', 'سكاي دايف فراعنة'],
    title: ['A skydive booking that feels like the jump', 'حجز قفزة يشبه القفزة نفسها'],
    line: ['Eight full-screen steps from choosing a flight to a confirmed place.', 'ثماني خطوات بملء الشاشة من اختيار الرحلة حتى تأكيد المكان.'],
    status: ['Design preview, bookings are simulated', 'معاينة تصميم والحجوزات فيها تجريبية'],
    year: '2026', credit: AGENCY,
    tech: ['HTML, CSS, JavaScript', 'HTML وCSS وJavaScript'],
    link: 'https://yusuf-mohamed0.github.io/skydive-pharaohs-preview/', linkText: ['Open the preview', 'افتح المعاينة'],
    problem: ['Booking a jump involves a flight type, a drop zone, a date, the people jumping, camera options and payment. On one long form that is a lot to face, especially for a first-time jumper on a phone.', 'حجز القفزة يشمل نوع الرحلة وموقع القفز والتاريخ والمشاركين وخيارات التصوير والدفع. في نموذج واحد طويل يصبح ذلك كثيرًا، خصوصًا لمن يقفز أول مرة ويحجز من هاتفه.'],
    did: [
      ['Gave each decision its own full screen, with progress always visible.', 'خصصنا لكل قرار شاشة كاملة مع إظهار التقدّم دائمًا.'],
      ['Put the facts a nervous first-timer needs beside each choice, taken from the client’s own FAQ.', 'وضعنا بجوار كل اختيار المعلومات التي يحتاجها من يقفز أول مرة، من الأسئلة الشائعة لدى العميل.'],
      ['Built English and Arabic together, with a full right-to-left layout.', 'بنينا العربية والإنجليزية معًا مع تخطيط كامل من اليمين لليسار.'],
      ['Labelled the preview clearly so nobody mistakes it for a live booking.', 'وضّحنا أن الصفحة معاينة حتى لا يظنها أحد حجزًا حقيقيًا.'],
    ],
    result: ['A working preview of the complete booking path, in both languages, that runs in any modern browser.', 'معاينة عاملة لمسار الحجز كاملًا باللغتين تعمل في أي متصفح حديث.'],
    desk: ['skydive-1', 'skydive-2'], phones: ['skydive-phone'],
    alt: [['Skydive Pharaohs opening screen with the headline Flight to memory', 'شاشة البداية لسكاي دايف فراعنة'], ['Step two, choosing between four kinds of flight', 'الخطوة الثانية لاختيار نوع الرحلة من أربعة أنواع'], ['The opening screen on a phone', 'شاشة البداية على الهاتف']],
  },
  {
    id: 'razways', color: '#ECECEA',
    name: ['RazWays', 'رازوايز'],
    title: ['A retreat site that answers questions before asking for money', 'موقع رحلات يجيب عن الأسئلة قبل أن يطلب الدفع'],
    line: ['Fifteen pages in English and fifteen in Arabic for a hosted travel brand.', 'خمس عشرة صفحة بالإنجليزية ومثلها بالعربية لعلامة رحلات مُستضافة.'],
    status: ['Client design preview', 'معاينة تصميم للعميل'],
    year: '2026', credit: AGENCY,
    tech: ['HTML, CSS, JavaScript, planned for Odoo', 'HTML وCSS وJavaScript مع تخطيط للتنفيذ على Odoo'],
    link: 'https://yusuf-mohamed0.github.io/razways-preview/', linkText: ['Open the preview', 'افتح المعاينة'],
    problem: ['A week-long retreat is a personal purchase. People want to know who is hosting, who else is coming and whether it suits them before they look at a price.', 'رحلة تمتد أسبوعًا قرار شخصي. يريد الناس معرفة من يستضيفهم ومن سيشاركهم وهل تناسبهم الرحلة قبل النظر إلى السعر.'],
    did: [
      ['Put dates, group size, hosts and starting price directly under the opening.', 'وضعنا التواريخ وحجم المجموعة والمضيفين وسعر البداية بعد الافتتاحية مباشرة.'],
      ['Wrote a section telling some visitors to talk to the team first instead of booking.', 'كتبنا قسمًا يدعو بعض الزوار إلى التحدث مع الفريق أولًا بدلًا من الحجز.'],
      ['Designed the booking path from tickets to status, including the refund pages.', 'صمّمنا مسار الحجز من التذاكر حتى المتابعة، بما في ذلك صفحات الاسترداد.'],
      ['Gave Arabic its own typefaces and a mirrored layout.', 'اخترنا للعربية خطوطها الخاصة وتخطيطًا معكوسًا.'],
    ],
    result: ['A thirty-page bilingual prototype with a design system, ready to be reviewed before development.', 'نموذج من ثلاثين صفحة بلغتين مع نظام تصميم، جاهز للمراجعة قبل التطوير.'],
    desk: ['razways-1', 'razways-2'], phones: ['razways-phone-en', 'razways-phone-ar'],
    alt: [['RazWays home page introducing the retreat', 'صفحة رازوايز الرئيسية وتعريف الرحلة'], ['The private journey enquiry page', 'صفحة طلب رحلة خاصة'], ['The enquiry page in English on a phone', 'صفحة الطلب بالإنجليزية على الهاتف'], ['The enquiry page in Arabic on a phone', 'صفحة الطلب بالعربية على الهاتف']],
  },
  {
    id: 'ads-reporting', color: '#141212',
    name: ['Ads reporting', 'تقارير الإعلانات'],
    title: ['Monthly client reports that build themselves', 'تقارير شهرية للعملاء تُبنى تلقائيًا'],
    line: ['Collects advertising results on the first of the month and emails a finished 17-page PDF.', 'يجمع نتائج الإعلانات في أول الشهر ويرسل ملف PDF جاهزًا من 17 صفحة.'],
    status: ['Internal tool', 'أداة داخلية'],
    year: '2026', credit: AGENCY,
    tech: ['Python, Jinja, SQLite, Meta Marketing API', 'Python وJinja وSQLite وMeta Marketing API'],
    problem: ['An agency reports to each client every month. By hand, that means opening each account, copying numbers and laying out the same document again.', 'ترسل الوكالة تقريرًا لكل عميل شهريًا. يدويًا يعني ذلك فتح كل حساب ونسخ الأرقام وتنسيق المستند نفسه من جديد.'],
    did: [
      ['Connected campaign, page and Instagram results from Meta.', 'ربطنا نتائج الحملات والصفحات وإنستغرام من Meta.'],
      ['Stored each month locally so results can be compared and rechecked.', 'حفظنا كل شهر محليًا لتسهيل المقارنة والمراجعة.'],
      ['Kept budgets and recommendations as notes a person writes.', 'أبقينا الميزانيات والتوصيات ملاحظات يكتبها إنسان.'],
      ['Scheduled the run for nine in the morning, Cairo time, on the first of the month.', 'جدولنا التشغيل في التاسعة صباحًا بتوقيت القاهرة أول كل شهر.'],
    ],
    result: ['The scheduled run produces a branded report for each client and a combined one for the agency.', 'ينتج التشغيل المجدول تقريرًا بهوية الوكالة لكل عميل وتقريرًا مجمّعًا لها.'],
    diagram: true, desk: [], phones: [], alt: [],
  },
  {
    id: 'myfinance', color: '#FDBE14',
    name: ['MyFinance', 'MyFinance'],
    title: ['A budget that reads your bank messages', 'ميزانية تقرأ رسائل البنك'],
    line: ['A private money dashboard that runs on your own computer.', 'لوحة مالية خاصة تعمل على جهازك أنت.'],
    status: ['Open source, MIT licence', 'مفتوح المصدر برخصة MIT'],
    year: '2026', credit: ['Built by our founder, Yusuf Mohamed', 'من تنفيذ مؤسسنا يوسف محمد'],
    tech: ['Python, HTML, JavaScript', 'Python وHTML وJavaScript'],
    link: 'https://github.com/yusuf-mohamed0/myfinance', linkText: ['See the code', 'شاهد الكود'],
    problem: ['Bank text messages already hold a full record of spending, but few people read them back, and handing that history to someone else’s server is a lot to ask.', 'رسائل البنك تحمل سجلًا كاملًا للإنفاق، لكن قليلين يعودون إليها، وتسليم هذا السجل إلى خادم شخص آخر طلب كبير.'],
    did: [
      ['Wrote a reader for Arabic bank messages that sorts each transaction.', 'كتبنا قارئًا لرسائل البنوك العربية يصنّف كل عملية.'],
      ['Turned income into a monthly plan in exact pounds, with a weekly limit.', 'حوّلنا الدخل إلى خطة شهرية بالجنيه مع حد أسبوعي.'],
      ['Kept the data on the owner’s computer unless they choose to publish it.', 'أبقينا البيانات على جهاز صاحبها ما لم يختر نشرها.'],
      ['Added a script that checks the whole system after a build.', 'أضفنا برنامجًا يفحص النظام كله بعد البناء.'],
    ],
    result: ['A complete Arabic dashboard, Excel workbook and monthly plan from a single text file. The screens here use sample data.', 'لوحة عربية كاملة وملف Excel وخطة شهرية من ملف نصي واحد. الشاشات هنا ببيانات تجريبية.'],
    desk: ['myfinance-1'], phones: ['myfinance-phone-1', 'myfinance-phone-2'],
    alt: [['MyFinance dashboard with this week’s remaining budget', 'لوحة MyFinance وفيها المتبقي من ميزانية الأسبوع'], ['The dashboard on a phone', 'اللوحة على الهاتف'], ['Accounts and savings on a phone', 'الحسابات والادخار على الهاتف']],
  },
];

export const steps = [
  { id: 'understand', art: 'scribble', name: ['Understand', 'نفهم'], body: ['You tell us what is slow, missing or broken. We ask until we can describe the problem back to you in a paragraph you agree with.', 'تخبرنا بما هو بطيء أو ناقص أو معطّل. نسأل حتى نستطيع وصف المشكلة لك في فقرة توافق عليها.'], out: ['A one-page brief', 'ملخّص من صفحة واحدة'] },
  { id: 'plan', art: 'bulb', name: ['Plan', 'نخطط'], body: ['We write down what will be built, what will not, the price and the dates. Work starts after you approve it in writing.', 'نكتب ما سيُبنى وما لن يُبنى والسعر والمواعيد. يبدأ العمل بعد موافقتك كتابةً.'], out: ['A proposal with a fixed scope', 'عرض بنطاق محدد'] },
  { id: 'build', art: 'window', name: ['Build', 'نبني'], body: ['You get a private link early and watch it grow. Changes to the plan are priced before they are made, so you always know the cost first.', 'تحصل على رابط خاص مبكرًا وتتابع البناء. أي تغيير في الخطة يُسعَّر قبل تنفيذه حتى تعرف التكلفة أولًا.'], out: ['A preview you can open any time', 'معاينة تفتحها في أي وقت'] },
  { id: 'check', art: 'face', name: ['Check', 'نفحص'], body: ['We test every page and flow on phone and desktop, by keyboard, in every language you asked for, and with wrong input.', 'نختبر كل صفحة ومسار على الهاتف والكمبيوتر وبلوحة المفاتيح وبكل لغة طلبتها ومع المدخلات الخاطئة.'], out: ['A completed checklist', 'قائمة فحص مكتملة'] },
  { id: 'handover', art: 'rocket', name: ['Hand over', 'نسلّم'], body: ['The code, accounts and written guides move to you. After final payment it is yours, and another developer could take it from there.', 'ينتقل إليك الكود والحسابات والأدلة المكتوبة. بعد السداد النهائي يصبح ملكك ويستطيع أي مطوّر آخر أن يكمل منه.'], out: ['Everything in your name', 'كل شيء باسمك'] },
];
