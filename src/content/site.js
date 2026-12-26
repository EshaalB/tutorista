// Single source for business facts. Anything `null` is unconfirmed and its UI stays
// hidden until the owner supplies a real value.
// PLACEHOLDERS for the concept design: whatsapp and social point nowhere real yet.
// The number is deliberately invalid and the socials open each platform's homepage,
// so no stranger's account is linked. Replace before launch.
export const site = {
  name: 'Tutorista',
  email: 'hello@tutorista.pk',
  whatsapp: '920000000000', // digits only, e.g. '923001234567'
  phone: null,
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    linkedin: 'https://www.linkedin.com/',
  },
}

// Level labels live in the language files under `levels.<id>`.
export const catalog = [
  { id: 'cambridge', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English Language', 'Economics', 'Accounting'] },
  { id: 'board', subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'Urdu', 'Islamiyat', 'Pakistan Studies'] },
  { id: 'entry', subjects: ['MDCAT', 'ECAT', 'NUST NET', 'FAST NU test', 'LUMS LCAT', 'GIKI test', 'SAT'] },
  { id: 'language', subjects: ['IELTS', 'Spoken English', 'Essay writing'] },
]

// Urdu display names and search aliases. Requests always carry the English name.
export const subjectInfo = {
  'Mathematics': { ur: 'ریاضی', alias: 'maths math riazi riyazi' },
  'Physics': { ur: 'فزکس', alias: 'tabiyat طبیعیات' },
  'Chemistry': { ur: 'کیمسٹری', alias: 'kimya کیمیا' },
  'Biology': { ur: 'بیالوجی', alias: 'hayatiyat حیاتیات bio' },
  'Computer Science': { ur: 'کمپیوٹر سائنس', alias: 'cs computer' },
  'English Language': { ur: 'انگریزی زبان', alias: 'angrezi' },
  'English': { ur: 'انگریزی', alias: 'angrezi' },
  'Economics': { ur: 'اکنامکس', alias: 'maashiyat معاشیات' },
  'Accounting': { ur: 'اکاؤنٹنگ', alias: 'accounts hisab' },
  'Urdu': { ur: 'اردو', alias: 'urdu' },
  'Islamiyat': { ur: 'اسلامیات', alias: 'islamiat islamic' },
  'Pakistan Studies': { ur: 'مطالعہ پاکستان', alias: 'pak studies mutala' },
  'MDCAT': { ur: 'ایم ڈی کیٹ', alias: 'medical entry test' },
  'ECAT': { ur: 'ای کیٹ', alias: 'engineering entry test uet' },
  'NUST NET': { ur: 'نسٹ نیٹ', alias: 'net nust' },
  'FAST NU test': { ur: 'فاسٹ داخلہ ٹیسٹ', alias: 'fast nuces nu entry' },
  'LUMS LCAT': { ur: 'لمز ایل کیٹ', alias: 'lums lcat sbase' },
  'GIKI test': { ur: 'جی آئی کے آئی ٹیسٹ', alias: 'giki gik admission' },
  'SAT': { ur: 'ایس اے ٹی', alias: 'sat' },
  'IELTS': { ur: 'آئلٹس', alias: 'ielts' },
  'Spoken English': { ur: 'بول چال انگریزی', alias: 'speaking angrezi' },
  'Essay writing': { ur: 'مضمون نویسی', alias: 'writing essay' },
}

export function subjectName(subject, lang) {
  return lang === 'ur' ? subjectInfo[subject]?.ur ?? subject : subject
}

// Boards, universities and tests our students prepare for. Marks belong to their owners;
// Tutorista is not affiliated with any of them.
export const examLogos = [
  { src: '/logos/cambridge.webp', name: 'Cambridge', alt: 'Cambridge International Education', w: 426 },
  { src: '/logos/biselahore.webp', name: 'BISE Lahore', alt: 'Board of Intermediate and Secondary Education Lahore', w: 87 },
  { src: '/logos/fbise.webp', name: 'Federal Board', alt: 'Federal Board of Intermediate and Secondary Education', w: 96 },
  { src: '/logos/lums.webp', name: 'LUMS', alt: 'LUMS', w: 117 },
  { src: '/logos/fast.webp', name: 'FAST-NUCES', alt: 'FAST-NUCES', w: 96 },
  { src: '/logos/giki.webp', name: 'GIKI', alt: 'GIK Institute', w: 225, h: 57 },
  { src: '/logos/nust.webp', name: 'NUST', alt: 'NUST (NET)', w: 142 },
  { src: '/logos/uet.webp', name: 'UET Lahore', alt: 'UET Lahore (ECAT)', w: 95 },
  { src: '/logos/sat.webp', name: 'SAT', alt: 'SAT', w: 139 },
  { src: '/logos/ielts.webp', name: 'IELTS', alt: 'IELTS', w: 255 },
]

export function requestLink({ level, subject, role } = {}) {
  const params = new URLSearchParams()
  if (role) params.set('role', role)
  if (level) params.set('level', level)
  if (subject) params.set('subject', subject)
  const qs = params.toString()
  return qs ? `/contact?${qs}` : '/contact'
}

