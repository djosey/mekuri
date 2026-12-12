export const languages = [
  { id: "de", name: "German", native: "Deutsch" },
  { id: "en", name: "English", native: "English" },
  { id: "fr", name: "French", native: "Français" },
  { id: "es", name: "Spanish", native: "Español" },
];

const essential = "Essential verbs";
const everyday = "Everyday activities";
const communication = "Communication and learning";
const movement = "Movement and transportation";
const shopping = "Shopping and social activities";

function verb(category, polite, dictionary, glosses) {
  return {
    id: dictionary.romaji.replace(/\s+/g, "-"),
    category,
    polite,
    dictionary,
    ...glosses,
  };
}

function form(kanji, kana, romaji) {
  return { kanji, kana, romaji };
}

export const verbs = [
  verb(essential, form(null, "します", "shimasu"), form(null, "する", "suru"), {
    de: "machen / tun",
    en: "to do",
    fr: "faire",
    es: "hacer",
  }),
  verb(essential, form(null, "あります", "arimasu"), form(null, "ある", "aru"), {
    de: "es gibt / vorhanden sein",
    en: "to exist (objects)",
    fr: "il y a / exister",
    es: "hay / existir",
  }),
  verb(essential, form(null, "います", "imasu"), form(null, "いる", "iru"), {
    de: "da sein",
    en: "to exist (people/animals)",
    fr: "être là",
    es: "estar",
  }),
  verb(essential, form("行きます", "いきます", "ikimasu"), form("行く", "いく", "iku"), {
    de: "gehen / fahren",
    en: "to go",
    fr: "aller",
    es: "ir",
  }),
  verb(essential, form("来ます", "きます", "kimasu"), form("来る", "くる", "kuru"), {
    de: "kommen",
    en: "to come",
    fr: "venir",
    es: "venir",
  }),
  verb(essential, form("帰ります", "かえります", "kaerimasu"), form("帰る", "かえる", "kaeru"), {
    de: "zurückkehren",
    en: "to return home",
    fr: "rentrer",
    es: "volver a casa",
  }),
  verb(essential, form(null, "なります", "narimasu"), form(null, "なる", "naru"), {
    de: "werden",
    en: "to become",
    fr: "devenir",
    es: "convertirse",
  }),
  verb(essential, form("分かります", "わかります", "wakarimasu"), form("分かる", "わかる", "wakaru"), {
    de: "verstehen",
    en: "to understand",
    fr: "comprendre",
    es: "entender",
  }),

  verb(everyday, form("食べます", "たべます", "tabemasu"), form("食べる", "たべる", "taberu"), {
    de: "essen",
    en: "to eat",
    fr: "manger",
    es: "comer",
  }),
  verb(everyday, form("飲みます", "のみます", "nomimasu"), form("飲む", "のむ", "nomu"), {
    de: "trinken",
    en: "to drink",
    fr: "boire",
    es: "beber",
  }),
  verb(everyday, form("寝ます", "ねます", "nemasu"), form("寝る", "ねる", "neru"), {
    de: "schlafen / ins Bett gehen",
    en: "to sleep / go to bed",
    fr: "dormir / se coucher",
    es: "dormir / acostarse",
  }),
  verb(everyday, form("起きます", "おきます", "okimasu"), form("起きる", "おきる", "okiru"), {
    de: "aufstehen",
    en: "to get up",
    fr: "se lever",
    es: "levantarse",
  }),
  verb(everyday, form("働きます", "はたらきます", "hatarakimasu"), form("働く", "はたらく", "hataraku"), {
    de: "arbeiten",
    en: "to work",
    fr: "travailler",
    es: "trabajar",
  }),
  verb(everyday, form("休みます", "やすみます", "yasumimasu"), form("休む", "やすむ", "yasumu"), {
    de: "sich ausruhen",
    en: "to rest",
    fr: "se reposer",
    es: "descansar",
  }),
  verb(everyday, form("洗います", "あらいます", "araimasu"), form("洗う", "あらう", "arau"), {
    de: "waschen",
    en: "to wash",
    fr: "laver",
    es: "lavar",
  }),
  verb(everyday, form("作ります", "つくります", "tsukurimasu"), form("作る", "つくる", "tsukuru"), {
    de: "machen / herstellen",
    en: "to make",
    fr: "faire / fabriquer",
    es: "hacer / fabricar",
  }),
  verb(everyday, form("料理します", "りょうりします", "ryouri shimasu"), form("料理する", "りょうりする", "ryouri suru"), {
    de: "kochen",
    en: "to cook",
    fr: "cuisiner",
    es: "cocinar",
  }),
  verb(everyday, form("掃除します", "そうじします", "souji shimasu"), form("掃除する", "そうじする", "souji suru"), {
    de: "putzen",
    en: "to clean",
    fr: "nettoyer",
    es: "limpiar",
  }),
  verb(everyday, form("使います", "つかいます", "tsukaimasu"), form("使う", "つかう", "tsukau"), {
    de: "benutzen",
    en: "to use",
    fr: "utiliser",
    es: "usar",
  }),
  verb(everyday, form("住みます", "すみます", "sumimasu"), form("住む", "すむ", "sumu"), {
    de: "wohnen",
    en: "to live / reside",
    fr: "habiter",
    es: "vivir",
  }),

  verb(communication, form("話します", "はなします", "hanashimasu"), form("話す", "はなす", "hanasu"), {
    de: "sprechen",
    en: "to speak",
    fr: "parler",
    es: "hablar",
  }),
  verb(communication, form("聞きます", "ききます", "kikimasu"), form("聞く", "きく", "kiku"), {
    de: "hören / fragen",
    en: "to listen / ask",
    fr: "écouter / demander",
    es: "escuchar / preguntar",
  }),
  verb(communication, form("読みます", "よみます", "yomimasu"), form("読む", "よむ", "yomu"), {
    de: "lesen",
    en: "to read",
    fr: "lire",
    es: "leer",
  }),
  verb(communication, form("書きます", "かきます", "kakimasu"), form("書く", "かく", "kaku"), {
    de: "schreiben",
    en: "to write",
    fr: "écrire",
    es: "escribir",
  }),
  verb(communication, form("見ます", "みます", "mimasu"), form("見る", "みる", "miru"), {
    de: "sehen / anschauen",
    en: "to see / watch",
    fr: "voir / regarder",
    es: "ver / mirar",
  }),
  verb(communication, form("言います", "いいます", "iimasu"), form("言う", "いう", "iu"), {
    de: "sagen",
    en: "to say",
    fr: "dire",
    es: "decir",
  }),
  verb(communication, form("勉強します", "べんきょうします", "benkyou shimasu"), form("勉強する", "べんきょうする", "benkyou suru"), {
    de: "lernen",
    en: "to study",
    fr: "étudier",
    es: "estudiar",
  }),
  verb(communication, form("教えます", "おしえます", "oshiemasu"), form("教える", "おしえる", "oshieru"), {
    de: "unterrichten / erklären",
    en: "to teach / tell",
    fr: "enseigner / expliquer",
    es: "enseñar / explicar",
  }),
  verb(communication, form("習います", "ならいます", "naraimasu"), form("習う", "ならう", "narau"), {
    de: "lernen",
    en: "to learn",
    fr: "apprendre",
    es: "aprender",
  }),
  verb(communication, form("覚えます", "おぼえます", "oboemasu"), form("覚える", "おぼえる", "oboeru"), {
    de: "sich merken",
    en: "to memorize",
    fr: "retenir / mémoriser",
    es: "memorizar",
  }),
  verb(communication, form("忘れます", "わすれます", "wasuremasu"), form("忘れる", "わすれる", "wasureru"), {
    de: "vergessen",
    en: "to forget",
    fr: "oublier",
    es: "olvidar",
  }),
  verb(communication, form("知ります", "しります", "shirimasu"), form("知る", "しる", "shiru"), {
    de: "erfahren / kennenlernen",
    en: "to come to know",
    fr: "apprendre / connaître",
    es: "enterarse / conocer",
  }),

  verb(movement, form("歩きます", "あるきます", "arukimasu"), form("歩く", "あるく", "aruku"), {
    de: "zu Fuß gehen",
    en: "to walk",
    fr: "marcher",
    es: "caminar",
  }),
  verb(movement, form("走ります", "はしります", "hashirimasu"), form("走る", "はしる", "hashiru"), {
    de: "laufen / rennen",
    en: "to run",
    fr: "courir",
    es: "correr",
  }),
  verb(movement, form("泳ぎます", "およぎます", "oyogimasu"), form("泳ぐ", "およぐ", "oyogu"), {
    de: "schwimmen",
    en: "to swim",
    fr: "nager",
    es: "nadar",
  }),
  verb(movement, form("乗ります", "のります", "norimasu"), form("乗る", "のる", "noru"), {
    de: "einsteigen / fahren",
    en: "to board / ride",
    fr: "monter",
    es: "subir",
  }),
  verb(movement, form("降ります", "おります", "orimasu"), form("降りる", "おりる", "oriru"), {
    de: "aussteigen",
    en: "to get off",
    fr: "descendre",
    es: "bajar",
  }),
  verb(movement, form("入ります", "はいります", "hairimasu"), form("入る", "はいる", "hairu"), {
    de: "hineingehen",
    en: "to enter",
    fr: "entrer",
    es: "entrar",
  }),
  verb(movement, form("出ます", "でます", "demasu"), form("出る", "でる", "deru"), {
    de: "hinausgehen / verlassen",
    en: "to leave / exit",
    fr: "sortir",
    es: "salir",
  }),
  verb(movement, form("曲がります", "まがります", "magarimasu"), form("曲がる", "まがる", "magaru"), {
    de: "abbiegen",
    en: "to turn",
    fr: "tourner",
    es: "girar",
  }),
  verb(movement, form("待ちます", "まちます", "machimasu"), form("待つ", "まつ", "matsu"), {
    de: "warten",
    en: "to wait",
    fr: "attendre",
    es: "esperar",
  }),

  verb(shopping, form("買います", "かいます", "kaimasu"), form("買う", "かう", "kau"), {
    de: "kaufen",
    en: "to buy",
    fr: "acheter",
    es: "comprar",
  }),
  verb(shopping, form("売ります", "うります", "urimasu"), form("売る", "うる", "uru"), {
    de: "verkaufen",
    en: "to sell",
    fr: "vendre",
    es: "vender",
  }),
  verb(shopping, form("払います", "はらいます", "haraimasu"), form("払う", "はらう", "harau"), {
    de: "bezahlen",
    en: "to pay",
    fr: "payer",
    es: "pagar",
  }),
  verb(shopping, form("会います", "あいます", "aimasu"), form("会う", "あう", "au"), {
    de: "treffen",
    en: "to meet",
    fr: "rencontrer",
    es: "encontrarse",
  }),
  verb(shopping, form("遊びます", "あそびます", "asobimasu"), form("遊ぶ", "あそぶ", "asobu"), {
    de: "spielen / sich vergnügen",
    en: "to play / hang out",
    fr: "jouer / s'amuser",
    es: "jugar / divertirse",
  }),
  verb(shopping, form("歌います", "うたいます", "utaimasu"), form("歌う", "うたう", "utau"), {
    de: "singen",
    en: "to sing",
    fr: "chanter",
    es: "cantar",
  }),
  verb(shopping, form("撮ります", "とります", "torimasu"), form("撮る", "とる", "toru"), {
    de: "fotografieren",
    en: "to take a photo",
    fr: "photographier",
    es: "sacar una foto",
  }),
  verb(shopping, form("旅行します", "りょこうします", "ryokou shimasu"), form("旅行する", "りょこうする", "ryokou suru"), {
    de: "reisen",
    en: "to travel",
    fr: "voyager",
    es: "viajar",
  }),
  verb(shopping, form("貸します", "かします", "kashimasu"), form("貸す", "かす", "kasu"), {
    de: "verleihen",
    en: "to lend",
    fr: "prêter",
    es: "prestar",
  }),
  verb(shopping, form("借ります", "かります", "karimasu"), form("借りる", "かりる", "kariru"), {
    de: "ausleihen",
    en: "to borrow",
    fr: "emprunter",
    es: "pedir prestado",
  }),
  verb(shopping, form("上げます", "あげます", "agemasu"), form("上げる", "あげる", "ageru"), {
    de: "geben",
    en: "to give",
    fr: "donner",
    es: "dar",
  }),
  verb(shopping, form("貰います", "もらいます", "moraimasu"), form("貰う", "もらう", "morau"), {
    de: "bekommen",
    en: "to receive",
    fr: "recevoir",
    es: "recibir",
  }),
];
