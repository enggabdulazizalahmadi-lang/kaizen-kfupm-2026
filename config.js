/* All event settings live here. Edit this file only; the three pages read from it. */
window.EVENT = {
  endpoint: 'https://script.google.com/macros/s/AKfycbz9sKUJK_BUUd_x4nQBln4fOmz_XueM_ZqdOZqIY3XHIvEFbiCN0H4PItP2u0BRpwXU/exec',
  open: true,
  languages: ['ar', 'en'],
  defaultLang: 'ar',

  colors: { navy: '#0F2A44', amber: '#F5B700', mist: '#E8ECEE', green: '#1E9E5A', red: '#E0402F' },
  logo: 'kfupm-logo.png',
  logoAlt: 'KFUPM',
  brandName: { ar: 'كايزن مع عبدالعزيز', en: 'Kaizen with Abdulaziz' },

  title: { ar: 'ورشة كايزن', en: 'Kaizen Workshop' },
  subtitle: { ar: 'في جامعة الملك فهد للبترول والمعادن', en: 'at KFUPM' },
  tagline: { ar: 'تحسّن 1% كل يوم… وشوف وين توصل', en: 'Get 1% better every day, and see where it takes you' },

  date: { iso: '2026-12-29', start: '18:00', end: '20:00', tzOffset: '+03:00' },
  dateLabel: { ar: 'الثلاثاء 29 ديسمبر 2026', en: 'Tue, 29 Dec 2026' },
  timeLabel: { ar: '6:00 – 8:00 مساءً', en: '6:00 – 8:00 PM' },
  venue: { ar: 'مبنى 63، جامعة الملك فهد للبترول والمعادن', en: 'Building 63, KFUPM, Dhahran' },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=KFUPM+Building+63+Dhahran',

  about: {
    ar: 'ورشة عملية عن الكايزن والتحسين المستمر، ونظرة من الداخل على عالم التصنيع: كيف تشتغل المصانع، وكيف تتحسن خطوة بخطوة.',
    en: 'A hands-on session on Kaizen and continuous improvement, with an inside look at manufacturing: how factories really run, and how they get better one small step at a time.'
  },

  highlights: [
    { icon: 'steps', title: { ar: 'افهم الكايزن', en: 'Understand Kaizen' }, text: { ar: 'الفكرة، والعقلية، وكيف تطبّقها', en: 'The idea, the mindset, and how to apply it' } },
    { icon: 'factory', title: { ar: 'اكتشف عالم التصنيع', en: 'Discover manufacturing' }, text: { ar: 'كيف تشتغل خطوط الإنتاج فعلياً', en: 'How production lines actually work' } },
    { icon: 'gemba', title: { ar: 'أمثلة من أرض الواقع', en: 'Real shop-floor cases' }, text: { ar: 'قصص تحسين من مصانع حقيقية', en: 'Improvement stories from real plants' } },
    { icon: 'chat', title: { ar: 'اسأل المتحدث', en: 'Ask the speaker' }, text: { ar: 'نقاش مفتوح وأسئلة', en: 'Open discussion and Q&A' } }
  ],

  agenda: [],

  speakers: [
    {
      name: { ar: 'عبدالعزيز الأحمدي', en: 'Abdulaziz Alahmadi' },
      role: { ar: 'قائد التحسين المستمر · تويوتا', en: 'Continuous Improvement Leader · Toyota' },
      photo: ''
    }
  ],

  partners: [ { name: 'KFUPM', logo: 'kfupm-logo.png' } ],

  /* "sheet" is the column name in the Google Sheet. Types: text, textarea, number, choice, select */
  questions: [
    { id: 'age', sheet: 'Age', type: 'number', required: true, label: { ar: 'العمر', en: 'Age' }, min: 10, max: 99 },
    { id: 'gender', sheet: 'Gender', type: 'choice', required: true, label: { ar: 'الجنس', en: 'Gender' },
      options: [ { value: 'Male', ar: 'ذكر', en: 'Male' }, { value: 'Female', ar: 'أنثى', en: 'Female' } ] },
    { id: 'hope', sheet: 'What do you hope to get from this event?', type: 'textarea', required: false,
      label: { ar: 'وش تتمنى تطلع فيه من الورشة؟', en: 'What do you hope to get from this workshop?' },
      placeholder: { ar: 'مثال: أفهم كيف أطبّق الكايزن في مشروع تخرجي', en: 'e.g. learn how to apply Kaizen in my senior project' } },
    { id: 'heard', sheet: 'How did you hear about us?', type: 'select', required: false,
      label: { ar: 'كيف عرفت عن الورشة؟', en: 'How did you hear about us?' },
      options: [
        { value: 'LinkedIn', ar: 'لينكدإن', en: 'LinkedIn' },
        { value: 'Friend', ar: 'صديق', en: 'A friend' },
        { value: 'University', ar: 'الجامعة / نادي طلابي', en: 'University / student club' },
        { value: 'WhatsApp', ar: 'واتساب', en: 'WhatsApp' },
        { value: 'Other', ar: 'غير ذلك', en: 'Other' }
      ] }
  ],

  consent: {
    ar: 'أوافق على التصوير (صور وفيديو) خلال الورشة واستخدامها في المحتوى.',
    en: 'I agree to be photographed and filmed during the workshop for event content.'
  },

  instagram: '',

  closed: {
    title: { ar: 'شكراً لاهتمامك!', en: 'Thank you for your interest!' },
    text: { ar: 'اكتملت المقاعد وأُغلق التسجيل. نشوفك في الفعالية القادمة.', en: 'All seats are booked and registration is closed. We hope to see you at the next one.' }
  },
  success: {
    title: { ar: 'تم استلام تسجيلك!', en: 'You\'re registered!' },
    text: { ar: 'راح يوصلك إيميل بالتذكرة ورمز QR بعد تأكيد مقعدك.', en: 'We\'ll email your ticket with a QR code once your seat is confirmed.' }
  }
};
// END OF FILE
