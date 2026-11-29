/* Generated from i18n.jsx by `npm run build` — edit the .jsx source, not this file. */
// i18n.jsx
// Language metadata + all site copy for Hebrew (he), Russian (ru),
// Azerbaijani (az) and Turkish (tr). The selected language lives in App state
// and is mirrored to <html lang/dir> and localStorage.
//
// Every language carries the full copy — brand, hero, about, all nine areas of
// guidance, contact and the legal disclaimer — so no section ever falls back to
// another language.

const LANG_STORAGE_KEY = 'or-vaderech-lang';
const LANGS = {
  he: {
    code: 'he',
    dir: 'rtl',
    name: 'עברית',
    english: 'Hebrew',
    title: 'אור ודרך — מיסטיק מרים | מדיום, ראייה רוחנית, קלפי טארוט וייעוץ רוחני'
  },
  ru: {
    code: 'ru',
    dir: 'ltr',
    name: 'Русский',
    english: 'Russian',
    title: 'Свет и путь — мистик Мирьям | медиум, духовное видение, Таро и духовное консультирование'
  },
  az: {
    code: 'az',
    dir: 'ltr',
    name: 'Azərbaycanca',
    english: 'Azerbaijani',
    title: 'İşıq və Yol — mistik Miriam | medium, ruhani baxış, tarot və ruhani məsləhət'
  },
  tr: {
    code: 'tr',
    dir: 'ltr',
    name: 'Türkçe',
    english: 'Turkish',
    title: 'Işık ve Yol — mistik Miriam | medyum, ruhsal görüş, tarot ve ruhsal danışmanlık'
  }
};
const LANG_ORDER = ['he', 'ru', 'az', 'tr'];

