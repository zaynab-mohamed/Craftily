import { Lang } from './i18n.types';

export type TranslationKey =
  | 'app.name'
  | 'nav.home'
  | 'nav.categories'
  | 'nav.login'
  | 'nav.language'
  | 'footer.tagline'
  | 'landing.hero.title'
  | 'landing.hero.subtitle'
  | 'landing.hero.cta.primary'
  | 'landing.hero.cta.secondary'
  | 'landing.categories.title'
  | 'landing.categories.subtitle'
  | 'landing.sidebar.categories'
  | 'landing.sidebar.subscribe.title'
  | 'landing.sidebar.subscribe.text'
  | 'landing.sidebar.subscribe.placeholder'
  | 'landing.sidebar.subscribe.button'
  | 'landing.how.title'
  | 'landing.how.step1.title'
  | 'landing.how.step1.text'
  | 'landing.how.step2.title'
  | 'landing.how.step2.text'
  | 'landing.how.step3.title'
  | 'landing.how.step3.text'
  | 'landing.value.title'
  | 'landing.value.bullet1'
  | 'landing.value.bullet2'
  | 'landing.value.bullet3'
  | 'landing.cta.title'
  | 'landing.cta.text'
  | 'landing.cta.button'
  | 'subcategories.title'
  | 'subcategories.back'
  | 'subcategories.empty'
  | 'common.loading'
  | 'common.tryAgain';

export const DICTIONARY: Record<Lang, Record<TranslationKey, string>> = {
  ar: {
    'app.name': 'آرت إيفا',
    'nav.home': 'الرئيسية',
    'nav.categories': 'التصنيفات',
    'nav.login': 'تسجيل الدخول',
    'nav.language': 'اللغة',
    'footer.tagline': 'منصة لبيع أعمال طلاب فنون جميلة بأسعار رمزية.',

    'landing.hero.title': 'اعرض أعمالك الفنية… وسيصل بها المشتري المناسب',
    'landing.hero.subtitle':
      'منصة تساعد طلاب فنون جميلة على بيع اللوحات والمجسمات والمشغولات بدل تخزينها في البيت — بسعر رمزي أقل من الجاليري.',
    'landing.hero.cta.primary': 'استكشف التصنيفات',
    'landing.hero.cta.secondary': 'عن المنصة',

    'landing.categories.title': 'التصنيفات',
    'landing.categories.subtitle': 'اختار القسم المناسب وشوف الأنواع الفرعية.',

    'landing.sidebar.categories': 'تصنيفات',
    'landing.sidebar.subscribe.title': 'اشترك للتحديثات',
    'landing.sidebar.subscribe.text': 'استقبل إشعارات بأعمال طلاب جديدة داخل المنصة.',
    'landing.sidebar.subscribe.placeholder': 'اكتب بريدك الإلكتروني',
    'landing.sidebar.subscribe.button': 'اشترك',

    'landing.how.title': 'إزاي تشتغل المنصة؟',
    'landing.how.step1.title': 'ارفع عملك',
    'landing.how.step1.text': 'صوّر العمل واكتب تفاصيله (المقاس، الخامة، السعر).',
    'landing.how.step2.title': 'يتعرض داخل التصنيف',
    'landing.how.step2.text': 'المشتري يقدر يوصل للعمل بسهولة من التصنيفات والأنواع الفرعية.',
    'landing.how.step3.title': 'بيع بسعر عادل',
    'landing.how.step3.text': 'تسعير رمزي مناسب للطلاب وأقل من أسعار الجاليري.',

    'landing.value.title': 'ليه آرت إيفا؟',
    'landing.value.bullet1': 'تساعد الطلاب يقللوا تخزين الأعمال في البيت.',
    'landing.value.bullet2': 'تسعير رمزي يناسب الطلبة والمشترين.',
    'landing.value.bullet3': 'تصنيفات واضحة للوصول السريع للأعمال.',

    'landing.cta.title': 'ابدأ من التصنيفات',
    'landing.cta.text': 'اختار التصنيف وشوف الساب كاتيجوري الخاصة به.',
    'landing.cta.button': 'عرض التصنيفات',

    'subcategories.title': 'الأنواع الفرعية',
    'subcategories.back': 'رجوع',
    'subcategories.empty': 'لا توجد أنواع فرعية متاحة حالياً لهذا التصنيف.',

    'common.loading': 'جاري التحميل…',
    'common.tryAgain': 'حاول مرة أخرى'
  },
  en: {
    'app.name': 'ArtEva',
    'nav.home': 'Home',
    'nav.categories': 'Categories',
    'nav.login': 'Login',
    'nav.language': 'Language',
    'footer.tagline':
      'A marketplace for Fine Arts students to sell their work at student-friendly prices.',

    'landing.hero.title': 'Show your artwork… and reach the right buyer',
    'landing.hero.subtitle':
      'A platform that helps Fine Arts students sell paintings, sculptures, and handmade pieces instead of storing them at home — at fair, gallery-free prices.',
    'landing.hero.cta.primary': 'Explore categories',
    'landing.hero.cta.secondary': 'About',

    'landing.categories.title': 'Categories',
    'landing.categories.subtitle': 'Pick a category to see its sub-categories.',

    'landing.sidebar.categories': 'Categories',
    'landing.sidebar.subscribe.title': 'Subscribe for updates',
    'landing.sidebar.subscribe.text': 'Get updates when new student artworks are added.',
    'landing.sidebar.subscribe.placeholder': 'Your email address',
    'landing.sidebar.subscribe.button': 'Subscribe',

    'landing.how.title': 'How it works',
    'landing.how.step1.title': 'Upload your work',
    'landing.how.step1.text': 'Add photos and details (size, material, price).',
    'landing.how.step2.title': 'Get discovered',
    'landing.how.step2.text': 'Buyers browse via categories and sub-categories.',
    'landing.how.step3.title': 'Sell at a fair price',
    'landing.how.step3.text': 'Student-friendly pricing, cheaper than galleries.',

    'landing.value.title': 'Why ArtEva?',
    'landing.value.bullet1': 'Helps students avoid storing work at home.',
    'landing.value.bullet2': 'Fair pricing for students and buyers.',
    'landing.value.bullet3': 'Clear categories for easy browsing.',

    'landing.cta.title': 'Start with categories',
    'landing.cta.text': 'Choose a category and browse its sub-categories.',
    'landing.cta.button': 'View categories',

    'subcategories.title': 'Sub-categories',
    'subcategories.back': 'Back',
    'subcategories.empty': 'No sub-categories available for this category yet.',

    'common.loading': 'Loading…',
    'common.tryAgain': 'Try again'
  }
};
