// All words on the website. Every string is [English, Arabic]; the build fails if either is missing.

export const site = {
  // The one place that holds our address. After changing it run npm run build; it reaches the emails, the studio and the search files too (src/move.mjs moves the old address).
  url: 'https://yusuf-mohamed0.github.io/yusuf-soft/',
  linkedin: 'https://www.linkedin.com/in/yusuf-mohamed0',
  github: 'https://github.com/yusuf-mohamed0',
  // Shown in the footer and the closing section, and the one way to write to us.
  email: 'yusufmoahmed42@gmail.com',
  phone: '201039191542', // digits only, with country code. Shown as a number; people write to us by email
  // The booking server in the owner's Google account (backend/booking/README.md). Empty: a call is asked for by email instead.
  booking: '',
};

// The second music (src/music.py): recorded guitar, piano and double bass. false takes every sound off the site.
export const MUSIC = true;
export const nav = [
  ['services/', ['Services', 'خدماتنا']],
  ['work/', ['Our work', 'شارع أعمالنا']],
  ['try/', ['Design yours', 'جرّب موقعك']],
  ['approach/', ['How we work', 'كيف نعمل']],
  ['about/', ['About', 'من نحن']],
];

// Each service has a working sample on the services page (see src/pages.mjs and src/demos.js). `near` lists buildings on the street.
export const services = [
  { id: 'stores', name: ['Online stores', 'المتاجر الإلكترونية'], near: ['alamein', 'flaunt', 'alma'],
    line: ['Shops people can finish buying from, on a phone, in Arabic or English.', 'متاجر يكمل فيها الناس الشراء من الهاتف بالعربية أو الإنجليزية.'],
    body: ['We build on Shopify or WooCommerce, whichever your team can run without calling us. Try this one: buy something and watch what happens on both sides of the counter.', 'نبني على Shopify أو WooCommerce، أيهما يستطيع فريقك إدارته دون الرجوع إلينا. جرّب هذا المتجر: اشترِ شيئًا وشاهد ما يحدث على جانبي الكاونتر.'] },
  { id: 'websites', name: ['Company websites', 'مواقع الشركات'], near: ['sakkary1958', 'hoffen', 'cxperts'],
    line: ['Sites that turn a visitor into a request on the right desk.', 'مواقع تحوّل الزائر إلى طلب على المكتب الصحيح.'],
    body: ['A company site has one job after explaining who you are: getting the question to the person who can answer it. Send a pretend request and see where it lands.', 'بعد التعريف بالشركة يبقى للموقع مهمة واحدة: أن يصل السؤال إلى من يملك الإجابة. أرسل طلبًا تجريبيًا وشاهد أين يصل.'] },
  { id: 'booking', name: ['Booking and courses', 'الحجز والدورات'], near: ['razways', 'edugistics', 'nouran'],
    line: ['Calendars, seats and enrolment that cannot be sold twice.', 'مواعيد ومقاعد وتسجيل لا يُباع مرتين.'],
    body: ['For clinics, schools, trips and coaches. Take a seat below, then try to take the last one twice.', 'للعيادات والمدارس والرحلات والمدربين. احجز مقعدًا بالأسفل ثم حاول حجز المقعد الأخير مرتين.'] },
  { id: 'systems', name: ['Systems and automation', 'الأنظمة والأتمتة'], near: ['ads-reporting', 'myfinance', 'csog'],
    line: ['Odoo, reports and AI tools that take the copying out of the week.', 'أودو وتقارير وأدوات ذكاء اصطناعي توفّر عليك النقل اليدوي كل أسبوع.'],
    body: ['We look for the task someone repeats every week and make it run by itself, with a person still in charge of decisions. Put in your own numbers to see what that task costs today.', 'نبحث عن المهمة التي يكررها شخص كل أسبوع ونجعلها تسير وحدها، وتبقى القرارات لإنسان. اكتب أرقامك لترى كم تكلفك هذه المهمة اليوم.'] },
  { id: 'care', name: ['Care and search', 'المتابعة والظهور في البحث'], near: ['bostonpharma', 'bostongroup', 'twoemms'],
    line: ['Updates, backups, fixes and search work after launch.', 'تحديثات ونسخ احتياطي وإصلاحات وتحسين للبحث بعد الإطلاق.'],
    body: ['Sites break quietly: a form stops sending, a page slows down, a domain expires. We look after sites we built and sites we did not. Start with the ten things you can check yourself.', 'تتعطل المواقع بهدوء: نموذج يتوقف عن الإرسال أو صفحة تبطؤ أو نطاق ينتهي. نتابع المواقع التي بنيناها والتي لم نبنها. ابدأ بعشرة أشياء تفحصها بنفسك.'] },
];

