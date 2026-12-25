// The numbers behind the instant estimate. EGP, [from, to]. Change them here only, then rebuild.
// They are estimates shown to visitors as a range; the binding price is always the written one.
export const VALID_DAYS = 14;
export const KINDS = [
  { id: 'websites', name: ['Company website', 'موقع شركة'], price: [45000, 75000], weeks: [2, 4], size: ['Pages', 'الصفحات'], steps: [[5, 0, 0], [10, 18000, 28000], [20, 40000, 60000]], base: ['Design, phone and computer, contact form, basic search setup', 'تصميم للهاتف والكمبيوتر ونموذج تواصل وإعداد أساسي للبحث'] },
  { id: 'stores', name: ['Online store', 'متجر إلكتروني'], price: [70000, 120000], weeks: [3, 5], size: ['Products', 'المنتجات'], steps: [[30, 0, 0], [100, 15000, 25000], [300, 35000, 55000]], base: ['Shopify or WooCommerce, products added, bag, checkout and delivery rules', 'Shopify أو WooCommerce مع إضافة المنتجات والسلة والدفع وقواعد التوصيل'] },
  { id: 'booking', name: ['Booking or courses', 'حجز أو دورات'], price: [75000, 130000], weeks: [4, 6], size: ['Services or courses', 'الخدمات أو الدورات'], steps: [[5, 0, 0], [15, 18000, 28000], [40, 40000, 62000]], base: ['Calendar, limited places, confirmations and a page to manage them', 'مواعيد وأماكن محدودة ورسائل تأكيد وصفحة لإدارتها'] },
  { id: 'systems', name: ['System or automation', 'نظام أو أتمتة'], price: [110000, 220000], weeks: [4, 8], size: ['Tools to connect', 'الأدوات المطلوب ربطها'], steps: [[1, 0, 0], [3, 40000, 75000], [6, 95000, 165000]], base: ['One repeated task mapped, built, tested and handed to your team', 'مهمة متكررة واحدة ندرسها ونبنيها ونختبرها ونسلّمها لفريقك'] },
];
export const EXTRAS = [
  { id: 'two', name: ['Arabic and English', 'عربي وإنجليزي'], price: [15000, 25000], weeks: 1 },
  { id: 'pay', name: ['Card payments', 'الدفع بالبطاقة'], price: [10000, 18000], weeks: 0, not: ['systems'] },
  { id: 'words', name: ['We write the words', 'نكتب لك المحتوى'], price: [12000, 22000], weeks: 1, not: ['systems'] },
  { id: 'move', name: ['Move my old website', 'نقل موقعي القديم'], price: [10000, 20000], weeks: 0, not: ['systems'] },
  { id: 'seo', name: ['Search and AI answers setup', 'الظهور في البحث وإجابات الذكاء الاصطناعي'], price: [15000, 26000], weeks: 0, not: ['systems'] },
  { id: 'ai', name: ['AI assistant', 'مساعد ذكاء اصطناعي'], price: [35000, 70000], weeks: 1 },
];
export const CARE = { name: ['Monthly care', 'متابعة شهرية'], price: [6000, 12000] };
