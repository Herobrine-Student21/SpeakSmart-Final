// Language Data with comprehensive vocabulary
// Each phrase includes: native text, romanization (if applicable), and English translation

export const languages = [
  {
    id: "english",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    speechCode: "en-US",
    accents: [
      { id: "en-us", name: "American", region: "United States", speechCode: "en-US" },
      { id: "en-gb", name: "British", region: "United Kingdom", speechCode: "en-GB" },
      { id: "en-au", name: "Australian", region: "Australia", speechCode: "en-AU" }
    ]
  },
  {
    id: "japanese",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    speechCode: "ja-JP",
    accents: [
      { id: "ja-jp", name: "Standard", region: "Japan", speechCode: "ja-JP" }
    ]
  },
  {
    id: "korean",
    name: "Korean",
    nativeName: "한국어",
    flag: "🇰🇷",
    speechCode: "ko-KR",
    accents: [
      { id: "ko-kr", name: "Standard", region: "South Korea", speechCode: "ko-KR" }
    ]
  },
  {
    id: "chinese",
    name: "Chinese",
    nativeName: "中文",
    flag: "🇨🇳",
    speechCode: "zh-CN",
    accents: [
      { id: "zh-cn", name: "Mandarin", region: "Mainland China", speechCode: "zh-CN" },
      { id: "zh-tw", name: "Taiwanese", region: "Taiwan", speechCode: "zh-TW" }
    ]
  },
  {
    id: "spanish",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    speechCode: "es-ES",
    accents: [
      { id: "es-es", name: "Castilian", region: "Spain", speechCode: "es-ES" },
      { id: "es-mx", name: "Mexican", region: "Mexico", speechCode: "es-MX" }
    ]
  },
  {
    id: "french",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    speechCode: "fr-FR",
    accents: [
      { id: "fr-fr", name: "Parisian", region: "France", speechCode: "fr-FR" },
      { id: "fr-ca", name: "Canadian", region: "Canada", speechCode: "fr-CA" }
    ]
  },
  {
    id: "german",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    speechCode: "de-DE",
    accents: [
      { id: "de-de", name: "Standard", region: "Germany", speechCode: "de-DE" }
    ]
  },
  {
    id: "italian",
    name: "Italian",
    nativeName: "Italiano",
    flag: "🇮🇹",
    speechCode: "it-IT",
    accents: [
      { id: "it-it", name: "Standard", region: "Italy", speechCode: "it-IT" }
    ]
  },
  {
    id: "portuguese",
    name: "Portuguese",
    nativeName: "Português",
    flag: "🇧🇷",
    speechCode: "pt-BR",
    accents: [
      { id: "pt-br", name: "Brazilian", region: "Brazil", speechCode: "pt-BR" },
      { id: "pt-pt", name: "European", region: "Portugal", speechCode: "pt-PT" }
    ]
  },
  {
    id: "arabic",
    name: "Arabic",
    nativeName: "العربية",
    flag: "🇸🇦",
    speechCode: "ar-SA",
    accents: [
      { id: "ar-sa", name: "Saudi", region: "Saudi Arabia", speechCode: "ar-SA" }
    ]
  }
];