// Fictional tutors for the concept build. Names, figures and bios are made up.
// `subjects` use catalog names so a request carries the right subject. `level` and
// `subjects` are what a tutor is best known for; `teaches` is everything, by level.
export const tutors = [
  { id: 'ayesha', pic: '/img/tutor-ayesha.webp', name: 'Ayesha Malik', level: 'cambridge', subjects: ['Physics', 'Mathematics'], teaches: { cambridge: ['Physics', 'Mathematics'], board: ['Physics', 'Mathematics'], entry: ['ECAT'] }, cred: { en: 'MSc Physics, LUMS', ur: 'ایم ایس سی فزکس، لمز' }, years: 7, rating: 4.9, reviews: 182, lessons: 2140, rate: 2200, langs: ['English', 'Urdu'], slots: { en: 'Weekday evenings', ur: 'ہفتے کی شامیں' }, bio: { en: 'Turns past-paper patterns into a plan you can follow, one topic a week.', ur: 'پچھلے پرچوں کے انداز کو ایک آسان ہفتہ وار منصوبے میں بدلتی ہیں۔' }, tone: 0 },
  { id: 'hamza', pic: '/img/tutor-hamza.webp', name: 'Hamza Qureshi', level: 'entry', subjects: ['MDCAT', 'Biology'], teaches: { entry: ['MDCAT', 'Biology'], cambridge: ['Biology', 'Chemistry'], board: ['Biology', 'Chemistry'] }, cred: { en: 'MBBS, King Edward Medical University', ur: 'ایم بی بی ایس، کنگ ایڈورڈ میڈیکل یونیورسٹی' }, years: 5, rating: 4.8, reviews: 240, lessons: 3010, rate: 1800, langs: ['Urdu', 'English'], slots: { en: 'Daily, 4 to 10 pm', ur: 'روزانہ، شام 4 سے 10' }, bio: { en: 'Scored in the top 1% of MDCAT. Teaches the shortcuts and the reasons behind them.', ur: 'ایم ڈی کیٹ میں ٹاپ ایک فیصد۔ شارٹ کٹ اور ان کی وجہ دونوں سکھاتے ہیں۔' }, tone: 1 },
  { id: 'sana', pic: '/img/tutor-sana.webp', name: 'Sana Iqbal', level: 'board', subjects: ['Chemistry', 'Biology'], teaches: { board: ['Chemistry', 'Biology'], cambridge: ['Chemistry', 'Biology'], entry: ['MDCAT'] }, cred: { en: 'MPhil Chemistry, Punjab University', ur: 'ایم فل کیمسٹری، پنجاب یونیورسٹی' }, years: 9, rating: 4.9, reviews: 156, lessons: 2480, rate: 1500, langs: ['Urdu', 'English'], slots: { en: 'Afternoons and weekends', ur: 'دوپہر اور ویک اینڈ' }, bio: { en: 'Explains reactions in plain Urdu first, then in exam English.', ur: 'پہلے سادہ اردو میں سمجھاتی ہیں، پھر امتحان کی انگریزی میں۔' }, tone: 2 },
  { id: 'bilal', pic: '/img/tutor-bilal.webp', name: 'Bilal Ahmed', level: 'entry', subjects: ['ECAT', 'NUST NET'], teaches: { entry: ['ECAT', 'NUST NET'], cambridge: ['Physics'], board: ['Physics'] }, cred: { en: 'BE Mechanical, NUST', ur: 'بی ای مکینیکل، نسٹ' }, years: 4, rating: 4.7, reviews: 98, lessons: 1120, rate: 1600, langs: ['English', 'Urdu'], slots: { en: 'Weekends', ur: 'ویک اینڈ' }, bio: { en: 'Timed mock tests every Sunday, with a review of every mistake.', ur: 'ہر اتوار ٹائمڈ ماک ٹیسٹ، اور ہر غلطی کا جائزہ۔' }, tone: 0 },
  { id: 'maryam', pic: '/img/tutor-maryam.webp', name: 'Maryam Siddiqui', level: 'language', subjects: ['IELTS', 'Spoken English'], teaches: { language: ['IELTS', 'Spoken English'], entry: ['SAT'] }, cred: { en: 'CELTA, BA English, Kinnaird College', ur: 'سیلٹا، بی اے انگلش، کنیئرڈ کالج' }, years: 6, rating: 5.0, reviews: 131, lessons: 1690, rate: 2000, langs: ['English', 'Urdu'], slots: { en: 'Mornings', ur: 'صبح' }, bio: { en: 'Students move up a full IELTS band on average after eight lessons.', ur: 'آٹھ اسباق کے بعد طلبہ کا اوسطاً ایک پورا بینڈ بڑھتا ہے۔' }, tone: 1 },
  { id: 'usman', pic: '/img/tutor-usman.webp', name: 'Usman Tariq', level: 'cambridge', subjects: ['Computer Science', 'Mathematics'], teaches: { cambridge: ['Computer Science', 'Mathematics'], board: ['Computer Science', 'Mathematics'], entry: ['NUST NET', 'SAT'] }, cred: { en: 'BS Computer Science, FAST', ur: 'بی ایس کمپیوٹر سائنس، فاسٹ' }, years: 3, rating: 4.8, reviews: 74, lessons: 860, rate: 1700, langs: ['English'], slots: { en: 'Weekday evenings', ur: 'ہفتے کی شامیں' }, bio: { en: 'Pseudocode on a shared screen until the logic feels obvious.', ur: 'شیئرڈ اسکرین پر سوڈو کوڈ، جب تک منطق صاف نہ ہو جائے۔' }, tone: 2 },
]

export function tutorsFor(level, subject) {
  return tutors.filter(x => x.teaches[level]?.includes(subject))
}
