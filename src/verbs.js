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
const numbers = "Numbers";
const days = "Days of the week";
const months = "Months of the year";
const family = "Family members";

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

function word(id, category, reading, glosses) {
  return {
    id,
    category,
    polite: reading,
    dictionary: null,
    ...glosses,
  };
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

  word("n0", numbers, form("零", "ゼロ", "zero"), {
    de: "null",
    en: "zero",
    fr: "zéro",
    es: "cero",
  }),
  word("n1", numbers, form("一", "いち", "ichi"), {
    de: "eins",
    en: "one",
    fr: "un",
    es: "uno",
  }),
  word("n2", numbers, form("二", "に", "ni"), {
    de: "zwei",
    en: "two",
    fr: "deux",
    es: "dos",
  }),
  word("n3", numbers, form("三", "さん", "san"), {
    de: "drei",
    en: "three",
    fr: "trois",
    es: "tres",
  }),
  word("n4", numbers, form("四", "よん", "yon"), {
    de: "vier",
    en: "four",
    fr: "quatre",
    es: "cuatro",
  }),
  word("n5", numbers, form("五", "ご", "go"), {
    de: "fünf",
    en: "five",
    fr: "cinq",
    es: "cinco",
  }),
  word("n6", numbers, form("六", "ろく", "roku"), {
    de: "sechs",
    en: "six",
    fr: "six",
    es: "seis",
  }),
  word("n7", numbers, form("七", "なな", "nana"), {
    de: "sieben",
    en: "seven",
    fr: "sept",
    es: "siete",
  }),
  word("n8", numbers, form("八", "はち", "hachi"), {
    de: "acht",
    en: "eight",
    fr: "huit",
    es: "ocho",
  }),
  word("n9", numbers, form("九", "きゅう", "kyuu"), {
    de: "neun",
    en: "nine",
    fr: "neuf",
    es: "nueve",
  }),
  word("n10", numbers, form("十", "じゅう", "juu"), {
    de: "zehn",
    en: "ten",
    fr: "dix",
    es: "diez",
  }),
  word("n11", numbers, form("十一", "じゅういち", "juuichi"), {
    de: "elf",
    en: "eleven",
    fr: "onze",
    es: "once",
  }),
  word("n12", numbers, form("十二", "じゅうに", "juuni"), {
    de: "zwölf",
    en: "twelve",
    fr: "douze",
    es: "doce",
  }),
  word("n20", numbers, form("二十", "にじゅう", "nijuu"), {
    de: "zwanzig",
    en: "twenty",
    fr: "vingt",
    es: "veinte",
  }),
  word("n30", numbers, form("三十", "さんじゅう", "sanjuu"), {
    de: "dreißig",
    en: "thirty",
    fr: "trente",
    es: "treinta",
  }),
  word("n40", numbers, form("四十", "よんじゅう", "yonjuu"), {
    de: "vierzig",
    en: "forty",
    fr: "quarante",
    es: "cuarenta",
  }),
  word("n50", numbers, form("五十", "ごじゅう", "gojuu"), {
    de: "fünfzig",
    en: "fifty",
    fr: "cinquante",
    es: "cincuenta",
  }),
  word("n60", numbers, form("六十", "ろくじゅう", "rokujuu"), {
    de: "sechzig",
    en: "sixty",
    fr: "soixante",
    es: "sesenta",
  }),
  word("n70", numbers, form("七十", "ななじゅう", "nanajuu"), {
    de: "siebzig",
    en: "seventy",
    fr: "soixante-dix",
    es: "setenta",
  }),
  word("n80", numbers, form("八十", "はちじゅう", "hachijuu"), {
    de: "achtzig",
    en: "eighty",
    fr: "quatre-vingts",
    es: "ochenta",
  }),
  word("n90", numbers, form("九十", "きゅうじゅう", "kyuujuu"), {
    de: "neunzig",
    en: "ninety",
    fr: "quatre-vingt-dix",
    es: "noventa",
  }),
  word("n100", numbers, form("百", "ひゃく", "hyaku"), {
    de: "hundert",
    en: "one hundred",
    fr: "cent",
    es: "cien",
  }),
  word("n1000", numbers, form("千", "せん", "sen"), {
    de: "tausend",
    en: "one thousand",
    fr: "mille",
    es: "mil",
  }),
  word("n10000", numbers, form("万", "まん", "man"), {
    de: "zehntausend",
    en: "ten thousand",
    fr: "dix mille",
    es: "diez mil",
  }),

  word("mon", days, form("月曜日", "げつようび", "getsuyoubi"), {
    de: "Montag",
    en: "Monday",
    fr: "lundi",
    es: "lunes",
  }),
  word("tue", days, form("火曜日", "かようび", "kayoubi"), {
    de: "Dienstag",
    en: "Tuesday",
    fr: "mardi",
    es: "martes",
  }),
  word("wed", days, form("水曜日", "すいようび", "suiyoubi"), {
    de: "Mittwoch",
    en: "Wednesday",
    fr: "mercredi",
    es: "miércoles",
  }),
  word("thu", days, form("木曜日", "もくようび", "mokuyoubi"), {
    de: "Donnerstag",
    en: "Thursday",
    fr: "jeudi",
    es: "jueves",
  }),
  word("fri", days, form("金曜日", "きんようび", "kinyoubi"), {
    de: "Freitag",
    en: "Friday",
    fr: "vendredi",
    es: "viernes",
  }),
  word("sat", days, form("土曜日", "どようび", "doyoubi"), {
    de: "Samstag",
    en: "Saturday",
    fr: "samedi",
    es: "sábado",
  }),
  word("sun", days, form("日曜日", "にちようび", "nichiyoubi"), {
    de: "Sonntag",
    en: "Sunday",
    fr: "dimanche",
    es: "domingo",
  }),

  word("jan", months, form("一月", "いちがつ", "ichigatsu"), {
    de: "Januar",
    en: "January",
    fr: "janvier",
    es: "enero",
  }),
  word("feb", months, form("二月", "にがつ", "nigatsu"), {
    de: "Februar",
    en: "February",
    fr: "février",
    es: "febrero",
  }),
  word("mar", months, form("三月", "さんがつ", "sangatsu"), {
    de: "März",
    en: "March",
    fr: "mars",
    es: "marzo",
  }),
  word("apr", months, form("四月", "しがつ", "shigatsu"), {
    de: "April",
    en: "April",
    fr: "avril",
    es: "abril",
  }),
  word("may", months, form("五月", "ごがつ", "gogatsu"), {
    de: "Mai",
    en: "May",
    fr: "mai",
    es: "mayo",
  }),
  word("jun", months, form("六月", "ろくがつ", "rokugatsu"), {
    de: "Juni",
    en: "June",
    fr: "juin",
    es: "junio",
  }),
  word("jul", months, form("七月", "しちがつ", "shichigatsu"), {
    de: "Juli",
    en: "July",
    fr: "juillet",
    es: "julio",
  }),
  word("aug", months, form("八月", "はちがつ", "hachigatsu"), {
    de: "August",
    en: "August",
    fr: "août",
    es: "agosto",
  }),
  word("sep", months, form("九月", "くがつ", "kugatsu"), {
    de: "September",
    en: "September",
    fr: "septembre",
    es: "septiembre",
  }),
  word("oct", months, form("十月", "じゅうがつ", "juugatsu"), {
    de: "Oktober",
    en: "October",
    fr: "octobre",
    es: "octubre",
  }),
  word("nov", months, form("十一月", "じゅういちがつ", "juuichigatsu"), {
    de: "November",
    en: "November",
    fr: "novembre",
    es: "noviembre",
  }),
  word("dec", months, form("十二月", "じゅうにがつ", "juunigatsu"), {
    de: "Dezember",
    en: "December",
    fr: "décembre",
    es: "diciembre",
  }),

  word("fam-kazoku", family, form("家族", "かぞく", "kazoku"), {
    de: "Familie",
    en: "family",
    fr: "famille",
    es: "familia",
  }),
  word("fam-ryoushin", family, form("両親", "りょうしん", "ryoushin"), {
    de: "Eltern",
    en: "parents",
    fr: "parents",
    es: "padres",
  }),
  word("fam-chichi", family, form("父", "ちち", "chichi"), {
    de: "mein Vater",
    en: "my father",
    fr: "mon père",
    es: "mi padre",
  }),
  word("fam-otousan", family, form("お父さん", "おとうさん", "otousan"), {
    de: "Vater",
    en: "father",
    fr: "père",
    es: "padre",
  }),
  word("fam-haha", family, form("母", "はは", "haha"), {
    de: "meine Mutter",
    en: "my mother",
    fr: "ma mère",
    es: "mi madre",
  }),
  word("fam-okaasan", family, form("お母さん", "おかあさん", "okaasan"), {
    de: "Mutter",
    en: "mother",
    fr: "mère",
    es: "madre",
  }),
  word("fam-ani", family, form("兄", "あに", "ani"), {
    de: "mein älterer Bruder",
    en: "my older brother",
    fr: "mon grand frère",
    es: "mi hermano mayor",
  }),
  word("fam-oniisan", family, form("お兄さん", "おにいさん", "oniisan"), {
    de: "älterer Bruder",
    en: "older brother",
    fr: "grand frère",
    es: "hermano mayor",
  }),
  word("fam-ane", family, form("姉", "あね", "ane"), {
    de: "meine ältere Schwester",
    en: "my older sister",
    fr: "ma grande sœur",
    es: "mi hermana mayor",
  }),
  word("fam-oneesan", family, form("お姉さん", "おねえさん", "oneesan"), {
    de: "ältere Schwester",
    en: "older sister",
    fr: "grande sœur",
    es: "hermana mayor",
  }),
  word("fam-otouto", family, form("弟", "おとうと", "otouto"), {
    de: "jüngerer Bruder",
    en: "younger brother",
    fr: "petit frère",
    es: "hermano menor",
  }),
  word("fam-imouto", family, form("妹", "いもうと", "imouto"), {
    de: "jüngere Schwester",
    en: "younger sister",
    fr: "petite sœur",
    es: "hermana menor",
  }),
  word("fam-sofu", family, form("祖父", "そふ", "sofu"), {
    de: "mein Großvater",
    en: "my grandfather",
    fr: "mon grand-père",
    es: "mi abuelo",
  }),
  word("fam-ojiisan", family, form("お祖父さん", "おじいさん", "ojiisan"), {
    de: "Großvater",
    en: "grandfather",
    fr: "grand-père",
    es: "abuelo",
  }),
  word("fam-sobo", family, form("祖母", "そぼ", "sobo"), {
    de: "meine Großmutter",
    en: "my grandmother",
    fr: "ma grand-mère",
    es: "mi abuela",
  }),
  word("fam-obaasan", family, form("お祖母さん", "おばあさん", "obaasan"), {
    de: "Großmutter",
    en: "grandmother",
    fr: "grand-mère",
    es: "abuela",
  }),
  word("fam-oji", family, form("叔父", "おじ", "oji"), {
    de: "mein Onkel",
    en: "my uncle",
    fr: "mon oncle",
    es: "mi tío",
  }),
  word("fam-ojisan", family, form("叔父さん", "おじさん", "ojisan"), {
    de: "Onkel",
    en: "uncle",
    fr: "oncle",
    es: "tío",
  }),
  word("fam-oba", family, form("叔母", "おば", "oba"), {
    de: "meine Tante",
    en: "my aunt",
    fr: "ma tante",
    es: "mi tía",
  }),
  word("fam-obasan", family, form("叔母さん", "おばさん", "obasan"), {
    de: "Tante",
    en: "aunt",
    fr: "tante",
    es: "tía",
  }),
  word("fam-otto", family, form("夫", "おっと", "otto"), {
    de: "Ehemann",
    en: "husband",
    fr: "mari",
    es: "esposo",
  }),
  word("fam-tsuma", family, form("妻", "つま", "tsuma"), {
    de: "Ehefrau",
    en: "wife",
    fr: "épouse",
    es: "esposa",
  }),
  word("fam-musuko", family, form("息子", "むすこ", "musuko"), {
    de: "Sohn",
    en: "son",
    fr: "fils",
    es: "hijo",
  }),
  word("fam-musume", family, form("娘", "むすめ", "musume"), {
    de: "Tochter",
    en: "daughter",
    fr: "fille",
    es: "hija",
  }),
  word("fam-kodomo", family, form("子供", "こども", "kodomo"), {
    de: "Kind",
    en: "child",
    fr: "enfant",
    es: "niño",
  }),
  word("fam-kyoudai", family, form("兄弟", "きょうだい", "kyoudai"), {
    de: "Geschwister",
    en: "siblings",
    fr: "frères et sœurs",
    es: "hermanos",
  }),
];