// Comprehensive vocabulary for each language
// Format: { native: "Native text", romanization: "How to pronounce", english: "English meaning", hint: "Pronunciation tip" }
export const vocabularyByLanguage = {
  japanese: {
    greetings: [
      { native: "おはよう", romanization: "Ohayō", english: "Good morning", hint: "Casual morning greeting" },
      { native: "おはようございます", romanization: "Ohayō gozaimasu", english: "Good morning (polite)", hint: "Polite form for formal situations" },
      { native: "こんにちは", romanization: "Konnichiwa", english: "Hello / Good afternoon", hint: "Standard greeting used during the day" },
      { native: "こんばんは", romanization: "Konbanwa", english: "Good evening", hint: "Evening greeting after sunset" },
      { native: "さようなら", romanization: "Sayōnara", english: "Goodbye", hint: "Formal farewell, often for long partings" },
      { native: "じゃあね", romanization: "Jā ne", english: "See you later", hint: "Casual goodbye among friends" },
      { native: "おやすみなさい", romanization: "Oyasuminasai", english: "Good night", hint: "Said before going to sleep" },
      { native: "はじめまして", romanization: "Hajimemashite", english: "Nice to meet you", hint: "Used when meeting someone for the first time" },
      { native: "よろしくおねがいします", romanization: "Yoroshiku onegaishimasu", english: "Please treat me well", hint: "Polite phrase used after introductions" },
      { native: "お元気ですか", romanization: "Ogenki desu ka", english: "How are you?", hint: "Polite inquiry about someone's health" }
    ],
    essentials: [
      { native: "ありがとう", romanization: "Arigatō", english: "Thank you", hint: "Casual thanks" },
      { native: "ありがとうございます", romanization: "Arigatō gozaimasu", english: "Thank you (polite)", hint: "Polite form of thanks" },
      { native: "すみません", romanization: "Sumimasen", english: "Excuse me / Sorry", hint: "Used to apologize or get attention" },
      { native: "ごめんなさい", romanization: "Gomen nasai", english: "I'm sorry", hint: "Apologizing for a mistake" },
      { native: "はい", romanization: "Hai", english: "Yes", hint: "Affirmative response" },
      { native: "いいえ", romanization: "Iie", english: "No", hint: "Negative response" },
      { native: "お願いします", romanization: "Onegaishimasu", english: "Please", hint: "Polite request" },
      { native: "どういたしまして", romanization: "Dō itashimashite", english: "You're welcome", hint: "Response to thanks" },
      { native: "分かりました", romanization: "Wakarimashita", english: "I understand", hint: "Confirming understanding" },
      { native: "分かりません", romanization: "Wakarimasen", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "私の名前は...です", romanization: "Watashi no namae wa ... desu", english: "My name is...", hint: "Standard self-introduction" },
      { native: "私は...から来ました", romanization: "Watashi wa ... kara kimashita", english: "I am from...", hint: "Saying where you're from" },
      { native: "日本語を勉強しています", romanization: "Nihongo o benkyō shite imasu", english: "I am studying Japanese", hint: "Describing your studies" },
      { native: "英語を話せます", romanization: "Eigo o hanasemasu", english: "I can speak English", hint: "Stating language ability" },
      { native: "よろしくお願いします", romanization: "Yoroshiku onegai shimasu", english: "Nice to meet you", hint: "Closing phrase after introduction" }
    ],
    numbers: [
      { native: "一", romanization: "Ichi", english: "One", hint: "Basic counting" },
      { native: "二", romanization: "Ni", english: "Two", hint: "Basic counting" },
      { native: "三", romanization: "San", english: "Three", hint: "Basic counting" },
      { native: "四", romanization: "Yon / Shi", english: "Four", hint: "Two readings exist" },
      { native: "五", romanization: "Go", english: "Five", hint: "Basic counting" },
      { native: "六", romanization: "Roku", english: "Six", hint: "Basic counting" },
      { native: "七", romanization: "Nana / Shichi", english: "Seven", hint: "Two readings exist" },
      { native: "八", romanization: "Hachi", english: "Eight", hint: "Basic counting" },
      { native: "九", romanization: "Kyū / Ku", english: "Nine", hint: "Two readings exist" },
      { native: "十", romanization: "Jū", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "いただきます", romanization: "Itadakimasu", english: "Let's eat / Bon appetit", hint: "Said before eating" },
      { native: "ごちそうさまでした", romanization: "Gochisōsama deshita", english: "Thank you for the meal", hint: "Said after eating" },
      { native: "おいしい", romanization: "Oishii", english: "Delicious", hint: "Praising food" },
      { native: "水をください", romanization: "Mizu o kudasai", english: "Water, please", hint: "Ordering water" },
      { native: "お会計をお願いします", romanization: "Okaikei o onegai shimasu", english: "Check, please", hint: "Asking for the bill" }
    ]
  },
  
  korean: {
    greetings: [
      { native: "안녕하세요", romanization: "Annyeonghaseyo", english: "Hello", hint: "Standard polite greeting" },
      { native: "안녕", romanization: "Annyeong", english: "Hi / Bye (casual)", hint: "Informal greeting among friends" },
      { native: "좋은 아침이에요", romanization: "Joeun achimieyo", english: "Good morning", hint: "Morning greeting" },
      { native: "안녕히 가세요", romanization: "Annyeonghi gaseyo", english: "Goodbye (to someone leaving)", hint: "Said when the other person is leaving" },
      { native: "안녕히 계세요", romanization: "Annyeonghi gyeseyo", english: "Goodbye (when you're leaving)", hint: "Said when you are leaving" },
      { native: "잘 자요", romanization: "Jal jayo", english: "Good night", hint: "Said before sleeping" },
      { native: "처음 뵙겠습니다", romanization: "Cheoeum boepgesseumnida", english: "Nice to meet you", hint: "Formal first meeting" },
      { native: "반갑습니다", romanization: "Bangapseumnida", english: "Nice to meet you", hint: "Standard polite form" },
      { native: "잘 지냈어요?", romanization: "Jal jinaesseoyo?", english: "How have you been?", hint: "Asking about someone's wellbeing" },
      { native: "오랜만이에요", romanization: "Oraenmanieyo", english: "Long time no see", hint: "Greeting after a while" }
    ],
    essentials: [
      { native: "감사합니다", romanization: "Gamsahamnida", english: "Thank you", hint: "Formal thanks" },
      { native: "고마워요", romanization: "Gomawoyo", english: "Thanks", hint: "Casual thanks" },
      { native: "죄송합니다", romanization: "Joesonghamnida", english: "I'm sorry", hint: "Formal apology" },
      { native: "미안해요", romanization: "Mianhaeyo", english: "Sorry", hint: "Casual apology" },
      { native: "네", romanization: "Ne", english: "Yes", hint: "Affirmative response" },
      { native: "아니요", romanization: "Aniyo", english: "No", hint: "Negative response" },
      { native: "주세요", romanization: "Juseyo", english: "Please give me", hint: "Polite request" },
      { native: "천만에요", romanization: "Cheonmaneyo", english: "You're welcome", hint: "Response to thanks" },
      { native: "알겠습니다", romanization: "Algesseumnida", english: "I understand", hint: "Formal understanding" },
      { native: "모르겠어요", romanization: "Moreugesseoyo", english: "I don't know", hint: "Expressing uncertainty" }
    ],
    selfIntro: [
      { native: "제 이름은 ...입니다", romanization: "Je ireumeun ... imnida", english: "My name is...", hint: "Formal self-introduction" },
      { native: "저는 ...에서 왔어요", romanization: "Jeoneun ... eseo wasseoyo", english: "I am from...", hint: "Saying where you're from" },
      { native: "한국어를 공부하고 있어요", romanization: "Hangugeoreul gongbuhago isseoyo", english: "I am studying Korean", hint: "Describing your studies" },
      { native: "만나서 반가워요", romanization: "Mannaseo bangawoyo", english: "Nice to meet you", hint: "Friendly meeting phrase" },
      { native: "잘 부탁드립니다", romanization: "Jal butakdeurimnida", english: "Please take care of me", hint: "Closing phrase" }
    ],
    numbers: [
      { native: "일/하나", romanization: "Il / Hana", english: "One", hint: "Sino-Korean / Native Korean" },
      { native: "이/둘", romanization: "I / Dul", english: "Two", hint: "Sino-Korean / Native Korean" },
      { native: "삼/셋", romanization: "Sam / Set", english: "Three", hint: "Sino-Korean / Native Korean" },
      { native: "사/넷", romanization: "Sa / Net", english: "Four", hint: "Sino-Korean / Native Korean" },
      { native: "오/다섯", romanization: "O / Daseot", english: "Five", hint: "Sino-Korean / Native Korean" },
      { native: "육/여섯", romanization: "Yuk / Yeoseot", english: "Six", hint: "Sino-Korean / Native Korean" },
      { native: "칠/일곱", romanization: "Chil / Ilgop", english: "Seven", hint: "Sino-Korean / Native Korean" },
      { native: "팔/여덟", romanization: "Pal / Yeodeol", english: "Eight", hint: "Sino-Korean / Native Korean" },
      { native: "구/아홉", romanization: "Gu / Ahop", english: "Nine", hint: "Sino-Korean / Native Korean" },
      { native: "십/열", romanization: "Sip / Yeol", english: "Ten", hint: "Sino-Korean / Native Korean" }
    ],
    food: [
      { native: "잘 먹겠습니다", romanization: "Jal meokgesseumnida", english: "I will eat well", hint: "Said before eating" },
      { native: "잘 먹었습니다", romanization: "Jal meogeosseumnida", english: "I ate well", hint: "Said after eating" },
      { native: "맛있어요", romanization: "Masisseoyo", english: "It's delicious", hint: "Praising food" },
      { native: "물 주세요", romanization: "Mul juseyo", english: "Water, please", hint: "Ordering water" },
      { native: "계산해 주세요", romanization: "Gyesanhae juseyo", english: "Check, please", hint: "Asking for the bill" }
    ]
  },

  chinese: {
    greetings: [
      { native: "你好", romanization: "Nǐ hǎo", english: "Hello", hint: "Standard greeting" },
      { native: "您好", romanization: "Nín hǎo", english: "Hello (formal)", hint: "Polite form for respect" },
      { native: "早上好", romanization: "Zǎoshang hǎo", english: "Good morning", hint: "Morning greeting" },
      { native: "下午好", romanization: "Xiàwǔ hǎo", english: "Good afternoon", hint: "Afternoon greeting" },
      { native: "晚上好", romanization: "Wǎnshàng hǎo", english: "Good evening", hint: "Evening greeting" },
      { native: "晚安", romanization: "Wǎn'ān", english: "Good night", hint: "Said before sleeping" },
      { native: "再见", romanization: "Zàijiàn", english: "Goodbye", hint: "Standard farewell" },
      { native: "拜拜", romanization: "Bàibài", english: "Bye bye", hint: "Casual farewell" },
      { native: "你好吗？", romanization: "Nǐ hǎo ma?", english: "How are you?", hint: "Asking about wellbeing" },
      { native: "很高兴认识你", romanization: "Hěn gāoxìng rènshi nǐ", english: "Nice to meet you", hint: "First meeting phrase" }
    ],
    essentials: [
      { native: "谢谢", romanization: "Xièxiè", english: "Thank you", hint: "Standard thanks" },
      { native: "非常感谢", romanization: "Fēicháng gǎnxiè", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "对不起", romanization: "Duìbùqǐ", english: "I'm sorry", hint: "Apologizing" },
      { native: "没关系", romanization: "Méi guānxi", english: "It's okay / No problem", hint: "Response to apology" },
      { native: "是", romanization: "Shì", english: "Yes", hint: "Affirmative" },
      { native: "不是", romanization: "Bú shì", english: "No", hint: "Negative" },
      { native: "请", romanization: "Qǐng", english: "Please", hint: "Polite request" },
      { native: "不客气", romanization: "Bú kèqi", english: "You're welcome", hint: "Response to thanks" },
      { native: "我懂了", romanization: "Wǒ dǒng le", english: "I understand", hint: "Confirming understanding" },
      { native: "我不懂", romanization: "Wǒ bù dǒng", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "我叫...", romanization: "Wǒ jiào...", english: "My name is...", hint: "Self-introduction" },
      { native: "我是...人", romanization: "Wǒ shì ... rén", english: "I am from...", hint: "Nationality/origin" },
      { native: "我在学中文", romanization: "Wǒ zài xué Zhōngwén", english: "I am learning Chinese", hint: "Describing studies" },
      { native: "我会说英语", romanization: "Wǒ huì shuō Yīngyǔ", english: "I can speak English", hint: "Language ability" },
      { native: "请多多指教", romanization: "Qǐng duōduō zhǐjiào", english: "Please teach me", hint: "Humble request for guidance" }
    ],
    numbers: [
      { native: "一", romanization: "Yī", english: "One", hint: "Basic counting" },
      { native: "二", romanization: "Èr", english: "Two", hint: "Basic counting" },
      { native: "三", romanization: "Sān", english: "Three", hint: "Basic counting" },
      { native: "四", romanization: "Sì", english: "Four", hint: "Basic counting" },
      { native: "五", romanization: "Wǔ", english: "Five", hint: "Basic counting" },
      { native: "六", romanization: "Liù", english: "Six", hint: "Basic counting" },
      { native: "七", romanization: "Qī", english: "Seven", hint: "Basic counting" },
      { native: "八", romanization: "Bā", english: "Eight", hint: "Basic counting" },
      { native: "九", romanization: "Jiǔ", english: "Nine", hint: "Basic counting" },
      { native: "十", romanization: "Shí", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "我开动了", romanization: "Wǒ kāidòng le", english: "Let's eat", hint: "Said before eating" },
      { native: "好吃", romanization: "Hǎo chī", english: "Delicious", hint: "Praising food" },
      { native: "请给我水", romanization: "Qǐng gěi wǒ shuǐ", english: "Water, please", hint: "Ordering water" },
      { native: "买单", romanization: "Mǎidān", english: "Check, please", hint: "Asking for the bill" },
      { native: "我吃饱了", romanization: "Wǒ chī bǎo le", english: "I'm full", hint: "After eating" }
    ]
  },

  spanish: {
    greetings: [
      { native: "Hola", romanization: "OH-lah", english: "Hello", hint: "Standard greeting" },
      { native: "Buenos días", romanization: "BWEH-nohs DEE-ahs", english: "Good morning", hint: "Morning greeting" },
      { native: "Buenas tardes", romanization: "BWEH-nahs TAR-dehs", english: "Good afternoon", hint: "Afternoon greeting" },
      { native: "Buenas noches", romanization: "BWEH-nahs NOH-chehs", english: "Good evening/night", hint: "Evening/night greeting" },
      { native: "Adiós", romanization: "ah-DYOHS", english: "Goodbye", hint: "Standard farewell" },
      { native: "Hasta luego", romanization: "AHS-tah LWEH-goh", english: "See you later", hint: "Casual farewell" },
      { native: "Hasta mañana", romanization: "AHS-tah mah-NYAH-nah", english: "See you tomorrow", hint: "Saying bye until tomorrow" },
      { native: "¿Cómo estás?", romanization: "KOH-moh ehs-TAHS", english: "How are you?", hint: "Informal inquiry" },
      { native: "¿Cómo está usted?", romanization: "KOH-moh ehs-TAH oos-TEHD", english: "How are you? (formal)", hint: "Formal inquiry" },
      { native: "Mucho gusto", romanization: "MOO-choh GOOS-toh", english: "Nice to meet you", hint: "First meeting phrase" }
    ],
    essentials: [
      { native: "Gracias", romanization: "GRAH-syahs", english: "Thank you", hint: "Standard thanks" },
      { native: "Muchas gracias", romanization: "MOO-chahs GRAH-syahs", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "Lo siento", romanization: "loh SYEHN-toh", english: "I'm sorry", hint: "Apologizing" },
      { native: "Perdón", romanization: "pehr-DOHN", english: "Excuse me / Pardon", hint: "Excusing oneself" },
      { native: "Sí", romanization: "see", english: "Yes", hint: "Affirmative" },
      { native: "No", romanization: "noh", english: "No", hint: "Negative" },
      { native: "Por favor", romanization: "pohr fah-BOHR", english: "Please", hint: "Polite request" },
      { native: "De nada", romanization: "deh NAH-dah", english: "You're welcome", hint: "Response to thanks" },
      { native: "Entiendo", romanization: "ehn-TYEHN-doh", english: "I understand", hint: "Confirming understanding" },
      { native: "No entiendo", romanization: "noh ehn-TYEHN-doh", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "Me llamo...", romanization: "meh YAH-moh", english: "My name is...", hint: "Self-introduction" },
      { native: "Soy de...", romanization: "soy deh", english: "I am from...", hint: "Stating origin" },
      { native: "Estoy aprendiendo español", romanization: "ehs-TOY ah-prehn-DYEHN-doh ehs-pah-NYOHL", english: "I am learning Spanish", hint: "Describing studies" },
      { native: "Hablo inglés", romanization: "AH-bloh een-GLEHS", english: "I speak English", hint: "Language ability" },
      { native: "Encantado/Encantada", romanization: "ehn-kahn-TAH-doh/dah", english: "Pleased to meet you", hint: "Use -o for male, -a for female" }
    ],
    numbers: [
      { native: "Uno", romanization: "OO-noh", english: "One", hint: "Basic counting" },
      { native: "Dos", romanization: "dohs", english: "Two", hint: "Basic counting" },
      { native: "Tres", romanization: "trehs", english: "Three", hint: "Basic counting" },
      { native: "Cuatro", romanization: "KWAH-troh", english: "Four", hint: "Basic counting" },
      { native: "Cinco", romanization: "SEEN-koh", english: "Five", hint: "Basic counting" },
      { native: "Seis", romanization: "says", english: "Six", hint: "Basic counting" },
      { native: "Siete", romanization: "SYEH-teh", english: "Seven", hint: "Basic counting" },
      { native: "Ocho", romanization: "OH-choh", english: "Eight", hint: "Basic counting" },
      { native: "Nueve", romanization: "NWEH-beh", english: "Nine", hint: "Basic counting" },
      { native: "Diez", romanization: "dyehs", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "¡Buen provecho!", romanization: "bwehn proh-BEH-choh", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "Está delicioso", romanization: "ehs-TAH deh-lee-SYOH-soh", english: "It's delicious", hint: "Praising food" },
      { native: "Agua, por favor", romanization: "AH-gwah pohr fah-BOHR", english: "Water, please", hint: "Ordering water" },
      { native: "La cuenta, por favor", romanization: "lah KWEHN-tah pohr fah-BOHR", english: "The check, please", hint: "Asking for the bill" },
      { native: "Estoy lleno/llena", romanization: "ehs-TOY YEH-noh/nah", english: "I'm full", hint: "After eating" }
    ]
  },

  french: {
    greetings: [
      { native: "Bonjour", romanization: "bohn-ZHOOR", english: "Hello / Good day", hint: "Standard daytime greeting" },
      { native: "Salut", romanization: "sah-LU", english: "Hi", hint: "Casual greeting" },
      { native: "Bonsoir", romanization: "bohn-SWAHR", english: "Good evening", hint: "Evening greeting" },
      { native: "Bonne nuit", romanization: "buhn NWEE", english: "Good night", hint: "Said before sleeping" },
      { native: "Au revoir", romanization: "oh ruh-VWAHR", english: "Goodbye", hint: "Standard farewell" },
      { native: "À bientôt", romanization: "ah byaN-TOH", english: "See you soon", hint: "Casual farewell" },
      { native: "À demain", romanization: "ah duh-MAN", english: "See you tomorrow", hint: "Until tomorrow" },
      { native: "Comment allez-vous?", romanization: "koh-mahn tah-lay VOO", english: "How are you? (formal)", hint: "Formal inquiry" },
      { native: "Comment ça va?", romanization: "koh-mahn sah VAH", english: "How's it going?", hint: "Informal inquiry" },
      { native: "Enchanté(e)", romanization: "ahn-shahn-TAY", english: "Nice to meet you", hint: "First meeting phrase" }
    ],
    essentials: [
      { native: "Merci", romanization: "mehr-SEE", english: "Thank you", hint: "Standard thanks" },
      { native: "Merci beaucoup", romanization: "mehr-SEE boh-KOO", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "Je suis désolé(e)", romanization: "zhuh swee day-zoh-LAY", english: "I'm sorry", hint: "Apologizing" },
      { native: "Excusez-moi", romanization: "ehk-skew-zay MWAH", english: "Excuse me", hint: "Getting attention" },
      { native: "Oui", romanization: "wee", english: "Yes", hint: "Affirmative" },
      { native: "Non", romanization: "nohn", english: "No", hint: "Negative" },
      { native: "S'il vous plaît", romanization: "seel voo PLEH", english: "Please", hint: "Polite request" },
      { native: "De rien", romanization: "duh RYAHN", english: "You're welcome", hint: "Response to thanks" },
      { native: "Je comprends", romanization: "zhuh kohm-PRAHN", english: "I understand", hint: "Confirming understanding" },
      { native: "Je ne comprends pas", romanization: "zhuh nuh kohm-PRAHN PAH", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "Je m'appelle...", romanization: "zhuh mah-PEHL", english: "My name is...", hint: "Self-introduction" },
      { native: "Je viens de...", romanization: "zhuh vyaN duh", english: "I come from...", hint: "Stating origin" },
      { native: "J'apprends le français", romanization: "zhah-PRAHN luh frahn-SEH", english: "I am learning French", hint: "Describing studies" },
      { native: "Je parle anglais", romanization: "zhuh PAHRL ahn-GLEH", english: "I speak English", hint: "Language ability" },
      { native: "Ravi(e) de vous rencontrer", romanization: "rah-VEE duh voo rahn-kohn-TRAY", english: "Pleased to meet you", hint: "Formal meeting phrase" }
    ],
    numbers: [
      { native: "Un", romanization: "aN", english: "One", hint: "Basic counting" },
      { native: "Deux", romanization: "duh", english: "Two", hint: "Basic counting" },
      { native: "Trois", romanization: "trwah", english: "Three", hint: "Basic counting" },
      { native: "Quatre", romanization: "KAH-truh", english: "Four", hint: "Basic counting" },
      { native: "Cinq", romanization: "saNk", english: "Five", hint: "Basic counting" },
      { native: "Six", romanization: "sees", english: "Six", hint: "Basic counting" },
      { native: "Sept", romanization: "seht", english: "Seven", hint: "Basic counting" },
      { native: "Huit", romanization: "weet", english: "Eight", hint: "Basic counting" },
      { native: "Neuf", romanization: "nuhf", english: "Nine", hint: "Basic counting" },
      { native: "Dix", romanization: "dees", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "Bon appétit!", romanization: "bohn ah-pay-TEE", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "C'est délicieux", romanization: "seh day-lee-SYUH", english: "It's delicious", hint: "Praising food" },
      { native: "De l'eau, s'il vous plaît", romanization: "duh LOH seel voo PLEH", english: "Water, please", hint: "Ordering water" },
      { native: "L'addition, s'il vous plaît", romanization: "lah-dee-SYOHN seel voo PLEH", english: "The check, please", hint: "Asking for the bill" },
      { native: "Je suis rassasié(e)", romanization: "zhuh swee rah-sah-ZYAY", english: "I'm full", hint: "After eating" }
    ]
  },

  german: {
    greetings: [
      { native: "Hallo", romanization: "HAH-loh", english: "Hello", hint: "Casual greeting" },
      { native: "Guten Tag", romanization: "GOO-ten TAHK", english: "Good day", hint: "Standard daytime greeting" },
      { native: "Guten Morgen", romanization: "GOO-ten MOR-gen", english: "Good morning", hint: "Morning greeting" },
      { native: "Guten Abend", romanization: "GOO-ten AH-bent", english: "Good evening", hint: "Evening greeting" },
      { native: "Gute Nacht", romanization: "GOO-teh NAHKHT", english: "Good night", hint: "Said before sleeping" },
      { native: "Auf Wiedersehen", romanization: "owf VEE-der-zay-en", english: "Goodbye", hint: "Standard farewell" },
      { native: "Tschüss", romanization: "chews", english: "Bye", hint: "Casual farewell" },
      { native: "Wie geht es Ihnen?", romanization: "vee gayt es EE-nen", english: "How are you? (formal)", hint: "Formal inquiry" },
      { native: "Wie geht's?", romanization: "vee gayts", english: "How's it going?", hint: "Informal inquiry" },
      { native: "Freut mich", romanization: "froyt mikh", english: "Nice to meet you", hint: "First meeting phrase" }
    ],
    essentials: [
      { native: "Danke", romanization: "DAHN-keh", english: "Thank you", hint: "Standard thanks" },
      { native: "Vielen Dank", romanization: "FEE-len DAHNK", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "Es tut mir leid", romanization: "es toot meer lyt", english: "I'm sorry", hint: "Apologizing" },
      { native: "Entschuldigung", romanization: "ent-SHOOL-di-goong", english: "Excuse me", hint: "Getting attention" },
      { native: "Ja", romanization: "yah", english: "Yes", hint: "Affirmative" },
      { native: "Nein", romanization: "nyn", english: "No", hint: "Negative" },
      { native: "Bitte", romanization: "BIT-teh", english: "Please / You're welcome", hint: "Polite word" },
      { native: "Gern geschehen", romanization: "gehrn geh-SHAY-en", english: "You're welcome", hint: "Response to thanks" },
      { native: "Ich verstehe", romanization: "ikh fehr-SHTAY-eh", english: "I understand", hint: "Confirming understanding" },
      { native: "Ich verstehe nicht", romanization: "ikh fehr-SHTAY-eh nikht", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "Ich heiße...", romanization: "ikh HY-seh", english: "My name is...", hint: "Self-introduction" },
      { native: "Ich komme aus...", romanization: "ikh KOH-meh ows", english: "I come from...", hint: "Stating origin" },
      { native: "Ich lerne Deutsch", romanization: "ikh LEHR-neh doytch", english: "I am learning German", hint: "Describing studies" },
      { native: "Ich spreche Englisch", romanization: "ikh SHPREH-kheh ENG-lish", english: "I speak English", hint: "Language ability" },
      { native: "Freut mich, Sie kennenzulernen", romanization: "froyt mikh zee KEH-nen-tsoo-lehr-nen", english: "Pleased to meet you", hint: "Formal meeting phrase" }
    ],
    numbers: [
      { native: "Eins", romanization: "eyns", english: "One", hint: "Basic counting" },
      { native: "Zwei", romanization: "tsvy", english: "Two", hint: "Basic counting" },
      { native: "Drei", romanization: "dry", english: "Three", hint: "Basic counting" },
      { native: "Vier", romanization: "feer", english: "Four", hint: "Basic counting" },
      { native: "Fünf", romanization: "fuunf", english: "Five", hint: "Basic counting" },
      { native: "Sechs", romanization: "zeks", english: "Six", hint: "Basic counting" },
      { native: "Sieben", romanization: "ZEE-ben", english: "Seven", hint: "Basic counting" },
      { native: "Acht", romanization: "ahkht", english: "Eight", hint: "Basic counting" },
      { native: "Neun", romanization: "noyn", english: "Nine", hint: "Basic counting" },
      { native: "Zehn", romanization: "tsayn", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "Guten Appetit!", romanization: "GOO-ten ah-peh-TEET", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "Es ist lecker", romanization: "es ist LEH-ker", english: "It's delicious", hint: "Praising food" },
      { native: "Wasser, bitte", romanization: "VAH-ser BIT-teh", english: "Water, please", hint: "Ordering water" },
      { native: "Die Rechnung, bitte", romanization: "dee REKH-noong BIT-teh", english: "The check, please", hint: "Asking for the bill" },
      { native: "Ich bin satt", romanization: "ikh bin zaht", english: "I'm full", hint: "After eating" }
    ]
  },

  italian: {
    greetings: [
      { native: "Ciao", romanization: "CHOW", english: "Hi / Bye", hint: "Casual greeting/farewell" },
      { native: "Buongiorno", romanization: "bwon-JOOR-noh", english: "Good morning/day", hint: "Daytime greeting" },
      { native: "Buonasera", romanization: "bwoh-nah-SEH-rah", english: "Good evening", hint: "Evening greeting" },
      { native: "Buonanotte", romanization: "bwoh-nah-NOHT-teh", english: "Good night", hint: "Said before sleeping" },
      { native: "Arrivederci", romanization: "ah-ree-veh-DEHR-chee", english: "Goodbye", hint: "Standard farewell" },
      { native: "A presto", romanization: "ah PREHS-toh", english: "See you soon", hint: "Casual farewell" },
      { native: "Come sta?", romanization: "KOH-meh STAH", english: "How are you? (formal)", hint: "Formal inquiry" },
      { native: "Come stai?", romanization: "KOH-meh STY", english: "How are you? (informal)", hint: "Informal inquiry" },
      { native: "Piacere", romanization: "pyah-CHEH-reh", english: "Nice to meet you", hint: "First meeting phrase" },
      { native: "Molto lieto", romanization: "MOHL-toh LYEH-toh", english: "Pleased to meet you", hint: "Formal meeting phrase" }
    ],
    essentials: [
      { native: "Grazie", romanization: "GRAH-tsyeh", english: "Thank you", hint: "Standard thanks" },
      { native: "Grazie mille", romanization: "GRAH-tsyeh MEE-leh", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "Mi dispiace", romanization: "mee dees-PYAH-cheh", english: "I'm sorry", hint: "Apologizing" },
      { native: "Scusi", romanization: "SKOO-zee", english: "Excuse me (formal)", hint: "Getting attention" },
      { native: "Sì", romanization: "see", english: "Yes", hint: "Affirmative" },
      { native: "No", romanization: "noh", english: "No", hint: "Negative" },
      { native: "Per favore", romanization: "pehr fah-VOH-reh", english: "Please", hint: "Polite request" },
      { native: "Prego", romanization: "PREH-goh", english: "You're welcome", hint: "Response to thanks" },
      { native: "Capisco", romanization: "kah-PEES-koh", english: "I understand", hint: "Confirming understanding" },
      { native: "Non capisco", romanization: "nohn kah-PEES-koh", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "Mi chiamo...", romanization: "mee KYAH-moh", english: "My name is...", hint: "Self-introduction" },
      { native: "Sono di...", romanization: "SOH-noh dee", english: "I am from...", hint: "Stating origin" },
      { native: "Sto imparando l'italiano", romanization: "stoh eem-pah-RAHN-doh lee-tah-LYAH-noh", english: "I am learning Italian", hint: "Describing studies" },
      { native: "Parlo inglese", romanization: "PAHR-loh een-GLEH-zeh", english: "I speak English", hint: "Language ability" }
    ],
    numbers: [
      { native: "Uno", romanization: "OO-noh", english: "One", hint: "Basic counting" },
      { native: "Due", romanization: "DOO-eh", english: "Two", hint: "Basic counting" },
      { native: "Tre", romanization: "treh", english: "Three", hint: "Basic counting" },
      { native: "Quattro", romanization: "KWAHT-troh", english: "Four", hint: "Basic counting" },
      { native: "Cinque", romanization: "CHEEN-kweh", english: "Five", hint: "Basic counting" },
      { native: "Sei", romanization: "say", english: "Six", hint: "Basic counting" },
      { native: "Sette", romanization: "SEHT-teh", english: "Seven", hint: "Basic counting" },
      { native: "Otto", romanization: "OHT-toh", english: "Eight", hint: "Basic counting" },
      { native: "Nove", romanization: "NOH-veh", english: "Nine", hint: "Basic counting" },
      { native: "Dieci", romanization: "DYEH-chee", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "Buon appetito!", romanization: "bwon ah-peh-TEE-toh", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "È delizioso", romanization: "eh deh-lee-TSYOH-zoh", english: "It's delicious", hint: "Praising food" },
      { native: "Acqua, per favore", romanization: "AHK-kwah pehr fah-VOH-reh", english: "Water, please", hint: "Ordering water" },
      { native: "Il conto, per favore", romanization: "eel KOHN-toh pehr fah-VOH-reh", english: "The check, please", hint: "Asking for the bill" }
    ]
  },

  portuguese: {
    greetings: [
      { native: "Olá", romanization: "oh-LAH", english: "Hello", hint: "Standard greeting" },
      { native: "Oi", romanization: "oy", english: "Hi", hint: "Casual greeting (Brazil)" },
      { native: "Bom dia", romanization: "bohm JEE-ah", english: "Good morning", hint: "Morning greeting" },
      { native: "Boa tarde", romanization: "BOH-ah TAR-jee", english: "Good afternoon", hint: "Afternoon greeting" },
      { native: "Boa noite", romanization: "BOH-ah NOY-chee", english: "Good evening/night", hint: "Evening greeting" },
      { native: "Tchau", romanization: "chow", english: "Bye", hint: "Casual farewell" },
      { native: "Até logo", romanization: "ah-TEH LOH-goo", english: "See you later", hint: "Standard farewell" },
      { native: "Como vai?", romanization: "KOH-moo vy", english: "How are you?", hint: "Informal inquiry" },
      { native: "Tudo bem?", romanization: "TOO-doo beng", english: "Everything good?", hint: "Common Brazilian greeting" },
      { native: "Prazer", romanization: "prah-ZEHR", english: "Nice to meet you", hint: "First meeting phrase" }
    ],
    essentials: [
      { native: "Obrigado/Obrigada", romanization: "oh-bree-GAH-doo/dah", english: "Thank you", hint: "Male/Female speaker" },
      { native: "Muito obrigado", romanization: "MWEEN-too oh-bree-GAH-doo", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "Desculpa", romanization: "desh-KOOL-pah", english: "Sorry", hint: "Apologizing" },
      { native: "Com licença", romanization: "kohm lee-SEN-sah", english: "Excuse me", hint: "Getting attention" },
      { native: "Sim", romanization: "seeng", english: "Yes", hint: "Affirmative" },
      { native: "Não", romanization: "nowng", english: "No", hint: "Negative" },
      { native: "Por favor", romanization: "pohr fah-VOHR", english: "Please", hint: "Polite request" },
      { native: "De nada", romanization: "jee NAH-dah", english: "You're welcome", hint: "Response to thanks" },
      { native: "Eu entendo", romanization: "eh-oo en-TEN-doo", english: "I understand", hint: "Confirming understanding" },
      { native: "Não entendo", romanization: "nowng en-TEN-doo", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "Meu nome é...", romanization: "meh-oo NOH-mee eh", english: "My name is...", hint: "Self-introduction" },
      { native: "Eu sou de...", romanization: "eh-oo soh jee", english: "I am from...", hint: "Stating origin" },
      { native: "Estou aprendendo português", romanization: "esh-TOH ah-pren-DEN-doo por-too-GEHZ", english: "I am learning Portuguese", hint: "Describing studies" },
      { native: "Eu falo inglês", romanization: "eh-oo FAH-loo een-GLEHZ", english: "I speak English", hint: "Language ability" }
    ],
    numbers: [
      { native: "Um", romanization: "oong", english: "One", hint: "Basic counting" },
      { native: "Dois", romanization: "doys", english: "Two", hint: "Basic counting" },
      { native: "Três", romanization: "treys", english: "Three", hint: "Basic counting" },
      { native: "Quatro", romanization: "KWAH-troo", english: "Four", hint: "Basic counting" },
      { native: "Cinco", romanization: "SEEN-koo", english: "Five", hint: "Basic counting" },
      { native: "Seis", romanization: "says", english: "Six", hint: "Basic counting" },
      { native: "Sete", romanization: "SEH-chee", english: "Seven", hint: "Basic counting" },
      { native: "Oito", romanization: "OY-too", english: "Eight", hint: "Basic counting" },
      { native: "Nove", romanization: "NOH-vee", english: "Nine", hint: "Basic counting" },
      { native: "Dez", romanization: "dehz", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "Bom apetite!", romanization: "bohm ah-peh-CHEE-chee", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "Está delicioso", romanization: "esh-TAH deh-lee-see-OH-zoo", english: "It's delicious", hint: "Praising food" },
      { native: "Água, por favor", romanization: "AH-gwah pohr fah-VOHR", english: "Water, please", hint: "Ordering water" },
      { native: "A conta, por favor", romanization: "ah KOHN-tah pohr fah-VOHR", english: "The check, please", hint: "Asking for the bill" }
    ]
  },

  arabic: {
    greetings: [
      { native: "السلام عليكم", romanization: "As-salāmu ʿalaykum", english: "Peace be upon you", hint: "Traditional greeting" },
      { native: "مرحبا", romanization: "Marḥaba", english: "Hello", hint: "Standard greeting" },
      { native: "صباح الخير", romanization: "Ṣabāḥ al-khayr", english: "Good morning", hint: "Morning greeting" },
      { native: "مساء الخير", romanization: "Masāʾ al-khayr", english: "Good evening", hint: "Evening greeting" },
      { native: "تصبح على خير", romanization: "Tuṣbiḥ ʿalā khayr", english: "Good night", hint: "Said before sleeping" },
      { native: "مع السلامة", romanization: "Maʿa as-salāma", english: "Goodbye", hint: "Standard farewell" },
      { native: "كيف حالك؟", romanization: "Kayfa ḥāluk?", english: "How are you?", hint: "Inquiry about wellbeing" },
      { native: "تشرفنا", romanization: "Tasharrafnā", english: "Nice to meet you", hint: "First meeting phrase" },
      { native: "أهلا وسهلا", romanization: "Ahlan wa sahlan", english: "Welcome", hint: "Welcoming someone" },
      { native: "إلى اللقاء", romanization: "Ilā al-liqāʾ", english: "See you later", hint: "Casual farewell" }
    ],
    essentials: [
      { native: "شكرا", romanization: "Shukran", english: "Thank you", hint: "Standard thanks" },
      { native: "شكرا جزيلا", romanization: "Shukran jazīlan", english: "Thank you very much", hint: "Strong gratitude" },
      { native: "آسف", romanization: "Āsif", english: "Sorry", hint: "Apologizing (male)" },
      { native: "عفوا", romanization: "ʿAfwan", english: "Excuse me / You're welcome", hint: "Multiple uses" },
      { native: "نعم", romanization: "Naʿam", english: "Yes", hint: "Affirmative" },
      { native: "لا", romanization: "Lā", english: "No", hint: "Negative" },
      { native: "من فضلك", romanization: "Min faḍlak", english: "Please", hint: "Polite request" },
      { native: "أفهم", romanization: "Afham", english: "I understand", hint: "Confirming understanding" },
      { native: "لا أفهم", romanization: "Lā afham", english: "I don't understand", hint: "Expressing confusion" },
      { native: "إن شاء الله", romanization: "In shāʾa Allāh", english: "God willing", hint: "Common expression for future plans" }
    ],
    selfIntro: [
      { native: "اسمي...", romanization: "Ismī...", english: "My name is...", hint: "Self-introduction" },
      { native: "أنا من...", romanization: "Anā min...", english: "I am from...", hint: "Stating origin" },
      { native: "أتعلم العربية", romanization: "Ataʿallam al-ʿarabiyya", english: "I am learning Arabic", hint: "Describing studies" },
      { native: "أتكلم الإنجليزية", romanization: "Atakallam al-Inglīziyya", english: "I speak English", hint: "Language ability" }
    ],
    numbers: [
      { native: "واحد", romanization: "Wāḥid", english: "One", hint: "Basic counting" },
      { native: "اثنان", romanization: "Ithnān", english: "Two", hint: "Basic counting" },
      { native: "ثلاثة", romanization: "Thalātha", english: "Three", hint: "Basic counting" },
      { native: "أربعة", romanization: "Arbaʿa", english: "Four", hint: "Basic counting" },
      { native: "خمسة", romanization: "Khamsa", english: "Five", hint: "Basic counting" },
      { native: "ستة", romanization: "Sitta", english: "Six", hint: "Basic counting" },
      { native: "سبعة", romanization: "Sabʿa", english: "Seven", hint: "Basic counting" },
      { native: "ثمانية", romanization: "Thamāniya", english: "Eight", hint: "Basic counting" },
      { native: "تسعة", romanization: "Tisʿa", english: "Nine", hint: "Basic counting" },
      { native: "عشرة", romanization: "ʿAshara", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "بالعافية", romanization: "Bil-ʿāfiya", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "لذيذ", romanization: "Ladhīdh", english: "Delicious", hint: "Praising food" },
      { native: "ماء من فضلك", romanization: "Māʾ min faḍlak", english: "Water, please", hint: "Ordering water" },
      { native: "الحساب من فضلك", romanization: "Al-ḥisāb min faḍlak", english: "The check, please", hint: "Asking for the bill" }
    ]
  },

  english: {
    greetings: [
      { native: "Hello", romanization: "heh-LOH", english: "Hello", hint: "Standard greeting" },
      { native: "Good morning", romanization: "good MOR-ning", english: "Good morning", hint: "Morning greeting" },
      { native: "Good afternoon", romanization: "good af-ter-NOON", english: "Good afternoon", hint: "Afternoon greeting" },
      { native: "Good evening", romanization: "good EEV-ning", english: "Good evening", hint: "Evening greeting" },
      { native: "Good night", romanization: "good NITE", english: "Good night", hint: "Said before sleeping" },
      { native: "Goodbye", romanization: "good-BYE", english: "Goodbye", hint: "Standard farewell" },
      { native: "See you later", romanization: "see you LAY-ter", english: "See you later", hint: "Casual farewell" },
      { native: "How are you?", romanization: "how ARE you", english: "How are you?", hint: "Asking about wellbeing" },
      { native: "Nice to meet you", romanization: "nice to MEET you", english: "Nice to meet you", hint: "First meeting phrase" },
      { native: "What's up?", romanization: "whats UP", english: "What's up?", hint: "Casual greeting" }
    ],
    essentials: [
      { native: "Thank you", romanization: "thank YOU", english: "Thank you", hint: "Standard thanks" },
      { native: "Thanks a lot", romanization: "thanks a LOT", english: "Thanks a lot", hint: "Strong gratitude" },
      { native: "I'm sorry", romanization: "I'm SOR-ry", english: "I'm sorry", hint: "Apologizing" },
      { native: "Excuse me", romanization: "ex-CUSE me", english: "Excuse me", hint: "Getting attention" },
      { native: "Yes", romanization: "yes", english: "Yes", hint: "Affirmative" },
      { native: "No", romanization: "no", english: "No", hint: "Negative" },
      { native: "Please", romanization: "please", english: "Please", hint: "Polite request" },
      { native: "You're welcome", romanization: "your WEL-come", english: "You're welcome", hint: "Response to thanks" },
      { native: "I understand", romanization: "I un-der-STAND", english: "I understand", hint: "Confirming understanding" },
      { native: "I don't understand", romanization: "I don't un-der-STAND", english: "I don't understand", hint: "Expressing confusion" }
    ],
    selfIntro: [
      { native: "My name is...", romanization: "my NAME is", english: "My name is...", hint: "Self-introduction" },
      { native: "I'm from...", romanization: "I'm FROM", english: "I'm from...", hint: "Stating origin" },
      { native: "I'm learning English", romanization: "I'm LEARN-ing ENG-lish", english: "I'm learning English", hint: "Describing studies" },
      { native: "I speak...", romanization: "I SPEAK", english: "I speak...", hint: "Language ability" }
    ],
    numbers: [
      { native: "One", romanization: "wun", english: "One", hint: "Basic counting" },
      { native: "Two", romanization: "too", english: "Two", hint: "Basic counting" },
      { native: "Three", romanization: "three", english: "Three", hint: "Basic counting" },
      { native: "Four", romanization: "for", english: "Four", hint: "Basic counting" },
      { native: "Five", romanization: "five", english: "Five", hint: "Basic counting" },
      { native: "Six", romanization: "six", english: "Six", hint: "Basic counting" },
      { native: "Seven", romanization: "SEV-en", english: "Seven", hint: "Basic counting" },
      { native: "Eight", romanization: "ate", english: "Eight", hint: "Basic counting" },
      { native: "Nine", romanization: "nine", english: "Nine", hint: "Basic counting" },
      { native: "Ten", romanization: "ten", english: "Ten", hint: "Basic counting" }
    ],
    food: [
      { native: "Enjoy your meal!", romanization: "en-JOY your MEAL", english: "Enjoy your meal!", hint: "Said before eating" },
      { native: "It's delicious", romanization: "its de-LI-shus", english: "It's delicious", hint: "Praising food" },
      { native: "Water, please", romanization: "WA-ter please", english: "Water, please", hint: "Ordering water" },
      { native: "Check, please", romanization: "CHECK please", english: "Check, please", hint: "Asking for the bill" },
      { native: "I'm full", romanization: "I'm FULL", english: "I'm full", hint: "After eating" }
    ]
  }
};

// Get vocabulary categories for a language
export function getVocabularyCategories(languageId) {
  const vocab = vocabularyByLanguage[languageId];
  if (!vocab) return [];
  return Object.keys(vocab);
}

// Get vocabulary for a specific category
export function getVocabulary(languageId, category) {
  const vocab = vocabularyByLanguage[languageId];
  if (!vocab || !vocab[category]) return [];
  return vocab[category];
}

// Get all vocabulary for a language
export function getAllVocabulary(languageId) {
  const vocab = vocabularyByLanguage[languageId];
  if (!vocab) return [];
  return Object.values(vocab).flat();
}

// Get language by ID
export function getLanguageById(id) {
  return languages.find(lang => lang.id === id);
}

// Get accent by ID
export function getAccentById(languageId, accentId) {
  const language = getLanguageById(languageId);
  if (!language) return null;
  return language.accents.find(accent => accent.id === accentId);
}

// Category labels for display
export const categoryLabels = {
  greetings: "Greetings",
  essentials: "Essential Phrases",
  selfIntro: "Self Introduction",
  numbers: "Numbers",
  food: "Food & Dining"
};