// The longer story behind three projects, shown inside their buildings.
export const projects = [
  { id: 'skydive-pharaohs',
    problem: ['Booking a jump involves a flight type, a drop zone, a date, the people jumping, camera options and payment. On one long form that is a lot to face, especially for a first-time jumper on a phone.', 'حجز القفزة يشمل نوع الرحلة وموقع القفز والتاريخ والمشاركين وخيارات التصوير والدفع. في نموذج واحد طويل يصبح ذلك كثيرًا، خصوصًا لمن يقفز أول مرة ويحجز من هاتفه.'],
    did: [
      ['Gave each decision its own full screen, with progress always visible.', 'خصصنا لكل قرار شاشة كاملة مع إظهار التقدّم دائمًا.'],
      ['Put the facts a nervous first-timer needs beside each choice, taken from the client’s own FAQ.', 'وضعنا بجوار كل اختيار المعلومات التي يحتاجها من يقفز أول مرة، من الأسئلة الشائعة لدى العميل.'],
      ['Built English and Arabic together, with a full right-to-left layout.', 'بنينا العربية والإنجليزية معًا مع تخطيط كامل من اليمين لليسار.'],
      ['Labelled the preview clearly so nobody mistakes it for a live booking.', 'وضّحنا أن الصفحة معاينة حتى لا يظنها أحد حجزًا حقيقيًا.'],
    ] },
  { id: 'ads-reporting',
    problem: ['An agency reports to each client every month. By hand, that means opening each account, copying numbers and laying out the same document again.', 'ترسل الوكالة تقريرًا لكل عميل شهريًا. يدويًا يعني ذلك فتح كل حساب ونسخ الأرقام وتنسيق المستند نفسه من جديد.'],
    did: [
      ['Connected campaign, page and Instagram results from Meta.', 'ربطنا نتائج الحملات والصفحات وإنستغرام من Meta.'],
      ['Stored each month locally so results can be compared and rechecked.', 'حفظنا كل شهر محليًا لتسهيل المقارنة والمراجعة.'],
      ['Kept budgets and recommendations as notes a person writes.', 'أبقينا الميزانيات والتوصيات ملاحظات يكتبها إنسان.'],
      ['Scheduled the run for nine in the morning, Cairo time, on the first of the month.', 'جدولنا التشغيل في التاسعة صباحًا بتوقيت القاهرة أول كل شهر.'],
    ] },
  { id: 'myfinance',
    problem: ['Bank text messages already hold a full record of spending, but few people read them back, and handing that history to someone else’s server is a lot to ask.', 'رسائل البنك تحمل سجلًا كاملًا للإنفاق، لكن قليلين يعودون إليها، وتسليم هذا السجل إلى خادم شخص آخر طلب كبير.'],
    did: [
      ['Wrote a reader for Arabic bank messages that sorts each transaction.', 'كتبنا قارئًا لرسائل البنوك العربية يصنّف كل عملية.'],
      ['Turned income into a monthly plan in exact pounds, with a weekly limit.', 'حوّلنا الدخل إلى خطة شهرية بالجنيه مع حد أسبوعي.'],
      ['Kept the data on the owner’s computer unless they choose to publish it.', 'أبقينا البيانات على جهاز صاحبها ما لم يختر نشرها.'],
      ['Added a script that checks the whole system after a build.', 'أضفنا برنامجًا يفحص النظام كله بعد البناء.'],
    ] },
];

export const steps = [
  { id: 'understand', art: 'scribble', name: ['Understand', 'نفهم'], body: ['You tell us what is slow, missing or broken. We ask until we can describe the problem back to you in a paragraph you agree with.', 'تخبرنا بما هو بطيء أو ناقص أو معطّل. نسأل حتى نستطيع وصف المشكلة لك في فقرة توافق عليها.'], out: ['A one-page brief', 'ملخّص من صفحة واحدة'] },
  { id: 'plan', art: 'bulb', name: ['Plan', 'نخطط'], body: ['We write down what will be built, what will not, the price and the dates. Work starts after you approve it in writing.', 'نكتب ما سيُبنى وما لن يُبنى والسعر والمواعيد. يبدأ العمل بعد موافقتك كتابةً.'], out: ['A proposal with a fixed scope', 'عرض بنطاق محدد'] },
  { id: 'build', art: 'window', name: ['Build', 'نبني'], body: ['You get a private link early and watch it grow. Changes to the plan are priced before they are made, so you always know the cost first.', 'تحصل على رابط خاص مبكرًا وتتابع البناء. أي تغيير في الخطة يُسعَّر قبل تنفيذه حتى تعرف التكلفة أولًا.'], out: ['A preview you can open any time', 'معاينة تفتحها في أي وقت'] },
  { id: 'check', art: 'face', name: ['Check', 'نفحص'], body: ['We test every page and flow on phone and desktop, by keyboard, in every language you asked for, and with wrong input.', 'نختبر كل صفحة ومسار على الهاتف والكمبيوتر وبلوحة المفاتيح وبكل لغة طلبتها ومع المدخلات الخاطئة.'], out: ['A completed checklist', 'قائمة فحص مكتملة'] },
  { id: 'handover', art: 'rocket', name: ['Hand over', 'نسلّم'], body: ['The code, accounts and written guides move to you. After final payment it is yours, and another developer could take it from there.', 'ينتقل إليك الكود والحسابات والأدلة المكتوبة. بعد السداد النهائي يصبح ملكك ويستطيع أي مطوّر آخر أن يكمل منه.'], out: ['Everything in your name', 'كل شيء باسمك'] },
];

// "Send it to Yusuf": saved on our own server and mailed to both sides. Hidden until site.booking is filled in.
export const keepForm = (page, from) => `<form class="keepf" data-keep="${page}" data-from="${from}" data-api="${site.booking}" novalidate hidden><p><b>Or leave it with Yusuf.</b> He answers by email, and you get a copy.</p><label>Your name<input name="name" type="text" maxlength="80" autocomplete="name"></label><label>Your email<input name="email" type="email" maxlength="120" autocomplete="email" required></label><input class="trap" name="trap" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn">Send it to Yusuf</button><p role="status"></p></form>`;