// Only a saved choice overrides the Hebrew default — never guess from the
// browser locale, so everyone lands on the brand's primary language.
function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && LANGS[saved]) return saved;
  } catch (e) {/* storage may be blocked on file:// — fall through */}
  return 'he';
}
const I18N = {
  // ── Hebrew ────────────────────────────────────────────────────────────────
  he: {
    meta: {
      title: 'אור ודרך — מיסטיק מרים | מדיום, ראייה רוחנית, קלפי טארוט וייעוץ רוחני',
      description: 'אור ודרך — מיסטיק מרים. מדיום, ראייה רוחנית וקלפי טארוט. ייעוץ רוחני, קריאה בקלפי טארוט, פתיחת דרך והכוונה אישית. 28 שנות ניסיון. קריאה גם דרך הטלפון או הוואטסאפ, מכל מקום בארץ.'
    },
    brand: {
      name: 'אור ודרך',
      focus: 'מיסטיק מרים | מדיום, ראייה רוחנית, קלפי טארוט וייעוץ רוחני',
      focusShort: 'מיסטיק מרים'
    },
    nav: {
      about: 'אודות',
      services: 'תחומי ייעוץ',
      oracle: 'קלף היום',
      voices: 'מילות לקוחות',
      contact: 'יצירת קשר',
      cta: 'תיאום ייעוץ',
      book: 'קביעת ייעוץ אישי',
      menuOpen: 'פתיחת תפריט',
      menuClose: 'סגירת תפריט',
      langLabel: 'בחירת שפה'
    },
    hero: {
      eyebrow: 'מיסטיק מרים · מדיום וראייה רוחנית',
      name: 'מיסטיק מרים | מדיום, ראייה רוחנית, קלפי טארוט וייעוץ רוחני',
      tagline: 'מרגישה שמשהו בחיים שלך חסום? עוברת תקופה קשה, חוסר מזל, בלבול, קשיים בזוגיות, במשפחה או בפרנסה? אני מציעה ייעוץ רוחני, קריאה בקלפי טארוט, פתיחת דרך והכוונה אישית במגוון תחומים בחיים.',
      remoteNote: 'אין צורך להגיע פיזית – ניתן לקבל קריאה בקלפי טארוט וייעוץ רוחני גם דרך הטלפון או הוואטסאפ, מכל מקום בארץ.',
      remoteLabel: 'ייעוץ מרחוק',
      ctaPrimary: 'קביעת ייעוץ אישי',
      ctaSecondary: 'שליפת קלף היום',
      meta: ['28 שנות ניסיון', 'עברית · רוסית · אזרית · טורקית', 'מענה אישי ודיסקרטי'],
      scroll: 'גלילה מטה'
    },
    about: {
      name: 'מיסטיק מרים',
      title: 'מיסטיק מרים',
      lede: 'מיסטיק מרים – מדיום, ראייה רוחנית וקלפי טארוט.',
      p1: 'בעלת מתנה רוחנית מהכוחות העליונים, עם 28 שנות ניסיון בתחום הרוחני. לאורך השנים עזרתי וליוויתי אנשים רבים ברגעים הקשים והמשמעותיים ביותר בחייהם.',
      p2: 'אני מאמינה במתנה שקיבלתי מהכוחות העליונים. כשאני רואה שיש ביכולתי לעזור, אני אומרת זאת בביטחון, נותנת את מלוא תשומת הלב ופועלת מכל הלב למען האדם שפונה אליי.',
      creds: [['28', 'שנות ניסיון בתחום הרוחני'], ['9', 'תחומי ייעוץ ועזרה'], ['∞', 'ליווי מכל הלב']],
      caption: '— מדיום · טארוט · ייעוץ רוחני —'
    },
    services: {
      title: 'תחומי הייעוץ והעזרה שלי',
      sub: 'התחומים שבהם אני רואה, מלווה ופותחת דרך — בייעוץ אישי, דיסקרטי ורגיש, בפגישה או מרחוק.',
      cta: 'לתיאום מפגש ←',
      note: '* מחירים בפרטי · פגישה אישית או שיחת ייעוץ טלפונית · השירות ניתן גם דרך הטלפון והוואטסאפ, מכל מקום בארץ',
      items: [{
        tag: 'ראייה ומדיום',
        title: 'ראייה רוחנית וייעוץ כמדיום',
        desc: 'ראייה רוחנית ומסרים מהכוחות העליונים, עם הקשבה עמוקה והכוונה כנה למה שעובר עלייך עכשיו.',
        features: ['ראייה רוחנית ומסרים', 'הכוונה אישית וכנה'],
        topic: 'ראייה רוחנית וייעוץ כמדיום'
      }, {
        tag: 'טארוט',
        title: 'קריאה בקלפי טארוט וייעוץ אינטואיטיבי',
        desc: 'פריסת קלפים שמאירה את התמונה, עונה על שאלות הלב ונותנת כיוון ברור להמשך הדרך.',
        features: ['קריאה בקלפי טארוט', 'ייעוץ אינטואיטיבי'],
        topic: 'קריאה בקלפי טארוט וייעוץ אינטואיטיבי'
      }, {
        tag: 'פתיחת דרך',
        title: 'פתיחת דרך והסרת חסימות בתקופות של קושי',
        desc: 'כשמשהו תקוע ולא זז — פתיחת דרך, שחרור חסימות והחזרת התנועה לחיים.',
        features: ['פתיחת דרך', 'שחרור חסימות'],
        topic: 'פתיחת דרך והסרת חסימות בתקופות של קושי'
      }, {
        tag: 'טיהור והגנה',
        title: 'טיהור אנרגטי והסרת עין הרע',
        desc: 'טיהור אנרגטי עמוק והסרת עין הרע, לחזרה לתחושת קלילות, רוגע וניקיון פנימי.',
        features: ['טיהור אנרגטי', 'הסרת עין הרע'],
        topic: 'טיהור אנרגטי והסרת עין הרע'
      }, {
        tag: 'אנרגיות שליליות',
        title: 'התמודדות עם תחושות של כישוף ואנרגיות שליליות',
        desc: 'בירור רגיש של תחושות כישוף ואנרגיות שליליות, והסרת ההשפעה בדרך בטוחה ומכילה.',
        features: ['בירור רגיש של התחושות', 'הסרת ההשפעה'],
        topic: 'התמודדות עם תחושות של כישוף ואנרגיות שליליות'
      }, {
        tag: 'זוגיות ומשפחה',
        title: 'חיזוק הזוגיות, שלום בית ומניעת פירוק משפחות',
        desc: 'ליווי במשבר זוגי, חיזוק הקשר ושלום בית — כולל ליווי בתהליכי גירושין כשצריך.',
        features: ['חיזוק הזוגיות ושלום בית', 'ליווי במשבר ובגירושין'],
        topic: 'חיזוק הזוגיות, שלום בית ומניעת פירוק משפחות / ליווי במשבר וגירושין'
      }, {
        tag: 'מזל ופרנסה',
        title: 'פתיחת מזל, שפע, פרנסה והצלחה בעסקים',
        desc: 'פתיחת מזל ושפע, הסרת תקיעות בפרנסה והכוונה להצלחה בעסקים ובמקום העבודה.',
        features: ['פתיחת מזל ושפע', 'הכוונה לפרנסה ולעסקים'],
        topic: 'פתיחת מזל, שפע, פרנסה והצלחה בעסקים'
      }, {
        tag: 'הכוונה במצבים מורכבים',
        title: 'הכוונה במצבים מורכבים, הסתבכויות ובעיות משפטיות',
        desc: 'בהירות והכוונה במצבים מורכבים, הסתבכויות ובעיות משפטיות — כולל חשש ממאסר.',
        features: ['בהירות במצבים מורכבים', 'הכוונה בבעיות משפטיות'],
        topic: 'הכוונה במצבים מורכבים, הסתבכויות ובעיות משפטיות, לרבות חשש ממאסר'
      }, {
        tag: 'אישי ודיסקרטי',
        title: 'ייעוץ אישי, דיסקרטי ורגיש',
        desc: 'שיחה אישית, דיסקרטית ורגישה — מקום בטוח לשתף, להתייעץ ולקבל כיוון.',
        features: ['שיחה אישית ודיסקרטית', 'הקשבה ורגישות'],
        topic: 'ייעוץ אישי, דיסקרטי ורגיש'
      }]
    },
    oracle: {
      title: 'קלף היום',
      sub: 'קחי רגע. נשמי עמוק. חשבי על שאלה אחת — ובחרי קלף.',
      cardNames: ['קלף ראשון', 'קלף שני', 'קלף שלישי'],
      drawAria: n => `${n} — שליפת קלף היום`,
      prompt: 'הקלפים מחכים. סמכי על הלב שלך — הוא יודע.',
      eyebrow: '— הקלף שלך היום —',
      again: 'שליפת קלף נוסף ↻'
    },
    voices: {
      title: 'מילים שנשארות איתי',
      prev: 'העדות הקודמת',
      next: 'העדות הבאה',
      dot: n => `עדות ${n}`,
      items: [{
        text: 'הגעתי במצב לב סוער ויצאתי עם בהירות שכבר חודשים חיפשתי. הקריאה הייתה מדויקת, רכה, ובדיוק במקום הנכון. אני חוזרת.',
        name: 'דנה ק.',
        city: 'תל אביב'
      }, {
        text: 'הרגשתי שמישהי באמת רואה אותי — לא מנחשת. הקלפים פתחו שיחה שלא ידעתי שאני צריכה. תודה גדולה.',
        name: 'מיכל ב.',
        city: 'חיפה'
      }, {
        text: 'באתי סקפטי לחלוטין. יצאתי עם תחושת ביטחון שלא הייתה לי כבר שנים. מעבר לקלפים, יש פה אדם שמקשיב לעומק.',
        name: 'יואב ש.',
        city: 'רעננה'
      }]
    },
    contact: {
      title: 'תיאום ייעוץ',
      sub: 'השאירי פרטים ואחזור אלייך בתוך 24 שעות. אם זה דחוף — אפשר גם בטלפון.',
      telephone: '— טלפון —',
      pending: '— יתעדכן בקרוב —',
      hours: 'זמינה ימים א׳–ה׳ · 10:00–21:00',
      waTitle: 'שליחת הודעה בוואטסאפ',
      waSub: 'מענה מהיר · ישירות לצ׳אט',
      waAria: 'פתיחת צ׳אט בוואטסאפ',
      name: 'שם מלא',
      namePh: 'שמך כאן',
      phone: 'טלפון',
      topic: 'סוג השירות',
      topicOther: 'אחר — אסביר בהודעה',
      message: 'משהו שתרצי לשתף לפני הפגישה?',
      messagePh: 'שאלה ראשונית, העדפת שעות, או כל דבר שירגיש לך נכון...',
      submit: 'שליחה ישירה לוואטסאפ',
      submitting: '✓ פותח שיחת WhatsApp לשליחה...',
      fine: 'בלחיצה על שליחה תיפתח שיחת WhatsApp עם כל הפרטים שמילאת ישירות לטלפון של מרים.',
      remoteNote: 'אין צורך להגיע פיזית – ניתן לקבל קריאה בקלפי טארוט וייעוץ רוחני גם דרך הטלפון או הוואטסאפ, מכל מקום בארץ.',
      remoteLabel: 'ייעוץ מרחוק',
      waIntro: 'שלום מרים, פנייה חדשה מאתר אור ודרך:',
      waName: '• שם מלא: ',
      waPhone: '• טלפון: ',
      waService: '• שירות מבוקש: ',
      waDetails: '• פרטים / שאלות: '
    },
    footer: {
      tag: 'מיסטיק מרים · מדיום, ראייה רוחנית, קלפי טארוט וייעוץ רוחני',
      fine: 'כל הזכויות שמורות · נבנה באהבה בלילה כוכבים',
      disclaimerLabel: 'הבהרה',
      disclaimer: 'הייעוץ הרוחני נועד להכוונה ותמיכה אישית, אינו תחליף לייעוץ משפטי, רפואי או מקצועי, ואינו מבטיח תוצאות מסוימות.'
    },
    wa: {
      float: 'צ׳אט בוואטסאפ'
    }
  },
  // ── Russian ───────────────────────────────────────────────────────────────
  ru: {
    meta: {
      title: 'Свет и путь — мистик Мирьям | медиум, духовное видение, Таро и духовное консультирование',
      description: 'Свет и путь — мистик Мирьям. Медиум, духовное видение и карты Таро. Духовное консультирование, чтение Таро, открытие пути и личное руководство. 28 лет практики. Консультация также по телефону и в WhatsApp — из любой точки страны.'
    },
    brand: {
      name: 'Свет и путь',
      focus: 'мистик Мирьям | медиум, духовное видение, Таро и духовное консультирование',
      focusShort: 'мистик Мирьям'
    },
    nav: {
      about: 'Обо мне',
      services: 'Сферы помощи',
      oracle: 'Карта дня',
      voices: 'Отзывы',
      contact: 'Контакты',
      cta: 'Записаться',
      book: 'Записаться на консультацию',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
      langLabel: 'Выбор языка'
    },
    hero: {
      eyebrow: 'мистик Мирьям · медиум и духовное видение',
      name: 'мистик Мирьям | медиум, духовное видение, Таро и духовное консультирование',
      tagline: 'Чувствуете, что в вашей жизни что-то заблокировано? Переживаете трудный период, полосу невезения, растерянность, сложности в отношениях, в семье или с заработком? Я предлагаю духовное консультирование, чтение карт Таро, открытие пути и личное руководство в разных сферах жизни.',
      remoteNote: 'Приходить лично не нужно — чтение Таро и духовную консультацию можно получить по телефону или в WhatsApp из любой точки страны.',
      remoteLabel: 'Консультации на расстоянии',
      ctaPrimary: 'Записаться на консультацию',
      ctaSecondary: 'Вытянуть карту дня',
      meta: ['28 лет практики', 'иврит · русский · азербайджанский · турецкий', 'лично и конфиденциально'],
      scroll: 'Прокрутить вниз'
    },
    about: {
      name: 'мистик Мирьям',
      title: 'мистик Мирьям',
      lede: 'мистик Мирьям — медиум, духовное видение и карты Таро.',
      p1: 'Я обладаю духовным даром от высших сил и 28 лет работаю в духовной сфере. Все эти годы я помогала и сопровождала многих людей в самые трудные и важные моменты их жизни.',
      p2: 'Я верю в дар, полученный мною от высших сил. Когда я вижу, что могу помочь, я говорю об этом уверенно, отдаю всё своё внимание и действую от всего сердца ради человека, который ко мне обратился.',
      creds: [['28', 'лет в духовной практике'], ['9', 'сфер помощи'], ['∞', 'сопровождение от всего сердца']],
      caption: '— медиум · Таро · духовное консультирование —'
    },
    services: {
      title: 'Сферы консультирования и помощи',
      sub: 'Направления, в которых я вижу, сопровождаю и открываю путь — лично, конфиденциально и бережно, при встрече или на расстоянии.',
      cta: 'Записаться на встречу →',
      note: '* Стоимость обсуждается индивидуально · личная встреча или консультация по телефону · доступно также по телефону и в WhatsApp из любой точки страны',
      items: [{
        tag: 'Медиум',
        title: 'Духовное видение и консультация как медиум',
        desc: 'Духовное видение и послания от высших сил, глубокое слушание и честное руководство в том, что происходит с вами сейчас.',
        features: ['Духовное видение и послания', 'Честное личное руководство'],
        topic: 'Духовное видение и консультация как медиум'
      }, {
        tag: 'Таро',
        title: 'Чтение карт Таро и интуитивное руководство',
        desc: 'Расклад, который освещает ситуацию, отвечает на вопросы сердца и даёт ясное направление дальше.',
        features: ['Чтение карт Таро', 'Интуитивное руководство'],
        topic: 'Чтение карт Таро и интуитивное руководство'
      }, {
        tag: 'Открытие пути',
        title: 'Открытие пути и снятие блоков в трудные периоды',
        desc: 'Когда всё стоит на месте — открываю путь, снимаю блоки и возвращаю движение в жизнь.',
        features: ['Открытие пути', 'Снятие блоков'],
        topic: 'Открытие пути и снятие блоков в трудные периоды'
      }, {
        tag: 'Очищение и защита',
        title: 'Энергетическое очищение и снятие сглаза',
        desc: 'Глубокое энергетическое очищение и снятие сглаза — возвращение лёгкости, покоя и внутренней чистоты.',
        features: ['Энергетическое очищение', 'Снятие сглаза'],
        topic: 'Энергетическое очищение и снятие сглаза'
      }, {
        tag: 'Негативные энергии',
        title: 'Работа с ощущением колдовства и негативных энергий',
        desc: 'Бережное исследование ощущений колдовства и негативных энергий и снятие влияния безопасным, поддерживающим способом.',
        features: ['Бережное исследование', 'Снятие негативного влияния'],
        topic: 'Работа с ощущением колдовства и негативных энергий'
      }, {
        tag: 'Пара и семья',
        title: 'Укрепление отношений, мир в доме и предотвращение распада семьи',
        desc: 'Сопровождение в кризисе отношений, укрепление связи и мир в доме — включая поддержку при разводе, когда это необходимо.',
        features: ['Укрепление отношений и мир в доме', 'Поддержка в кризисе и при разводе'],
        topic: 'Укрепление отношений, мир в доме и предотвращение распада семьи / поддержка в кризисе и при разводе'
      }, {
        tag: 'Удача и достаток',
        title: 'Открытие удачи, изобилия, заработка и успеха в делах',
        desc: 'Открытие удачи и изобилия, снятие застоя в заработке и руководство к успеху в бизнесе и на работе.',
        features: ['Удача и изобилие', 'Заработок и успех в делах'],
        topic: 'Открытие удачи, изобилия, заработка и успеха в делах'
      }, {
        tag: 'Сложные ситуации',
        title: 'Руководство в сложных ситуациях, запутанных делах и юридических вопросах',
        desc: 'Ясность и руководство в сложных ситуациях, запутанных делах и юридических вопросах — включая страх тюремного заключения.',
        features: ['Ясность в сложных ситуациях', 'Руководство в юридических вопросах'],
        topic: 'Руководство в сложных ситуациях, запутанных делах и юридических вопросах, включая страх тюремного заключения'
      }, {
        tag: 'Лично и деликатно',
        title: 'Личная, конфиденциальная и деликатная консультация',
        desc: 'Личный, конфиденциальный и деликатный разговор — безопасное место, чтобы поделиться, спросить совета и получить направление.',
        features: ['Личный и конфиденциальный разговор', 'Внимание и деликатность'],
        topic: 'Личная, конфиденциальная и деликатная консультация'
      }]
    },
    oracle: {
      title: 'Карта дня',
      sub: 'Остановитесь на мгновение. Сделайте глубокий вдох. Подумайте об одном вопросе — и выберите карту.',
      cardNames: ['первая карта', 'вторая карта', 'третья карта'],
      drawAria: n => `${n} — вытянуть карту дня`,
      prompt: 'Карты ждут. Доверьтесь сердцу — оно знает.',
      eyebrow: '— Ваша карта на сегодня —',
      again: 'Вытянуть ещё карту ↻'
    },
    voices: {
      title: 'Слова, которые остаются со мной',
      prev: 'Предыдущий отзыв',
      next: 'Следующий отзыв',
      dot: n => `Отзыв ${n}`,
      items: [{
        text: 'Я пришла с бурей в сердце, а ушла с ясностью, которую искала месяцами. Расклад был точным, мягким и ровно там, где нужно. Я возвращаюсь.',
        name: 'Дана К.',
        city: 'Тель-Авив'
      }, {
        text: 'Я почувствовала, что меня действительно видят — а не угадывают. Карты открыли разговор, о котором я не знала, что он мне нужен. Большое спасибо.',
        name: 'Михаль Б.',
        city: 'Хайфа'
      }, {
        text: 'Пришёл полным скептиком. Ушёл с чувством уверенности, которого не было много лет. Помимо карт, здесь есть человек, который слушает глубоко.',
        name: 'Йоав Ш.',
        city: 'Раанана'
      }]
    },
    contact: {
      title: 'Запись на консультацию',
      sub: 'Оставьте свои данные, и я вернусь к вам в течение 24 часов. Если срочно — можно позвонить.',
      telephone: '— Телефон —',
      pending: '— скоро появится —',
      hours: 'Воскресенье–четверг · 10:00–21:00',
      waTitle: 'Написать в WhatsApp',
      waSub: 'Быстрый ответ · сразу в чат',
      waAria: 'Открыть чат WhatsApp',
      name: 'Имя и фамилия',
      namePh: 'Ваше имя',
      phone: 'Телефон',
      topic: 'Услуга',
      topicOther: 'Другое — объясню в сообщении',
      message: 'Что-то, чем хотите поделиться до встречи?',
      messagePh: 'Первый вопрос, удобное время или что угодно, что вам откликается…',
      submit: 'Отправить в WhatsApp',
      submitting: '✓ Открываю WhatsApp для отправки…',
      fine: 'При отправке откроется чат WhatsApp со всеми данными, которые вы заполнили, — сразу на телефон Мирьям.',
      remoteNote: 'Приходить лично не нужно — чтение Таро и духовную консультацию можно получить по телефону или в WhatsApp из любой точки страны.',
      remoteLabel: 'Консультации на расстоянии',
      waIntro: 'Здравствуйте, Мирьям! Новая заявка с сайта «Свет и путь»:',
      waName: '• Имя: ',
      waPhone: '• Телефон: ',
      waService: '• Услуга: ',
      waDetails: '• Подробности / вопросы: '
    },
    footer: {
      tag: 'мистик Мирьям · медиум, духовное видение, Таро и духовное консультирование',
      fine: 'Все права защищены · сделано с любовью под звёздным небом',
      disclaimerLabel: 'Важно знать',
      disclaimer: 'Духовная консультация предназначена для личного руководства и поддержки, не заменяет юридическую, медицинскую или профессиональную помощь и не гарантирует конкретных результатов.'
    },
    wa: {
      float: 'Чат в WhatsApp'
    }
  },
  // ── Azerbaijani ───────────────────────────────────────────────────────────
  az: {
    meta: {
      title: 'İşıq və Yol — mistik Miriam | medium, ruhani baxış, tarot və ruhani məsləhət',
      description: 'İşıq və Yol — mistik Miriam. Medium, ruhani baxış və tarot kartları. Ruhani məsləhət, tarot oxuması, yol açma və şəxsi istiqamət. 28 illik təcrübə. Məsləhət telefon və WhatsApp vasitəsilə də — ölkənin istənilən yerindən.'
    },
    brand: {
      name: 'İşıq və Yol',
      focus: 'mistik Miriam | medium, ruhani baxış, tarot və ruhani məsləhət',
      focusShort: 'mistik Miriam'
    },
    nav: {
      about: 'Haqqımda',
      services: 'Məsləhət sahələri',
      oracle: 'Günün kartı',
      voices: 'Rəylər',
      contact: 'Əlaqə',
      cta: 'Randevu',
      book: 'Şəxsi randevu al',
      menuOpen: 'Menyunu aç',
      menuClose: 'Menyunu bağla',
      langLabel: 'Dil seçimi'
    },
    hero: {
      eyebrow: 'mistik Miriam · medium və ruhani baxış',
      name: 'mistik Miriam | medium, ruhani baxış, tarot və ruhani məsləhət',
      tagline: 'Həyatınızda nəyinsə bağlandığını hiss edirsiniz? Çətin bir dövr, bədbəxtlik, qarışıqlıq, münasibətlərdə, ailədə və ya dolanışıqda çətinliklər yaşayırsınız? Mən ruhani məsləhət, tarot kartı oxuması, yol açma və həyatın müxtəlif sahələrində şəxsi istiqamətləndirmə təklif edirəm.',
      remoteNote: 'Fiziki olaraq gəlməyə ehtiyac yoxdur — tarot oxuması və ruhani məsləhəti telefon və ya WhatsApp vasitəsilə ölkənin istənilən yerindən ala bilərsiniz.',
      remoteLabel: 'Məsafədən məsləhət',
      ctaPrimary: 'Şəxsi randevu al',
      ctaSecondary: 'Günün kartını çək',
      meta: ['28 illik təcrübə', 'ivrit · rus · azərbaycan · türk', 'fərdi və məxfi'],
      scroll: 'Aşağı sürüşdür'
    },
    about: {
      name: 'mistik Miriam',
      title: 'mistik Miriam',
      lede: 'mistik Miriam — medium, ruhani baxış və tarot kartları.',
      p1: 'Ali qüvvələrdən ruhani hədiyyəyə sahibəm və 28 ildir ruhani sahədə çalışıram. Bu illər ərzində bir çox insana həyatlarının ən çətin və ən əhəmiyyətli anlarında kömək etdim və onları müşayiət etdim.',
      p2: 'Ali qüvvələrdən aldığım hədiyyəyə inanıram. Kömək edə biləcəyimi görəndə bunu inamla deyirəm, bütün diqqətimi verirəm və mənə müraciət edən insan üçün bütün qəlbimlə çalışıram.',
      creds: [['28', 'ruhani sahədə illik təcrübə'], ['9', 'məsləhət sahəsi'], ['∞', 'bütün qəlblə müşayiət']],
      caption: '— medium · tarot · ruhani məsləhət —'
    },
    services: {
      title: 'Məsləhət və kömək sahələrim',
      sub: 'Gördüyüm, müşayiət etdiyim və yol açdığım sahələr — fərdi, məxfi və həssas yanaşma ilə, görüşdə və ya məsafədən.',
      cta: 'Görüş üçün randevu →',
      note: '* Qiymətlər fərdi qaydada · şəxsi görüş və ya telefonla məsləhət · telefon və WhatsApp vasitəsilə də, ölkənin istənilən yerindən mümkündür',
      items: [{
        tag: 'Medium',
        title: 'Ruhani baxış və medium kimi məsləhət',
        desc: 'Ali qüvvələrdən gələn ruhani baxış və mesajlar, dərin dinləmə və indi yaşadığınız hər şeyə səmimi istiqamət.',
        features: ['Ruhani baxış və mesajlar', 'Səmimi fərdi istiqamət'],
        topic: 'Ruhani baxış və medium kimi məsləhət'
      }, {
        tag: 'Tarot',
        title: 'Tarot kartı oxuması və intuitiv istiqamət',
        desc: 'Vəziyyəti işıqlandıran, qəlbin suallarına cavab verən və irəli yol üçün aydın istiqamət göstərən açılım.',
        features: ['Tarot kartı oxuması', 'İntuitiv istiqamət'],
        topic: 'Tarot kartı oxuması və intuitiv istiqamət'
      }, {
        tag: 'Yol açma',
        title: 'Çətin dövrlərdə yol açma və maneələrin aradan qaldırılması',
        desc: 'Hər şey dayandıqda — yol açıram, maneələri götürürəm və həyata hərəkəti qaytarıram.',
        features: ['Yol açma', 'Maneələrin aradan qaldırılması'],
        topic: 'Çətin dövrlərdə yol açma və maneələrin aradan qaldırılması'
      }, {
        tag: 'Təmizlənmə və qorunma',
        title: 'Enerji təmizlənməsi və nəzərin aradan qaldırılması',
        desc: 'Dərin enerji təmizlənməsi və nəzərin götürülməsi — yüngüllük, sakitlik və daxili saflığa qayıdış.',
        features: ['Enerji təmizlənməsi', 'Nəzərin aradan qaldırılması'],
        topic: 'Enerji təmizlənməsi və nəzərin aradan qaldırılması'
      }, {
        tag: 'Mənfi enerjilər',
        title: 'Sehr və mənfi enerji hissləri ilə iş',
        desc: 'Sehr və mənfi enerji hisslərinin həssas araşdırılması və təsirin təhlükəsiz, dəstəkləyici şəkildə aradan qaldırılması.',
        features: ['Həssas araşdırma', 'Mənfi təsirin aradan qaldırılması'],
        topic: 'Sehr və mənfi enerji hissləri ilə iş'
      }, {
        tag: 'Cütlük və ailə',
        title: 'Münasibətlərin gücləndirilməsi, evdə sülh və ailənin dağılmasının qarşısının alınması',
        desc: 'Münasibət böhranında müşayiət, bağların gücləndirilməsi və evdə sülh — lazım olduqda boşanma prosesində dəstək daxil.',
        features: ['Münasibətlərin gücləndirilməsi', 'Böhranda və boşanmada dəstək'],
        topic: 'Münasibətlərin gücləndirilməsi, evdə sülh və ailənin dağılmasının qarşısının alınması / böhran və boşanmada müşayiət'
      }, {
        tag: 'Şans və bərəkət',
        title: 'Şans, bolluq, dolanışıq və biznesdə uğurun açılması',
        desc: 'Şans və bolluğun açılması, dolanışıqdakı durğunluğun aradan qaldırılması və biznesdə, işdə uğura istiqamət.',
        features: ['Şans və bolluq', 'Dolanışıq və biznesdə uğur'],
        topic: 'Şans, bolluq, dolanışıq və biznesdə uğurun açılması'
      }, {
        tag: 'Mürəkkəb vəziyyətlər',
        title: 'Mürəkkəb vəziyyətlərdə, qarışıq işlərdə və hüquqi məsələlərdə istiqamət',
        desc: 'Mürəkkəb vəziyyətlərdə, qarışıq işlərdə və hüquqi məsələlərdə aydınlıq və istiqamət — həbs qorxusu da daxil olmaqla.',
        features: ['Mürəkkəb vəziyyətlərdə aydınlıq', 'Hüquqi məsələlərdə istiqamət'],
        topic: 'Mürəkkəb vəziyyətlərdə, qarışıq işlərdə və hüquqi məsələlərdə istiqamət, həbs qorxusu da daxil'
      }, {
        tag: 'Şəxsi və məxfi',
        title: 'Şəxsi, məxfi və həssas məsləhət',
        desc: 'Şəxsi, məxfi və həssas söhbət — paylaşmaq, məsləhət almaq və istiqamət tapmaq üçün təhlükəsiz məkan.',
        features: ['Şəxsi və məxfi söhbət', 'Diqqət və həssaslıq'],
        topic: 'Şəxsi, məxfi və həssas məsləhət'
      }]
    },
    oracle: {
      title: 'Günün kartı',
      sub: 'Bir an dayanın. Dərin nəfəs alın. Bir sual düşünün — və bir kart seçin.',
      cardNames: ['birinci kart', 'ikinci kart', 'üçüncü kart'],
      drawAria: n => `${n} — günün kartını çək`,
      prompt: 'Kartlar gözləyir. Qəlbinizə güvənin — o bilir.',
      eyebrow: '— Bugünkü kartınız —',
      again: 'Başqa kart çək ↻'
    },
    voices: {
      title: 'Məndə qalan sözlər',
      prev: 'Əvvəlki rəy',
      next: 'Növbəti rəy',
      dot: n => `Rəy ${n}`,
      items: [{
        text: 'Qəlbimdə fırtına ilə gəldim, aylarla axtardığım aydınlıqla ayrıldım. Oxuma dəqiq, yumşaq və tam yerində idi. Yenə gəlirəm.',
        name: 'Dana K.',
        city: 'Tel-Əviv'
      }, {
        text: 'Birinin məni həqiqətən gördüyünü hiss etdim — təxmin etmədiyini. Kartlar ehtiyacım olduğunu bilmədiyim bir söhbət açdı. Çox sağ olun.',
        name: 'Mixal B.',
        city: 'Xayfa'
      }, {
        text: 'Tam skeptik kimi gəldim. İllərlə hiss etmədiyim bir inamla ayrıldım. Kartlardan başqa, burada dərindən dinləyən bir insan var.',
        name: 'Yoav Ş.',
        city: 'Raanana'
      }]
    },
    contact: {
      title: 'Randevu alın',
      sub: 'Məlumatlarınızı buraxın, 24 saat ərzində sizə qayıdacağam. Təcili olarsa, telefonla da əlaqə saxlaya bilərsiniz.',
      telephone: '— Telefon —',
      pending: '— tezliklə —',
      hours: 'Bazar – cümə axşamı · 10:00–21:00',
      waTitle: 'WhatsApp mesajı göndər',
      waSub: 'Sürətli cavab · birbaşa çata',
      waAria: 'WhatsApp çatını aç',
      name: 'Ad və soyad',
      namePh: 'Adınız',
      phone: 'Telefon',
      topic: 'Xidmət',
      topicOther: 'Digər — mesajda izah edəcəyəm',
      message: 'Görüşdən əvvəl paylaşmaq istədiyiniz nəsə?',
      messagePh: 'İlk sualınız, uyğun saatlar və ya sizə doğru gələn hər şey…',
      submit: 'Birbaşa WhatsApp-a göndər',
      submitting: '✓ Göndərmək üçün WhatsApp açılır…',
      fine: 'Göndər düyməsinə basdıqda doldurduğunuz bütün məlumatlarla WhatsApp çatı açılır və birbaşa Miriamın telefonuna gedir.',
      remoteNote: 'Fiziki olaraq gəlməyə ehtiyac yoxdur — tarot oxuması və ruhani məsləhəti telefon və ya WhatsApp vasitəsilə ölkənin istənilən yerindən ala bilərsiniz.',
      remoteLabel: 'Məsafədən məsləhət',
      waIntro: 'Salam Miriam, İşıq və Yol saytından yeni müraciət:',
      waName: '• Ad və soyad: ',
      waPhone: '• Telefon: ',
      waService: '• İstənilən xidmət: ',
      waDetails: '• Təfərrüatlar / suallar: '
    },
    footer: {
      tag: 'mistik Miriam · medium, ruhani baxış, tarot və ruhani məsləhət',
      fine: 'Bütün hüquqlar qorunur · ulduzlu səma altında sevgi ilə hazırlanıb',
      disclaimerLabel: 'Qeyd',
      disclaimer: 'Ruhani məsləhət şəxsi istiqamətləndirmə və dəstək üçündür, hüquqi, tibbi və ya peşəkar məsləhətin əvəzi deyil və konkret nəticələrə zəmanət vermir.'
    },
    wa: {
      float: 'WhatsApp çatı'
    }
  },
  // ── Turkish ───────────────────────────────────────────────────────────────
  tr: {
    meta: {
      title: 'Işık ve Yol — mistik Miriam | medyum, ruhsal görüş, tarot ve ruhsal danışmanlık',
      description: 'Işık ve Yol — mistik Miriam. Medyum, ruhsal görüş ve tarot kartları. Ruhsal danışmanlık, tarot okuması, yol açma ve kişisel rehberlik. 28 yıllık deneyim. Danışmanlık telefon ve WhatsApp üzerinden de — ülkenin her yerinden.'
    },
    brand: {
      name: 'Işık ve Yol',
      focus: 'mistik Miriam | medyum, ruhsal görüş, tarot ve ruhsal danışmanlık',
      focusShort: 'mistik Miriam'
    },
    nav: {
      about: 'Hakkımda',
      services: 'Danışmanlık alanları',
      oracle: 'Günün Kartı',
      voices: 'Yorumlar',
      contact: 'İletişim',
      cta: 'Randevu',
      book: 'Kişisel randevu al',
      menuOpen: 'Menüyü aç',
      menuClose: 'Menüyü kapat',
      langLabel: 'Dil seçimi'
    },
    hero: {
      eyebrow: 'mistik Miriam · medyum ve ruhsal görüş',
      name: 'mistik Miriam | medyum, ruhsal görüş, tarot ve ruhsal danışmanlık',
      tagline: 'Hayatınızda bir şeyin tıkandığını mı hissediyorsunuz? Zor bir dönem, şanssızlık, kafa karışıklığı, ilişkilerde, ailede ya da geçimde zorluklar mı yaşıyorsunuz? Ruhsal danışmanlık, tarot kartı okuması, yol açma ve hayatın farklı alanlarında kişisel rehberlik sunuyorum.',
      remoteNote: 'Fiziken gelmenize gerek yok — tarot okuması ve ruhsal danışmanlığı telefon ya da WhatsApp üzerinden ülkenin her yerinden alabilirsiniz.',
      remoteLabel: 'Uzaktan danışmanlık',
      ctaPrimary: 'Kişisel randevu al',
      ctaSecondary: 'Günün kartını çek',
      meta: ['28 yıllık deneyim', 'İbranice · Rusça · Azerice · Türkçe', 'kişiye özel ve gizli'],
      scroll: 'Aşağı kaydır'
    },
    about: {
      name: 'mistik Miriam',
      title: 'mistik Miriam',
      lede: 'mistik Miriam — medyum, ruhsal görüş ve tarot kartları.',
      p1: 'Üst güçlerden gelen ruhsal bir armağana sahibim ve 28 yıldır ruhsal alanda çalışıyorum. Yıllar boyunca pek çok insana hayatlarının en zor ve en önemli anlarında yardım ettim, onlara eşlik ettim.',
      p2: 'Üst güçlerden aldığım armağana inanıyorum. Yardım edebileceğimi gördüğümde bunu güvenle söylerim, tüm dikkatimi veririm ve bana başvuran insan için bütün kalbimle çalışırım.',
      creds: [['28', 'yıl ruhsal deneyim'], ['9', 'danışmanlık alanı'], ['∞', 'bütün kalple eşlik']],
      caption: '— medyum · tarot · ruhsal danışmanlık —'
    },
    services: {
      title: 'Danışmanlık ve yardım alanlarım',
      sub: 'Gördüğüm, eşlik ettiğim ve yol açtığım alanlar — kişiye özel, gizli ve hassas bir yaklaşımla, görüşmede ya da uzaktan.',
      cta: 'Randevu al →',
      note: '* Fiyatlar özel olarak paylaşılır · yüz yüze görüşme ya da telefonla danışmanlık · telefon ve WhatsApp üzerinden de, ülkenin her yerinden mümkün',
      items: [{
        tag: 'Medyum',
        title: 'Ruhsal görüş ve medyum danışmanlığı',
        desc: 'Üst güçlerden gelen ruhsal görüş ve mesajlar, derin bir dinleme ve şu anda yaşadığınız her şeye içten bir rehberlik.',
        features: ['Ruhsal görüş ve mesajlar', 'İçten kişisel rehberlik'],
        topic: 'Ruhsal görüş ve medyum danışmanlığı'
      }, {
        tag: 'Tarot',
        title: 'Tarot kartı okuması ve sezgisel rehberlik',
        desc: 'Durumu aydınlatan, kalbin sorularını yanıtlayan ve ileri yol için net bir yön gösteren açılım.',
        features: ['Tarot kartı okuması', 'Sezgisel rehberlik'],
        topic: 'Tarot kartı okuması ve sezgisel rehberlik'
      }, {
        tag: 'Yol açma',
        title: 'Zor dönemlerde yol açma ve blokajları kaldırma',
        desc: 'Her şey durduğunda — yol açar, blokajları kaldırır ve hayata yeniden hareket kazandırırım.',
        features: ['Yol açma', 'Blokajları kaldırma'],
        topic: 'Zor dönemlerde yol açma ve blokajları kaldırma'
      }, {
        tag: 'Arınma ve koruma',
        title: 'Enerji temizliği ve nazarın kaldırılması',
        desc: 'Derin enerji temizliği ve nazarın kaldırılması — hafiflik, huzur ve içsel arınmışlığa dönüş.',
        features: ['Enerji temizliği', 'Nazarın kaldırılması'],
        topic: 'Enerji temizliği ve nazarın kaldırılması'
      }, {
        tag: 'Olumsuz enerjiler',
        title: 'Büyü ve olumsuz enerji hisleriyle çalışma',
        desc: 'Büyü ve olumsuz enerji hislerinin hassas bir şekilde araştırılması ve etkinin güvenli, destekleyici bir yolla kaldırılması.',
        features: ['Hassas araştırma', 'Olumsuz etkinin kaldırılması'],
        topic: 'Büyü ve olumsuz enerji hisleriyle çalışma'
      }, {
        tag: 'İlişki ve aile',
        title: 'İlişkiyi güçlendirme, ev huzuru ve ailenin dağılmasını önleme',
        desc: 'İlişki krizinde eşlik, bağın güçlendirilmesi ve ev huzuru — gerektiğinde boşanma sürecinde destek dahil.',
        features: ['İlişkiyi güçlendirme ve ev huzuru', 'Krizde ve boşanmada destek'],
        topic: 'İlişkiyi güçlendirme, ev huzuru ve ailenin dağılmasını önleme / kriz ve boşanmada eşlik'
      }, {
        tag: 'Şans ve bolluk',
        title: 'Şans, bolluk, geçim ve işte başarının açılması',
        desc: 'Şans ve bolluğun açılması, geçimdeki tıkanıklığın giderilmesi ve işte, ticarette başarıya yönlendirme.',
        features: ['Şans ve bolluk', 'Geçim ve işte başarı'],
        topic: 'Şans, bolluk, geçim ve işte başarının açılması'
      }, {
        tag: 'Karmaşık durumlar',
        title: 'Karmaşık durumlar, çıkmazlar ve hukuki konularda rehberlik',
        desc: 'Karmaşık durumlarda, çıkmazlarda ve hukuki konularda berraklık ve rehberlik — hapis korkusu da dahil.',
        features: ['Karmaşık durumlarda berraklık', 'Hukuki konularda rehberlik'],
        topic: 'Karmaşık durumlar, çıkmazlar ve hukuki konularda rehberlik, hapis korkusu dahil'
      }, {
        tag: 'Kişisel ve gizli',
        title: 'Kişisel, gizli ve hassas danışmanlık',
        desc: 'Kişisel, gizli ve hassas bir sohbet — paylaşmak, danışmak ve yön bulmak için güvenli bir alan.',
        features: ['Kişisel ve gizli sohbet', 'Özen ve hassasiyet'],
        topic: 'Kişisel, gizli ve hassas danışmanlık'
      }]
    },
    oracle: {
      title: 'Günün Kartı',
      sub: 'Bir an durun. Derin bir nefes alın. Tek bir soru düşünün — ve bir kart seçin.',
      cardNames: ['birinci kart', 'ikinci kart', 'üçüncü kart'],
      drawAria: n => `${n} — günün kartını çek`,
      prompt: 'Kartlar bekliyor. Kalbinize güvenin — o biliyor.',
      eyebrow: '— Bugünkü kartınız —',
      again: 'Başka bir kart çek ↻'
    },
    voices: {
      title: 'Bende kalan sözler',
      prev: 'Önceki yorum',
      next: 'Sonraki yorum',
      dot: n => `Yorum ${n}`,
      items: [{
        text: 'Kalp fırtınasıyla geldim, aylardır aradığım berraklıkla ayrıldım. Okuma isabetli, yumuşak ve tam yerindeydi. Geri dönüyorum.',
        name: 'Dana K.',
        city: 'Tel Aviv'
      }, {
        text: 'Birinin beni gerçekten gördüğünü hissettim — tahmin etmediğini. Kartlar, ihtiyacım olduğunu bilmediğim bir konuşma açtı. Çok teşekkürler.',
        name: 'Michal B.',
        city: 'Hayfa'
      }, {
        text: 'Tam bir şüpheci olarak geldim. Yıllardır hissetmediğim bir güvenle ayrıldım. Kartların ötesinde, burada derinlemesine dinleyen biri var.',
        name: 'Yoav S.',
        city: 'Ra’anana'
      }]
    },
    contact: {
      title: 'Randevu Alın',
      sub: 'Bilgilerinizi bırakın, 24 saat içinde size dönüş yapayım. Acilse telefonla da ulaşabilirsiniz.',
      telephone: '— Telefon —',
      pending: '— yakında —',
      hours: 'Pazar–Perşembe · 10:00–21:00',
      waTitle: 'WhatsApp mesajı gönder',
      waSub: 'Hızlı yanıt · doğrudan sohbete',
      waAria: 'WhatsApp sohbetini aç',
      name: 'Ad soyad',
      namePh: 'Adınız',
      phone: 'Telefon',
      topic: 'Hizmet',
      topicOther: 'Diğer — mesajda açıklarım',
      message: 'Görüşmeden önce paylaşmak istediğiniz bir şey?',
      messagePh: 'İlk sorunuz, tercih ettiğiniz saatler ya da size iyi gelen her şey…',
      submit: 'Doğrudan WhatsApp’a gönder',
      submitting: '✓ Göndermek için WhatsApp açılıyor…',
      fine: 'Gönder’e bastığınızda, doldurduğunuz tüm bilgilerle WhatsApp sohbeti açılır ve doğrudan Miriam’ın telefonuna gider.',
      remoteNote: 'Fiziken gelmenize gerek yok — tarot okuması ve ruhsal danışmanlığı telefon ya da WhatsApp üzerinden ülkenin her yerinden alabilirsiniz.',
      remoteLabel: 'Uzaktan danışmanlık',
      waIntro: 'Merhaba Miriam, Işık ve Yol sitesinden yeni bir talep:',
      waName: '• Ad soyad: ',
      waPhone: '• Telefon: ',
      waService: '• İstenen hizmet: ',
      waDetails: '• Ayrıntılar / sorular: '
    },
    footer: {
      tag: 'mistik Miriam · medyum, ruhsal görüş, tarot ve ruhsal danışmanlık',
      fine: 'Tüm hakları saklıdır · yıldızlı bir gökyüzü altında sevgiyle yapıldı',
      disclaimerLabel: 'Bilgilendirme',
      disclaimer: 'Ruhsal danışmanlık kişisel yönlendirme ve destek içindir; hukuki, tıbbi veya profesyonel danışmanlığın yerini almaz ve belirli sonuçlar garanti etmez.'
    },
    wa: {
      float: 'WhatsApp sohbeti'
    }
  }
};

// Shared React context so every section reads the same language + dictionary.
const LangContext = React.createContext({
  lang: 'he',
  dir: 'rtl',
  t: I18N.he,
  setLang: () => {},
  meta: LANGS.he
});
function useI18n() {
  return React.useContext(LangContext);
}
Object.assign(window, {
  LANG_STORAGE_KEY,
  LANGS,
  LANG_ORDER,
  I18N,
  getInitialLang,
  LangContext,
  useI18n
});
