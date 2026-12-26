export default {
  meta: {
    faq: { title: 'FAQs', desc: 'Answers to common questions about Tutorista: fees and payment, online lessons, how tutors are checked, safety, privacy and teaching with us.' },
    subjects: { title: 'Subjects', desc: 'Every subject and exam Tutorista tutors teach: O and A Levels, Matric and FSc, entry tests, and languages.' },
    home: { title: null, desc: 'Tutorista finds you a tested, verified one-to-one online tutor for O and A Levels, Matric, FSc and entry tests. Fees shown upfront, pay per lesson.' },
    how: { title: 'How it works', desc: 'How Tutorista works: sending a request, the five checks every tutor passes, subjects, fees and common questions.' },
    about: { title: 'About us', desc: 'Why Tutorista exists: tutors chosen on merit, quality teaching at a fair price, and the team behind it.' },
    contact: { title: 'Request a tutor', tutorTitle: 'Apply to teach', desc: 'Tell us what you need and we will reply with tested tutors who fit your subject, level and schedule.' },
    privacy: { title: 'Privacy policy', desc: 'What Tutorista collects, why, and how to ask us to delete it.' },
    terms: { title: 'Terms of service', desc: 'The terms for using Tutorista as a student, parent or tutor.' },
    tutors: { title: 'Our tutors', desc: 'Meet Tutorista tutors: their degrees, subjects, ratings, rates and timings, before you book.' },
    plans: { title: 'Plans', desc: 'Tutorista plans: single lessons, monthly tutoring or an exam sprint, with tested tutors and fees shown upfront.' },
    login: { title: 'Log in', desc: 'Log in to your Tutorista account.' },
    signup: { title: 'Sign up', desc: 'Create a free Tutorista account.' },
    notFound: { title: 'Page not found' },
  },

  subjectsPage: { title: 'Subjects we teach', lead: 'Pick a subject to request a tutor for it. Not listed? Ask anyway, we may still have someone.', search: 'Search subjects', hint: 'Try Physics, MDCAT or IELTS', none: 'Nothing matched that.', ask: 'Ask us for it anyway' },
  faqPage: {
    title: 'Questions and answers',
    lead: 'Fees, lessons, tutors and safety, answered plainly.',
    topics: 'Topics',
    groups: [
      { id: 'fees', h: 'Fees and payment', items: [
        { q: 'How much does a tutor cost?', a: 'Tutors set their own rates based on experience, subject and level, usually between Rs 1,500 and Rs 2,500 an hour. You see the rate before you book and nothing is added on top.' },
        { q: 'Is it free to request a tutor?', a: 'Yes. Sending a request and getting a shortlist costs nothing. You only pay for the lessons you book.' },
        { q: 'How do I pay?', a: 'EasyPaisa, JazzCash, debit or credit card, or bank transfer. You pay per lesson, or per month if you choose a monthly plan.' },
        { q: 'Is there a contract?', a: 'No. Book one lesson before an exam, a weekly slot for the year, or anything in between. Stop whenever you like.' },
        { q: 'Can I get a refund?', a: 'Cancel or reschedule free up to 24 hours before a lesson. If you stop a monthly plan, unused lessons are refunded to your original payment method within 7 working days.' },
      ] },
      { id: 'lessons', h: 'Lessons', items: [
        { q: 'Are lessons online or in person?', a: 'Only online. Lessons are live one-to-one video calls you can join from anywhere in Pakistan, or abroad.' },
        { q: 'What do I need for a lesson?', a: 'A phone or laptop and a working internet connection. A notebook and your past papers help too.' },
        { q: 'Will the tutor follow my board’s syllabus?', a: 'Yes. We only send tutors who teach your exact board and level, from Cambridge and Federal Board to BISE boards and entry tests.' },
        { q: 'Can I reschedule a lesson?', a: 'Yes, free of charge up to 24 hours before it starts. Within 24 hours the lesson is charged, unless there is an emergency.' },
      ] },
      { id: 'tutors', h: 'Tutors', items: [
        { q: 'How are tutors checked?', a: 'Every tutor passes five checks before teaching: ID, degrees, a subject test, an interview and a supervised trial lesson.' },
        { q: 'Can I choose my tutor?', a: 'Yes. We send a shortlist with each tutor’s degree, subjects, rating and rate, and you pick the one you want.' },
        { q: 'What if the tutor isn’t the right fit?', a: 'Tell us after any lesson and we will suggest another tutor. Finding the right person sometimes takes a second try.' },
        { q: 'Can I ask for a female tutor?', a: 'Yes. Mention it in your request and we will only shortlist female tutors.' },
      ] },
      { id: 'safety', h: 'Safety and privacy', items: [
        { q: 'Can I sit in on my child’s lessons?', a: 'Yes. Parents can join any lesson from their own phone or laptop, at any time.' },
        { q: 'How do you keep students safe?', a: 'Tutors are ID-checked before they teach and must not contact students under 18 outside the channels agreed with their parents. Report anything that worries you and we act the same day.' },
        { q: 'What happens to my information?', a: 'We use it only to match you with a tutor and run your lessons. We never sell it, and you can ask us to delete it at any time.' },
      ] },
      { id: 'teaching', h: 'Teaching with Tutorista', items: [
        { q: 'Can I teach with Tutorista?', a: 'Yes, if you pass the five checks. Apply through the form and choose “I want to teach”.' },
        { q: 'How much do tutors keep?', a: 'You set your own rate and keep 85% of every fee. The 15% service fee covers finding students, payments and support. Applying is free.' },
      ] },
    ],
    more: { title: 'Still have a question?', body: 'Ask us directly. We reply within one working day.', cta: 'Ask us' },
  },
  nav: {
    menu: 'Menu',
    faq: 'FAQs',
    legal: 'Legal',
    currency: 'Currency', currencyHint: 'Other currencies are estimates. You pay in rupees.',
    home: 'Home', tutors: 'Our tutors', contact: 'Contact', help: 'Questions and help', main: 'Main', subjects: 'Subjects', how: 'How it works', plans: 'Plans', about: 'About', teach: 'Teach with us', find: 'Find a tutor', login: 'Log in', signup: 'Sign up',
    search: 'Search subjects', searchLabel: 'Search subjects and pages', searchHint: 'Try “physics”, “MDCAT” or “fees”',
    noResults: 'Nothing matched. Ask us anyway, we may still have a tutor.', groupSubjects: 'Subjects', groupPages: 'Pages',
    prev: 'Previous', next: 'Next', openMenu: 'Open menu', closeMenu: 'Close menu', language: 'Language', seeAll: 'See every subject', close: 'Close',
    levelsTitle: 'Levels', shortcuts: 'Get started', subjectCount: '{n} subjects',
    quick: { request: 'Request a tutor', requestDesc: 'Free, takes two minutes', plans: 'Plans and fees', plansDesc: 'Rates shown before you book', faq: 'Questions parents ask', faqDesc: 'Straight answers', teach: 'Teach with us', teachDesc: 'Keep 85% of every fee' },
  },

  levels: {
    cambridge: { label: 'O & A Levels', blurb: 'Cambridge, paper by paper' },
    board: { label: 'Matric & FSc', blurb: 'Punjab and Federal Board' },
    entry: { label: 'Entry tests', blurb: 'MDCAT, ECAT, NET, SAT and more' },
    language: { label: 'Language & skills', tag: 'Languages', blurb: 'IELTS, speaking and writing' },
    university: 'University',
    other: 'Other',
  },

  dock: { top: 'Back to top' },
  video: { pause: 'Pause video', play: 'Play video' },

  a11y: {
    open: 'Reading and accessibility options',
    title: 'Language, currency and reading',
    text: 'Text size',
    sizes: { base: 'Normal', lg: 'Large', xl: 'Larger' },
    contrast: 'Stronger contrast', contrastHint: 'Easier to read outdoors or on a dim screen',
    readable: 'Simpler font', readableHint: 'Plain letters with more spacing',
    links: 'Underline links', linksHint: 'Makes every link easy to spot',
    motion: 'Lite mode', motionHint: 'Stops animation and video, and saves mobile data',
    read: 'Read this page aloud', stop: 'Stop reading', readHint: 'Uses your device’s own voice',
    noVoice: 'Your device has no voice for this language',
    reset: 'Reset', close: 'Close',
  },

  home: {
    hero: {
      lines: [
        'Every tutor passes five checks before teaching',
        'You see the fee before you book',
        'One teacher who knows your syllabus',
        'Pay per lesson and stop whenever you like',
      ],
      linesLabel: 'What you can count on',
      showLine: 'Show line {n}',
      pause: 'Pause', play: 'Play',
      videoAlt: 'A teacher explaining a lesson to a college class in Pakistan',
      photoAlt: 'Students in uniform working at their desks in a Pakistani classroom',
      points: [
        { title: 'Checked before they teach', body: 'ID, degrees, a subject test, an interview and a supervised trial lesson.' },
        { title: 'The fee, upfront', body: 'Every tutor’s hourly rate is on their profile. Requesting a tutor is free.' },
        { title: 'One lesson at a time', body: 'Pay per lesson by EasyPaisa, JazzCash, card or bank. No contract.' },
      ],
      kicker: 'For O & A Levels, Matric, FSc and entry tests',
      heroAlt: 'A student in a white hijab reading at her desk',
      titleA: 'Tutors picked on merit,',
      titleB: 'not on who you know',
      leadStrong: 'Live one-to-one lessons with a tutor who knows your syllabus,',
      lead: 'from O Levels and FSc to MDCAT.',
      cta: 'Find a tutor',
      secondary: 'How it works',
      search: { label: 'Find a tutor', level: 'Level', subject: 'Subject', anyLevel: 'Any level', anySubject: 'Any subject', go: 'Find tutors' },
      promises: ['Verified profiles', 'Rate shown before you book', 'Pay per lesson'],
      mosaic: {
        verified: 'Every tutor is verified',
        checksTitle: 'Five checks before anyone teaches',
        freeNum: 'Rs 0',
        freeText: 'to request a tutor. You pay per lesson after that.',
      },
      proofsNote: 'Example figures for this concept site',
      proofs: [
        { num: '12,000+', label: 'lessons taught' },
        { num: '4.9/5', label: 'average parent rating' },
        { num: 'Rs 1,500', label: 'lowest hourly fee' },
      ],
      searchLabel: 'Search subjects and exams', searchHint: 'Try O Level Physics', searchGo: 'Search',
      stats: [
        { num: '20+', label: 'Subjects and tests' },
        { num: 'O/A Levels, Matric, FSc', label: 'and entry tests' },
        { num: '100% online', label: 'Anywhere in Pakistan' },
        { num: '5 checks', label: 'Before anyone teaches' },
      ],
    },
    announce: [
      'Every tutor passes five checks before teaching',
      'Rs 0 to request a tutor',
      'Pay per lesson, no contract',
      'Live online lessons from anywhere in Pakistan',
      'O/A Levels, Matric, FSc and entry tests',
      'Tutors keep 85% of every fee',
    ],
    announceLabel: 'About Tutorista',
    journey: {
      label: 'How it works',
      title: 'From first message to exam day',
      steps: [
        { pill: 'Request', head: 'Two minutes', body: 'Tell us the subject, board and exam date. It’s free.', tone: 'cobalt' },
        { pill: 'Match', head: 'Shortlist', body: 'Tested tutors who teach your exact syllabus, with rates.', tone: 'gold' },
        { pill: 'Trial', head: 'First lesson', body: 'One live online lesson. No commitment.', tone: 'emerald' },
        { pill: 'Learn', head: 'Weekly lessons', body: 'Live one-to-one video lessons at times that suit you.', tone: 'cobalt' },
        { pill: 'Review', head: 'Progress notes', body: 'A short note each month on what improved.', tone: 'cream' },
        { pill: 'Achieve', head: 'Exam ready', body: 'Past papers marked by your tutor before the day.', tone: 'gold' },
      ],
    },
    testimonials: {
      label: 'Before you start',
      title: 'Fair questions, straight answers',
      more: 'More questions',
      drag: 'drag',
      items: [
        { quote: 'Kya online parhai se sach mein farq parega?', answer: 'Every lesson is live and one-to-one, so your tutor sees your working and corrects it as you go.', tag: 'Online learning' },
        { quote: 'Will the tutor know my board’s paper pattern?', answer: 'We only send tutors who teach your exact board and level, and you can ask about past papers before booking.', tag: 'Syllabus' },
        { quote: 'Fees ka pehle se kaise pata chalega?', answer: 'Every tutor’s rate is shown before you book. Nothing is added on top.', tag: 'Fees' },
        { quote: 'What if we don’t get along with the tutor?', answer: 'Tell us after any lesson and we suggest someone else. There is no contract to cancel.', tag: 'Fit' },
        { quote: 'Can I sit in on my child’s lessons?', answer: 'Yes. Parents can join any lesson from their own phone or laptop.', tag: 'Parents' },
      ],
    },
    intro: 'Tutorista is online tutoring [1] for students across Pakistan, with checked tutors [2], fees shown first and every lesson live from home [3]',
    join: {
      label: 'Join Tutorista as',
      student: {
        tab: 'Student',
        title: 'Find your tutor',
        body: 'Get a checked tutor for your exact board and exam. Tell us what you need and we send a shortlist with each tutor’s rate.',
        points: ['Tutors for O & A Levels, Matric, FSc and entry tests', 'Live one-to-one lessons online', 'Pay per lesson, no contract'],
        cta: 'Request a tutor',
        link: 'See plans and fees',
      },
      tutor: {
        tab: 'Tutor',
        title: 'Become a tutor',
        body: 'Teach the subjects you know best to students across Pakistan, online and on your own hours.',
        points: ['Find new students', 'Set your own rate and keep 85%', 'Get paid for every lesson'],
        cta: 'Apply to teach',
        link: 'How our checks work',
      },
    },
    reviews: {
      "title": "Parents and students",
      "soft": "in their own words",
      "score": "4.9",
      "scoreLabel": "average from 1,240 reviews",
      "more": "Find a tutor",
      "note": "Reviews and ratings shown are examples for this concept site.",
      "items": [
        {
          "name": "Farah Naveed",
          "who": "Mother of an O Level student",
          "place": "Lahore",
          "subject": "O Level Physics",
          "result": "D to B in six weeks",
          "text": "Hassan dreaded physics. After six weeks with Ayesha he asks for extra past papers on weekends. His mock went from a D to a B, and I get a short note after every lesson, so I always know where he stands.",
          "stars": 5
        },
        {
          "name": "Ahmed Raza",
          "who": "A Level student",
          "place": "Karachi",
          "subject": "A Level Maths",
          "result": "Marked for method, not just answers",
          "text": "My tutor marks my working, not just the answer. That changed how I study.",
          "stars": 5
        },
        {
          "name": "Saima Khalid",
          "who": "Mother of two",
          "place": "Dubai, UAE",
          "subject": "Urdu and Islamiyat",
          "result": "Pakistani syllabus, from Dubai",
          "text": "We live in Dubai and wanted the children to keep up with Pakistani curriculum Urdu. Lessons fit around their school day here, and the fee is a fraction of local tutors.",
          "stars": 5
        },
        {
          "name": "Hira Javed",
          "who": "MDCAT candidate",
          "place": "Multan",
          "subject": "MDCAT Biology",
          "result": "A full mock every Sunday",
          "text": "Daily practice and a mock every Sunday. I finally stopped panicking at the timer.",
          "stars": 5
        },
        {
          "name": "Imran Sheikh",
          "who": "Father of a Matric student",
          "place": "Faisalabad",
          "subject": "Matric Chemistry",
          "result": "Understands it, no cramming",
          "text": "Sana explains in Urdu first, then in exam English. My daughter understands it now instead of memorising it.",
          "stars": 5
        },
        {
          "name": "Zainab Ali",
          "who": "IELTS candidate",
          "place": "London, UK",
          "subject": "IELTS",
          "result": "Band 6 to 7.5 in two months",
          "text": "Went from band 6 to 7.5 in two months. Maryam gave me honest feedback on every essay, and evening slots worked with my job.",
          "stars": 5
        }
      ]
    },
    proof: {
      title: 'See how every lesson went',
      lead: 'Your tutor marks the working, not only the answer. Then a short note goes home, so parents know what to ask about.',
      paperLabel: 'Example of a marked past paper question',
      marks: '{got} out of {of} marks',
      comments: ['Clear working. Keep writing the formula first.', 'Right number, but where is the unit? Add N.', 'Think about friction and air resistance. They push back on the car.'],
      note: {
        title: 'Hassan’s note after lesson 12',
        sent: 'Sent to his mother, Thursday 7:10 pm',
        rows: [
          ['We covered', 'Forces and acceleration, with one past paper question.'],
          ['Going well', 'He shows every step now, and picks the right formula on his own.'],
          ['To work on', 'Units in the final answer, and explaining in words.'],
          ['Before Tuesday', 'Two short questions on friction. About 20 minutes.'],
        ],
        scores: 'Past paper scores',
        weeks: [['Week 1', '52%'], ['Week 3', '61%'], ['Week 6', '71%']],
      },
      example: 'This paper, note and scores are examples for this concept site.',
    },
    shortlist: {
      title: 'Your shortlist, within a working day',
      lead: 'Tell us the subject, board and exam date. We reply with tutors who teach exactly that, and what each one charges.',
      points: ['Only tutors for your board and level', 'Rates shown, nothing added on top', 'Pick one, or ask us for others'],
      cta: 'Request a tutor',
      picker: { label: 'Try it: tutors for your subject', level: 'Level', subject: 'Subject', checks: 'Five checks passed', perHour: '/hr', all: 'See every subject' },
      note: 'Tutors shown are examples for this concept site.',
    },
    works: {
      title: 'How Tutorista works',
      steps: [
        { badge: 'Free to request', title: 'Find your tutor', body: 'Tell us your subject, board and exam date. We send a shortlist of checked tutors who teach your exact syllabus, with their rates.' },
        { badge: 'Live 1:1', title: 'Start learning', body: 'Live one-to-one lessons online, planned around your syllabus and your weak topics from the very first class.' },
        { badge: 'Notes after every lesson', title: 'Make progress every week', body: 'Your tutor marks past papers and sends a short note after every lesson, so you can see the scores move before exam day.' },
      ],
      tutors: [
        { name: 'Ayesha Rauf', subject: 'A Level Physics', langs: 'English, Urdu', rating: '4.9', rate: 'Rs 2,500 / hr' },
        { name: 'Bilal Siddiqui', subject: 'O Level Mathematics', langs: 'English, Urdu', rating: '4.8', rate: 'Rs 2,000 / hr' },
        { name: 'Zara Malik', subject: 'FSc Chemistry', langs: 'Urdu, English', rating: '4.9', rate: 'Rs 1,800 / hr' },
      ],
      live: 'Live',
      paper: 'Chemistry past papers',
      weeks: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5'],
    },
    picker: { title: 'Find a tutor in one line', need: 'I need help with', for: 'for', anySubject: 'any subject', anyLevel: 'any level', go: 'Find a tutor' },
    marquee: 'Our tutors teach for these boards, universities and tests',
    marqueeNote: 'Tutorista is not affiliated with these institutions.',
    exams: {
      title: 'Which exam are you preparing for?',
      lead: 'Pick a level to request a tutor for it, or ask us about anything else.',
    },
    ui: {
      request: 'Your request', subject: 'Subject', level: 'Level', exam: 'Exam',
      subjectVal: 'Chemistry', levelVal: 'A Level', examVal: 'May 2027',
      shortlist: '3 tutors for A Level Chemistry', rate: 'Rs {n}',
      trial: 'Trial lesson', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], time: 'Wednesday, 5:00 pm',
      live: 'Live lesson',
      note: 'Progress note, March', noteBody: 'Moles and titration are solid now. Next: organic mechanisms.',
      score: 'Past paper score', up: 'Up from 52% in March',
    },
    closing: ['The right tutor', 'changes more', 'than one grade'],
    about: {
      label: 'Why we exist',
      before: 'Tutorista is an online tutoring service from Lahore, built on one idea:',
      em: 'the best teacher should get the job,',
      after: 'whoever they know. Every tutor is tested, and every fee is shown before you book.',
      stats: [
        { num: '30+', label: 'Subjects and entry tests' },
        { num: '5', label: 'Checks before anyone teaches' },
        { num: 'Rs 0', label: 'To request a tutor' },
        { num: '85%', label: 'Of every fee goes to the tutor' },
      ],
    },
    checks: {
      title: 'Five checks before anyone teaches',
      lead: 'The same steps for every tutor, whatever their degree or who they know. Here is how one tutor got through them.',
      cta: 'Meet the tutors',
      note: 'Ayesha Malik is an example tutor for this concept site.',
      items: [
        { title: 'Identity', desc: 'We match the CNIC to the person who turns up to teach.', result: 'Photo and CNIC match' },
        { title: 'Qualifications', desc: 'We confirm every degree and certificate.', result: 'MSc Physics, LUMS' },
        { title: 'Subject test', desc: 'A written test in every subject and level they want to teach.', result: '91 out of 100 in A Level Physics' },
        { title: 'Interview', desc: 'They explain a topic to us, and we listen for how clear it is.', result: 'Explained electric fields simply' },
        { title: 'Trial lesson', desc: 'A supervised lesson with a real student before they go live.', result: 'Passed, now teaching' },
      ],
    },
    compare: {
      kicker: 'Why a tutor',
      title: 'Recorded lectures help. A teacher who knows you helps more',
      cols: { situation: 'Situation', recorded: 'Recorded course', tutor: 'Your Tutorista tutor' },
      rows: [
        ['When you get stuck', 'Post in a forum and wait', 'Ask right then'],
        ['The pace', 'The same video for everyone', 'Set by you and your tutor'],
        ['Your weak spots', 'You find them yourself', 'Your tutor finds them with you'],
        ['Falling behind', 'Nobody notices', 'Someone notices, and says so'],
      ],
      cta: 'Find your tutor',
    },
    paths: {
      learn: { kicker: 'For parents and students', title: 'Tell us the subject, the board and the exam date', body: 'We send tutors who teach exactly that, with their rates. You pick one, book a lesson, and carry on only if it works.', cta: 'Request a tutor', alt: 'A smiling student in school uniform' },
      teach: { kicker: 'For tutors', title: 'Good at explaining? Get paid fairly for it', body: 'Set your own rate and hours, keep 85%, and get students who need your subject. You will pass our checks first.', cta: 'Apply to teach', alt: 'A student taking notes in class' },
    },
  },

  tutorsPage: {
    title: 'Meet the tutors', soft: 'before you book',
    lead: 'Every tutor passed our subject test and a demo lesson. See their degree, rating, rate and timings, then ask for the one you like.',
    checked: 'Five checks passed',
    all: 'All', filter: 'Filter by level',
    rating: 'rating', reviews: 'reviews', lessons: 'lessons', years: 'yrs teaching', yrs: 'yrs exp.', perHour: '/ hour', speaks: 'Speaks', free: 'Free', request: 'Request', profile: 'Verified',
    note: 'Tutors shown are examples for this concept site.',
  },

  plans: {
    kicker: 'Plans',
    titleA: 'Pay by the lesson,',
    titleB: 'stop when you like',
    lead: 'Start with one lesson. Move to a monthly plan only if it suits you. Every plan uses the same tested tutors.',
    note: 'Rates depend on the tutor, subject and level, and are always shown before you book.',
    items: [
      { id: 'single', name: 'Single lessons', price: 'Rs 1,500', unit: 'per lesson, from', desc: 'For a tricky chapter or the week before an exam.', points: ['Book one lesson at a time', 'Live online, from anywhere', 'Change tutor whenever you like'], cta: 'Start free' },
      { id: 'monthly', name: 'Monthly', price: 'Rs 12,000', unit: 'per month, from', badge: 'Same tutor all month', desc: 'Eight lessons a month with the same tutor.', points: ['8 lessons, twice a week', 'A note after every lesson', 'Pause or stop any month'], cta: 'Choose monthly' },
      { id: 'sprint', name: 'Exam sprint', price: 'Rs 24,000', unit: 'for 4 weeks, from', desc: 'Daily practice before MDCAT, ECAT or board exams.', points: ['16 focused lessons in 4 weeks', 'Past papers marked by your tutor', 'A mock test in the final week'], cta: 'Plan a sprint' },
    ],
    compare: {
      caption: 'The three plans side by side',
      feature: 'Plan',
      yes: 'Included', no: 'Not included',
      rows: [
        { label: 'Lessons', values: ['One at a time', '8 a month, twice a week', '16 in 4 weeks'] },
        { label: 'Same tutor every lesson', values: [false, true, true] },
        { label: 'Progress note after every lesson', values: [true, true, true] },
        { label: 'Past papers marked by your tutor', values: [false, false, true] },
        { label: 'Mock test in the final week', values: [false, false, true] },
        { label: 'Stop when you like', values: ['After any lesson', 'Any month', 'After the 4 weeks'] },
      ],
    },
    included: { title: 'Every plan includes', points: ['A tutor who passed all five checks', 'The rate shown before you book', 'No sign-up fee and no contract', 'A different tutor if it isn’t working'] },
    tutors: { title: 'Teaching instead?', body: 'Tutors set their own rates and keep 85% of every fee.', cta: 'Apply to teach' },
    image: 'Students at their desks in a Pakistani school',
  },

  auth: {
    demo: 'This is a demo. Accounts aren’t live yet, so nothing was sent or saved.',
    show: 'Show', hide: 'Hide',
    email: 'Email', password: 'Password',
    google: 'Continue with Google', apple: 'Continue with Apple', or: 'or use your email',
    errors: { email: 'Enter a valid email address.', password: 'Use at least 8 characters, including a number.', name: 'Please enter your name.', terms: 'Please accept the terms to continue.' },
    aside: { note: 'acha ustaad, munasib fees', caption: 'A student reading in class in Pakistan' },
    login: { title: 'Log in', lead: 'Log in to see your lessons and messages.', remember: 'Keep me logged in', forgot: 'Forgot password?', forgotNote: 'On the live site this sends a reset link to your email.', submit: 'Log in', switchText: 'New to Tutorista?', switchLink: 'Create an account', done: 'You’re logged in (demo)' },
    signup: {
      title: 'Create your account', lead: 'Free to join. You only pay for lessons you book.',
      role: 'I am', roles: { student: 'A student', parent: 'A parent', tutor: 'A tutor' },
      name: 'Full name', phone: 'Phone or WhatsApp', optional: 'optional', passwordHint: 'At least 8 characters, with a number',
      plan: 'Plan', planLater: 'Decide later',
      termsA: 'I agree to the', termsLink: 'terms', termsB: 'and', privacyLink: 'privacy policy',
      submit: 'Create account', switchText: 'Already have an account?', switchLink: 'Log in', done: 'Account created (demo)',
    },
  },

  how: {
    hero: {
      kicker: 'How it works',
      titleA: 'Simple to start,',
      titleB: 'easy to stop',
      lead: 'There is no sign-up fee or contract. Tell us what you need and we send tutors who fit. You pay only for the lessons you take.',
      toc: { process: 'Process', checks: 'Tutor checks', subjects: 'Subjects', pricing: 'Fees', faq: 'Questions' },
      tocLabel: 'On this page',
    },
    process: {
      title: 'The process',
      lead: 'Most of it happens over email. You never pay before you have chosen a tutor.',
      cta: 'Start a request',
      stepOf: 'Step {n} of {total}',
      steps: [
        { title: 'Send a request', desc: 'Subject, level, board, goals and when you are free. Parents can request for a child, students for themselves.' },
        { title: 'Get a shortlist', desc: 'We reply with tested tutors who teach that syllabus and have time for you, each with their rate.' },
        { title: 'Book a first lesson', desc: 'Pick one and book a single lesson. If it clicks, set up a regular slot. If not, we suggest someone else.' },
        { title: 'Keep going at your pace', desc: 'A few lessons before an exam or a weekly slot all year. You pay for the lessons you take.' },
      ],
    },
    formats: {
      title: 'Live, online, one-to-one',
      online: { title: 'Live video lessons', desc: 'Live video lessons from home or a hostel room. Good for late evenings, and when the right tutor lives across town.' },
      home: { title: 'From anywhere in Pakistan', desc: 'All you need is a phone or laptop and a working internet connection. Parents can sit in on any lesson.' },
      onlineAlt: 'A student taking notes during an online lesson',
      homeAlt: 'A young student writing in his notebook',
    },
    checks: {
      kicker: 'Tutor checks',
      title: 'Five checks before anyone teaches',
      lead: 'The same steps for every tutor, whatever their degree or who they know.',
      items: [
        { title: 'Identity', desc: 'CNIC checked against the person who turns up to teach.' },
        { title: 'Qualifications', desc: 'We check every degree and certificate.' },
        { title: 'Subject test', desc: 'A written test in every subject and level they want to teach.' },
        { title: 'Interview', desc: 'We watch how clearly they explain a topic.' },
        { title: 'Trial lesson', desc: 'A supervised lesson with a real student before they go live.' },
      ],
      cta: 'Apply to teach',
    },
    subjects: { title: 'Subjects', lead: 'Pick one to start a request. Don’t see yours? Ask anyway.' },
    pricing: {
      title: 'What it costs',
      lead: 'One rule: the rate you see is the rate you pay.',
      students: { who: 'Students and parents', amount: 'Free', unit: 'to request and to book', points: ['Pay the tutor’s listed lesson rate', 'No booking fee, no markup', 'EasyPaisa, JazzCash, card or bank transfer'], cta: 'Request a tutor' },
      tutors: { who: 'Tutors', amount: '15%', unit: 'service fee per lesson', points: ['Keep 85% of your rate', 'Set your own rate and hours', 'No fee to apply'], cta: 'Apply to teach' },
    },
  },

  about: {
    hero: {
      kicker: 'About Tutorista',
      titleA: 'A good teacher shouldn’t depend on',
      titleB: 'who you know',
      p1: 'Most families find tutors through a cousin, a neighbour or an agency. Word of mouth is hit and miss, and agencies often take a large cut while telling parents little about who is teaching.',
      p2: 'Tutorista puts merit first. Every tutor is tested and verified, and fees are shown upfront. A tutor’s reputation comes from how well they teach.',
    },
    story: {
      kicker: 'What we want',
      title: 'Quality teaching at a price families can manage',
      body: 'Good teaching in Lahore is often priced for a few. A student in Johar Town deserves the same quality of teacher as one in DHA, without paying for an agency in between.',
      alt: 'Students listening in a classroom',
    },
    principles: {
      title: 'What we hold ourselves to',
      items: [
        { title: 'Merit decides who rises', desc: 'Tutors are recommended for how well they teach and how reliably they show up.' },
        { title: 'Checked, every time', desc: 'The same five checks for every tutor, whoever they are.' },
        { title: 'Made for Pakistani syllabuses', desc: 'Cambridge, Punjab and Federal Board, and the entry tests that come after.' },
        { title: 'Prices in the open', desc: 'Families see the tutor’s rate. Tutors know exactly what we keep.' },
      ],
    },
    team: {
      kicker: 'The team',
      title: 'The people building Tutorista',
      titleA: 'Behind every tutor,',
      titleEm: 'a team that checks first',
      big: ['Our', 'team'],
      more: 'More about us',
      members: {
        eshaal: { role: 'Chief Executive Officer', focus: 'Keeps the focus on families and tutors.' },
        asad: { role: 'Chief Technology Officer', focus: 'Builds matching, booking and payments.' },
        ali: { role: 'Head of Growth', focus: 'Works with schools and communities across Punjab.' },
        eesha: { role: 'Head of Operations', focus: 'Runs the tutor checks and keeps them consistent.' },
      },
    },
    cta: { title: 'Teach with us, or work with us', lead: 'Tutors can apply through our form. For partnerships or anything else, write to us and a founder will reply.', teach: 'Apply to teach', touch: 'Get in touch' },
  },

  contact: {
    kicker: { learner: 'Request a tutor', tutor: 'Apply to teach', other: 'Contact us' },
    title: { learner: 'Tell us what you need', tutor: 'Tell us what you teach', other: 'Write to us' },
    lead: { learner: 'A few details now saves a lot of back and forth later.', tutor: 'We will reply with the next step in our checks.', other: 'We read every message and reply by email.' },
    roles: { parent: 'I’m a parent', student: 'I’m a student', tutor: 'I want to teach', other: 'Something else' },
    who: 'Who is this for?',
    switch: { learner: 'Find a tutor', tutor: 'Become a tutor' },
    labels: {
      nameParent: 'Your name', name: 'Name', email: 'Email', level: 'Level', levelPlaceholder: 'Choose a level', subject: 'Subject',
      format: 'Where should lessons happen?', formats: { online: 'Online', home: 'At home', either: 'Either' },
      area: 'City and country', areaPh: 'e.g. Lahore, Dubai or London', phone: 'Phone or WhatsApp', optional: 'optional',
      teaches: 'Subjects and levels you teach', teachesPh: 'e.g. A Level Chemistry, FSc Biology', qualifications: 'Highest qualification',
      message: 'Message', anything: 'Anything else?', messagePh: 'Exam date, topics you are stuck on, days and times that suit you',
    },
    submit: { learner: 'Send request', tutor: 'Send application', other: 'Send message' },
    next: {
      one: ['You send this form.', 'It takes a minute and reaches us straight away.'],
      twoLearner: ['We reply by email', 'with tutors who fit, and their rates.'],
      twoTutor: ['We reply by email', 'to arrange your subject test and interview.'],
      three: ['You decide.', 'Nothing is booked or charged until you say so.'],
    },
    quick: {
      whatsapp: 'Chat on WhatsApp', whatsappNote: 'Quickest for short questions',
      email: 'Email us', emailNote: 'We reply within one working day',
      form: 'Request a tutor', formNote: 'Two minutes, tutors sent by email',
    },
    nextTitle: 'What happens next',
    preferEmail: 'Prefer plain email?',
    privacy: 'How we use your details',
    follow: 'Follow us',
    sent: { title: 'Shukriya, we have your request', body: 'A coordinator will reply within one working day with two or three tutors who fit your subject, level and timings.', fallback: 'Need to add something? Email', edit: 'Edit my details' },
  },

  privacy: {
    "title": "Privacy policy",
    "updated": "Last updated 22 December 2026",
    "summaryTitle": "In short",
    "contents": "On this page",
    "other": [
      "Read our terms of service",
      "/terms"
    ],
    "summary": [
      "We collect only what we need to find and run your lessons",
      "We never sell your data or show you ads",
      "Students under 18 use Tutorista with a parent or guardian",
      "You can see, correct, export or delete your data at any time"
    ],
    "sections": [
      {
        "id": "who",
        "h": "Who we are",
        "p": "Tutorista (“we”, “us”) runs this website and the tutoring service. We decide how your personal data is used, which makes us its controller under data protection law. You can reach us at the email address at the end of this page."
      },
      {
        "id": "collect",
        "h": "What we collect",
        "p": "We collect only what we need to match you with a tutor and run your lessons.",
        "list": [
          "Details you give us: name, email, phone or WhatsApp number, city, level, subject and your message",
          "Account details: name, email and a password, which we store only in scrambled (hashed) form",
          "Lesson details: bookings, lesson times, attendance and your tutor’s progress notes",
          "Payment details: amount, date and method. Card numbers are handled by the payment provider and never reach us",
          "Tutor applicants: degrees, test results, ID and references we check during vetting",
          "Device settings: language, currency and reading preferences, kept in your own browser"
        ]
      },
      {
        "id": "use",
        "h": "How we use it and why",
        "p": "We use your data only for these purposes, each with a legal basis.",
        "list": [
          "To find tutors and run your lessons, because you asked us to (contract)",
          "To take payments and keep records, because the law requires it (legal obligation)",
          "To check tutors and keep lessons safe (legitimate interest and safeguarding)",
          "To send lesson reminders and reports (contract)",
          "To send news or offers, only if you say yes, and you can stop at any time (consent)"
        ]
      },
      {
        "id": "children",
        "h": "Students under 18",
        "p": "Many of our students are under 18. A parent or guardian makes the request, agrees to our terms and can see every lesson report. We do not knowingly collect data from a child under 13 without a parent’s consent. Parents can ask us to delete their child’s data at any time."
      },
      {
        "id": "share",
        "h": "Who we share it with",
        "p": "We never sell your data and we do not work with advertising networks. We share only what is needed:",
        "list": [
          "With the tutor you choose: your first name, level, subject and goals",
          "With providers who work for us, such as email, hosting, video lessons and payments (for example EasyPaisa, JazzCash and card processors)",
          "With authorities, only when the law requires it"
        ]
      },
      {
        "id": "transfers",
        "h": "International transfers",
        "p": "We are based in Pakistan and some of our providers store data in other countries. If you live in the UK, the EU or elsewhere, your data may be handled outside your country. We only use providers that protect it with standard contractual clauses or equal safeguards."
      },
      {
        "id": "keep",
        "h": "How long we keep it",
        "p": "We keep data only as long as we need it, then delete it or make it anonymous.",
        "list": [
          "Enquiries: 12 months after we last hear from you",
          "Account and lesson records: while your account is open, and up to 2 years after",
          "Payment records: as long as tax law requires, usually 6 years"
        ]
      },
      {
        "id": "rights",
        "h": "Your rights",
        "p": "Wherever you live, you can ask us to:",
        "list": [
          "See the data we hold about you",
          "Correct anything that is wrong",
          "Delete your data",
          "Send you a copy in a common format",
          "Stop using it for a purpose, or withdraw your consent"
        ]
      },
      {
        "id": "complain",
        "h": "Questions and complaints",
        "p": "Email us and we will reply within 30 days. If you are in the UK or EU and are not happy with our answer, you can also complain to your data protection authority, such as the ICO in the UK."
      },
      {
        "id": "cookies",
        "h": "Cookies and local storage",
        "p": "We do not use advertising or tracking cookies. Your language, currency and reading settings are saved in your browser’s local storage so the site remembers them next time. You can remove them by clearing this site’s data in your browser."
      },
      {
        "id": "security",
        "h": "Keeping it safe",
        "p": "Every page is served over an encrypted connection, only the people who need your data can see it, and passwords are stored hashed. If a breach puts you at risk, we will tell you and the authorities as the law requires."
      },
      {
        "id": "changes",
        "h": "Changes to this policy",
        "p": "When we change this policy we update the date at the top. If the change is important, we email account holders before it takes effect."
      }
    ],
    "contact": "Questions about your privacy?",
    "contactCta": "Email us"
  },

  terms: {
    "title": "Terms of service",
    "updated": "Last updated 22 December 2026",
    "summaryTitle": "In short",
    "contents": "On this page",
    "other": [
      "Read our privacy policy",
      "/privacy"
    ],
    "summary": [
      "Requesting a tutor is free. You pay only the tutor’s listed rate",
      "Cancel or reschedule free up to 24 hours before a lesson",
      "Tutors keep 85% of their rate. Tutorista’s fee is 15%",
      "Students under 18 need a parent or guardian to agree"
    ],
    "sections": [
      {
        "id": "about",
        "h": "About these terms",
        "p": "These terms are an agreement between you and Tutorista for using this website and booking lessons. By using the service you agree to them. If you are under 18, a parent or guardian must agree to them for you."
      },
      {
        "id": "service",
        "h": "What Tutorista does",
        "p": "We find, test and match tutors, and help you arrange live online lessons. Tutors are independent teachers, not our employees. We check every tutor’s degree, subject knowledge and a demo lesson, but results depend on many things, so we cannot promise a particular grade."
      },
      {
        "id": "account",
        "h": "Your account",
        "p": "Keep your account details accurate and your password private. One account is for one person or family. Tell us straight away if you think someone else has used it."
      },
      {
        "id": "lessons",
        "h": "Booking and lessons",
        "p": "",
        "list": [
          "Lessons happen online at the time you agree with your tutor",
          "If a tutor is more than 10 minutes late or misses a lesson, you get a free replacement or a full refund",
          "Monthly plans renew each month until you pause or stop them"
        ]
      },
      {
        "id": "fees",
        "h": "Fees and payment",
        "p": "",
        "list": [
          "Every price is shown before you book. Students pay no booking fee",
          "Prices are set in Pakistani rupees. Prices in other currencies are estimates; your bank or card converts the rupee amount",
          "You pay in advance by EasyPaisa, JazzCash, card or bank transfer",
          "Tutors set their own rate. Tutorista keeps a 15% service fee from it"
        ]
      },
      {
        "id": "cancel",
        "h": "Cancellations and refunds",
        "p": "",
        "list": [
          "Cancel or reschedule free up to 24 hours before a lesson",
          "Within 24 hours, the lesson is charged, unless there is an emergency",
          "Stop a monthly plan at any time and ask for unused lessons to be refunded",
          "Refunds reach your original payment method within 7 working days"
        ]
      },
      {
        "id": "safety",
        "h": "Safe and respectful lessons",
        "p": "Students, parents and tutors treat each other with respect. Parents are always welcome to sit in. Tutors must not contact students under 18 outside the channels agreed with their parents. Report any concern to us and we will act on it within 24 hours."
      },
      {
        "id": "tutors",
        "h": "For tutors",
        "p": "",
        "list": [
          "Pass our checks before teaching, and keep your details up to date",
          "Turn up on time and keep student information private",
          "Your 15% service fee is taken from each lesson, and the rest is paid to you every month"
        ]
      },
      {
        "id": "content",
        "h": "Lesson materials",
        "p": "Notes and worksheets your tutor shares are for your own study. Please do not sell or publish them. The Tutorista name, website and design belong to us."
      },
      {
        "id": "liability",
        "h": "Our responsibility",
        "p": "We work hard to keep the service running and our tutors reliable. We are not responsible for losses outside our control, and our total responsibility is limited to what you paid us in the last 3 months. Nothing here removes rights you have by law."
      },
      {
        "id": "law",
        "h": "Governing law",
        "p": "These terms follow the law of Pakistan, and disputes go to the courts of Lahore. If you live in the UK or EU, you also keep the consumer protections of your own country."
      },
      {
        "id": "changes",
        "h": "Changes to these terms",
        "p": "We may update these terms. We update the date at the top and email account holders at least 14 days before an important change."
      }
    ],
    "contact": "Questions about these terms?",
    "contactCta": "Email us"
  },

  footer: {
    headline: ['Good teaching,', 'within reach'], made: 'Made in Lahore',
    groups: { nav: 'Navigation', socials: 'Socials', address: 'Address', legal: 'Legal', contact: 'Contact' },
    top: 'Back to the top',
    address: ['Tutorista', 'Lahore, Punjab', 'Pakistan'],
    philosophy: 'Philosophy',
    philosophyBody: 'Tutorista began with one belief: the best teacher should get the job, not the best-connected one. We check every tutor, show every fee, and keep the booking simple, so families can choose with confidence.',
    tagline: 'A tested tutor for your exact board and exam',
    cta: 'Request a tutor for free',
    subjects: 'Subjects',
    company: 'Tutorista',
    support: 'Support',
    social: 'Follow us',
    links: { home: 'Home', how: 'How it works', plans: 'Plans', subjects: 'Subjects', pricing: 'Fees', faq: 'Questions', about: 'About us', request: 'Request a tutor', teach: 'Apply to teach', login: 'Log in', contact: 'Contact', privacy: 'Privacy policy', terms: 'Terms of service' },
    place: 'Lahore, Pakistan',
    rights: 'All rights reserved. Exam board and university names and logos belong to their owners.',
  },

  notFound: { title: 'Oho, we couldn’t find that page', body: 'It may have moved. Try the home page or start a tutor request.', home: 'Go home', request: 'Request a tutor' },
}
