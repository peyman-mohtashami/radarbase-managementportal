import {RadarOption} from "../../../../shared/components/mat-dynamic-input/mat-dynamic-input.component";

export interface RadarQuestionnaire extends Record<string, any> {
  name: string;
  questions: Record<string, RadarQuestion[]>;
}

export interface RadarQuestion extends Record<string, any> {
  field_name: string;
  section_header: string;
  field_type: string;
  field_label: string;
  select_choices_or_calculations: {code: string, label: string}[];
  field_note: string;
  text_validation_type_or_show_slider_number: string;
  text_validation_min: string;
  text_validation_max: string;
  branching_logic: string;
  required_field: string;
  custom_alignment: string;
  question_number: string;
  matrix_group_name: string;
  matrix_ranking: string;
  field_annotation: any;
  range?: any;
}

export interface AppQuestionnaire extends Record<string, any> {
  // id: string | number;
  // name: string;
  _name: string;
  _search: string;
  _languages: RadarOption[];
  // _defaultLanguage: string; //TODO
  questions: AppQuestion[];
}

export interface AppQuestion extends Record<string, any> {
  field_name: string;
  section_header?: Record<string, string>;
  field_type: string;
  field_label?: Record<string, string>;
  select_choices_or_calculations?: {code: string, label: Record<string, string>;}[];
  field_note?: string;
  text_validation_type_or_show_slider_number?: string;
  text_validation_min?: string;
  text_validation_max?: string;
  branching_logic?: string;
  required_field?: string;
  // custom_alignment: string;
  // question_number: string;
  matrix_group_name?: string;
  matrix_ranking?: string;
  field_annotation?: {image: string; timer: {start: number; end: number;}; unit: string;};
  range?: any;
}



export const ISO_LANGUAGES_MAP: Record<string, any> = {
  // "ab": {
  //   "id": "ab",
  //   "_name": "Abkhaz",
  //   "nativeName": "аҧсуа"
  // },
  // "aa": {
  //   "id": "aa",
  //   "_name": "Afar",
  //   "nativeName": "Afaraf"
  // },
  // "af": {
  //   "id": "af",
  //   "_name": "Afrikaans",
  //   "nativeName": "Afrikaans"
  // },
  // "ak": {
  //   "id": "ak",
  //   "_name": "Akan",
  //   "nativeName": "Akan"
  // },
  // "sq": {
  //   "id": "sq",
  //   "_name": "Albanian",
  //   "nativeName": "Shqip"
  // },
  // "am": {
  //   "id": "am",
  //   "_name": "Amharic",
  //   "nativeName": "አማርኛ"
  // },
  // "ar": {
  //   "id": "ar",
  //   "_name": "Arabic",
  //   "nativeName": "العربية"
  // },
  // "an": {
  //   "id": "an",
  //   "_name": "Aragonese",
  //   "nativeName": "Aragonés"
  // },
  // "hy": {
  //   "id": "hy",
  //   "_name": "Armenian",
  //   "nativeName": "Հայերեն"
  // },
  // "as": {
  //   "id": "as",
  //   "_name": "Assamese",
  //   "nativeName": "অসমীয়া"
  // },
  // "av": {
  //   "id": "av",
  //   "_name": "Avaric",
  //   "nativeName": "авар мацӀ, магӀарул мацӀ"
  // },
  // "ae": {
  //   "id": "ae",
  //   "_name": "Avestan",
  //   "nativeName": "avesta"
  // },
  // "ay": {
  //   "id": "ay",
  //   "_name": "Aymara",
  //   "nativeName": "aymar aru"
  // },
  // "az": {
  //   "id": "az",
  //   "_name": "Azerbaijani",
  //   "nativeName": "azərbaycan dili"
  // },
  // "bm": {
  //   "id": "bm",
  //   "_name": "Bambara",
  //   "nativeName": "bamanankan"
  // },
  // "ba": {
  //   "id": "ba",
  //   "_name": "Bashkir",
  //   "nativeName": "башҡорт теле"
  // },
  // "eu": {
  //   "id": "eu",
  //   "_name": "Basque",
  //   "nativeName": "euskara, euskera"
  // },
  // "be": {
  //   "id": "be",
  //   "_name": "Belarusian",
  //   "nativeName": "Беларуская"
  // },
  // "bn": {
  //   "id": "bn",
  //   "_name": "Bengali",
  //   "nativeName": "বাংলা"
  // },
  // "bh": {
  //   "id": "bh",
  //   "_name": "Bihari",
  //   "nativeName": "भोजपुरी"
  // },
  // "bi": {
  //   "id": "bi",
  //   "_name": "Bislama",
  //   "nativeName": "Bislama"
  // },
  // "bs": {
  //   "id": "bs",
  //   "_name": "Bosnian",
  //   "nativeName": "bosanski jezik"
  // },
  // "br": {
  //   "id": "br",
  //   "_name": "Breton",
  //   "nativeName": "brezhoneg"
  // },
  // "bg": {
  //   "id": "bg",
  //   "_name": "Bulgarian",
  //   "nativeName": "български език"
  // },
  // "my": {
  //   "id": "my",
  //   "_name": "Burmese",
  //   "nativeName": "ဗမာစာ"
  // },
  // "ca": {
  //   "id": "ca",
  //   "_name": "Catalan; Valencian",
  //   "nativeName": "Català"
  // },
  // "ch": {
  //   "id": "ch",
  //   "_name": "Chamorro",
  //   "nativeName": "Chamoru"
  // },
  // "ce": {
  //   "id": "ce",
  //   "_name": "Chechen",
  //   "nativeName": "нохчийн мотт"
  // },
  // "ny": {
  //   "id": "ny",
  //   "_name": "Chichewa; Chewa; Nyanja",
  //   "nativeName": "chiCheŵa, chinyanja"
  // },
  // "zh": {
  //   "id": "zh",
  //   "_name": "Chinese",
  //   "nativeName": "中文 (Zhōngwén), 汉语, 漢語"
  // },
  // "cv": {
  //   "id": "cv",
  //   "_name": "Chuvash",
  //   "nativeName": "чӑваш чӗлхи"
  // },
  // "kw": {
  //   "id": "kw",
  //   "_name": "Cornish",
  //   "nativeName": "Kernewek"
  // },
  // "co": {
  //   "id": "co",
  //   "_name": "Corsican",
  //   "nativeName": "corsu, lingua corsa"
  // },
  // "cr": {
  //   "id": "cr",
  //   "_name": "Cree",
  //   "nativeName": "ᓀᐦᐃᔭᐍᐏᐣ"
  // },
  // "hr": {
  //   "id": "hr",
  //   "_name": "Croatian",
  //   "nativeName": "hrvatski"
  // },
  // "cs": {
  //   "id": "cs",
  //   "_name": "Czech",
  //   "nativeName": "česky, čeština"
  // },
  "da": {
    "id": "da",
    "_name": "Danish",
    "nativeName": "dansk"
  },
  // "dv": {
  //   "id": "dv",
  //   "_name": "Divehi; Dhivehi; Maldivian;",
  //   "nativeName": "ދިވެހި"
  // },
  "nl": {
    "id": "nl",
    "_name": "Dutch",
    "nativeName": "Nederlands, Vlaams"
  },
  "en": {
    "id": "en",
    "_name": "English",
    "nativeName": "English"
  },
  // "eo": {
  //   "id": "eo",
  //   "_name": "Esperanto",
  //   "nativeName": "Esperanto"
  // },
  // "et": {
  //   "id": "et",
  //   "_name": "Estonian",
  //   "nativeName": "eesti, eesti keel"
  // },
  // "ee": {
  //   "id": "ee",
  //   "_name": "Ewe",
  //   "nativeName": "Eʋegbe"
  // },
  // "fo": {
  //   "id": "fo",
  //   "_name": "Faroese",
  //   "nativeName": "føroyskt"
  // },
  // "fj": {
  //   "id": "fj",
  //   "_name": "Fijian",
  //   "nativeName": "vosa Vakaviti"
  // },
  // "fi": {
  //   "id": "fi",
  //   "_name": "Finnish",
  //   "nativeName": "suomi, suomen kieli"
  // },
  "fr": {
    "id": "fr",
    "_name": "French",
    "nativeName": "français, langue française"
  },
  // "ff": {
  //   "id": "ff",
  //   "_name": "Fula; Fulah; Pulaar; Pular",
  //   "nativeName": "Fulfulde, Pulaar, Pular"
  // },
  // "gl": {
  //   "id": "gl",
  //   "_name": "Galician",
  //   "nativeName": "Galego"
  // },
  // "ka": {
  //   "id": "ka",
  //   "_name": "Georgian",
  //   "nativeName": "ქართული"
  // },
  "de": {
    "id": "de",
    "_name": "German",
    "nativeName": "Deutsch"
  },
  // "el": {
  //   "id": "el",
  //   "_name": "Greek, Modern",
  //   "nativeName": "Ελληνικά"
  // },
  // "gn": {
  //   "id": "gn",
  //   "_name": "Guaraní",
  //   "nativeName": "Avañeẽ"
  // },
  // "gu": {
  //   "id": "gu",
  //   "_name": "Gujarati",
  //   "nativeName": "ગુજરાતી"
  // },
  // "ht": {
  //   "id": "ht",
  //   "_name": "Haitian; Haitian Creole",
  //   "nativeName": "Kreyòl ayisyen"
  // },
  // "ha": {
  //   "id": "ha",
  //   "_name": "Hausa",
  //   "nativeName": "Hausa, هَوُسَ"
  // },
  "he": {
    "id": "he",
    "_name": "Hebrew (modern)",
    "nativeName": "עברית"
  },
  // "hz": {
  //   "id": "hz",
  //   "_name": "Herero",
  //   "nativeName": "Otjiherero"
  // },
  // "hi": {
  //   "id": "hi",
  //   "_name": "Hindi",
  //   "nativeName": "हिन्दी, हिंदी"
  // },
  // "ho": {
  //   "id": "ho",
  //   "_name": "Hiri Motu",
  //   "nativeName": "Hiri Motu"
  // },
  // "hu": {
  //   "id": "hu",
  //   "_name": "Hungarian",
  //   "nativeName": "Magyar"
  // },
  // "ia": {
  //   "id": "ia",
  //   "_name": "Interlingua",
  //   "nativeName": "Interlingua"
  // },
  // "id": {
  //   "id": "id",
  //   "_name": "Indonesian",
  //   "nativeName": "Bahasa Indonesia"
  // },
  // "ie": {
  //   "id": "ie",
  //   "_name": "Interlingue",
  //   "nativeName": "Originally called Occidental; then Interlingue after WWII"
  // },
  // "ga": {
  //   "id": "ga",
  //   "_name": "Irish",
  //   "nativeName": "Gaeilge"
  // },
  // "ig": {
  //   "id": "ig",
  //   "_name": "Igbo",
  //   "nativeName": "Asụsụ Igbo"
  // },
  // "ik": {
  //   "id": "ik",
  //   "_name": "Inupiaq",
  //   "nativeName": "Iñupiaq, Iñupiatun"
  // },
  // "io": {
  //   "id": "io",
  //   "_name": "Ido",
  //   "nativeName": "Ido"
  // },
  // "is": {
  //   "id": "is",
  //   "_name": "Icelandic",
  //   "nativeName": "Íslenska"
  // },
  "it": {
    "id": "it",
    "_name": "Italian",
    "nativeName": "Italiano"
  },
  // "iu": {
  //   "id": "iu",
  //   "_name": "Inuktitut",
  //   "nativeName": "ᐃᓄᒃᑎᑐᑦ"
  // },
  // "ja": {
  //   "id": "ja",
  //   "_name": "Japanese",
  //   "nativeName": "日本語 (にほんご／にっぽんご)"
  // },
  // "jv": {
  //   "id": "jv",
  //   "_name": "Javanese",
  //   "nativeName": "basa Jawa"
  // },
  // "kl": {
  //   "id": "kl",
  //   "_name": "Kalaallisut, Greenlandic",
  //   "nativeName": "kalaallisut, kalaallit oqaasii"
  // },
  // "kn": {
  //   "id": "kn",
  //   "_name": "Kannada",
  //   "nativeName": "ಕನ್ನಡ"
  // },
  // "kr": {
  //   "id": "kr",
  //   "_name": "Kanuri",
  //   "nativeName": "Kanuri"
  // },
  // "ks": {
  //   "id": "ks",
  //   "_name": "Kashmiri",
  //   "nativeName": "कश्मीरी, كشميري‎"
  // },
  // "kk": {
  //   "id": "kk",
  //   "_name": "Kazakh",
  //   "nativeName": "Қазақ тілі"
  // },
  // "km": {
  //   "id": "km",
  //   "_name": "Khmer",
  //   "nativeName": "ភាសាខ្មែរ"
  // },
  // "ki": {
  //   "id": "ki",
  //   "_name": "Kikuyu, Gikuyu",
  //   "nativeName": "Gĩkũyũ"
  // },
  // "rw": {
  //   "id": "rw",
  //   "_name": "Kinyarwanda",
  //   "nativeName": "Ikinyarwanda"
  // },
  // "ky": {
  //   "id": "ky",
  //   "_name": "Kirghiz, Kyrgyz",
  //   "nativeName": "кыргыз тили"
  // },
  // "kv": {
  //   "id": "kv",
  //   "_name": "Komi",
  //   "nativeName": "коми кыв"
  // },
  // "kg": {
  //   "id": "kg",
  //   "_name": "Kongo",
  //   "nativeName": "KiKongo"
  // },
  // "ko": {
  //   "id": "ko",
  //   "_name": "Korean",
  //   "nativeName": "한국어 (韓國語), 조선말 (朝鮮語)"
  // },
  // "ku": {
  //   "id": "ku",
  //   "_name": "Kurdish",
  //   "nativeName": "Kurdî, كوردی‎"
  // },
  // "kj": {
  //   "id": "kj",
  //   "_name": "Kwanyama, Kuanyama",
  //   "nativeName": "Kuanyama"
  // },
  // "la": {
  //   "id": "la",
  //   "_name": "Latin",
  //   "nativeName": "latine, lingua latina"
  // },
  // "lb": {
  //   "id": "lb",
  //   "_name": "Luxembourgish, Letzeburgesch",
  //   "nativeName": "Lëtzebuergesch"
  // },
  // "lg": {
  //   "id": "lg",
  //   "_name": "Luganda",
  //   "nativeName": "Luganda"
  // },
  // "li": {
  //   "id": "li",
  //   "_name": "Limburgish, Limburgan, Limburger",
  //   "nativeName": "Limburgs"
  // },
  // "ln": {
  //   "id": "ln",
  //   "_name": "Lingala",
  //   "nativeName": "Lingála"
  // },
  // "lo": {
  //   "id": "lo",
  //   "_name": "Lao",
  //   "nativeName": "ພາສາລາວ"
  // },
  // "lt": {
  //   "id": "lt",
  //   "_name": "Lithuanian",
  //   "nativeName": "lietuvių kalba"
  // },
  // "lu": {
  //   "id": "lu",
  //   "_name": "Luba-Katanga",
  //   "nativeName": ""
  // },
  // "lv": {
  //   "id": "lv",
  //   "_name": "Latvian",
  //   "nativeName": "latviešu valoda"
  // },
  // "gv": {
  //   "id": "gv",
  //   "_name": "Manx",
  //   "nativeName": "Gaelg, Gailck"
  // },
  // "mk": {
  //   "id": "mk",
  //   "_name": "Macedonian",
  //   "nativeName": "македонски јазик"
  // },
  // "mg": {
  //   "id": "mg",
  //   "_name": "Malagasy",
  //   "nativeName": "Malagasy fiteny"
  // },
  // "ms": {
  //   "id": "ms",
  //   "_name": "Malay",
  //   "nativeName": "bahasa Melayu, بهاس ملايو‎"
  // },
  // "ml": {
  //   "id": "ml",
  //   "_name": "Malayalam",
  //   "nativeName": "മലയാളം"
  // },
  // "mt": {
  //   "id": "mt",
  //   "_name": "Maltese",
  //   "nativeName": "Malti"
  // },
  // "mi": {
  //   "id": "mi",
  //   "_name": "Māori",
  //   "nativeName": "te reo Māori"
  // },
  // "mr": {
  //   "id": "mr",
  //   "_name": "Marathi (Marāṭhī)",
  //   "nativeName": "मराठी"
  // },
  // "mh": {
  //   "id": "mh",
  //   "_name": "Marshallese",
  //   "nativeName": "Kajin M̧ajeļ"
  // },
  // "mn": {
  //   "id": "mn",
  //   "_name": "Mongolian",
  //   "nativeName": "монгол"
  // },
  // "na": {
  //   "id": "na",
  //   "_name": "Nauru",
  //   "nativeName": "Ekakairũ Naoero"
  // },
  // "nv": {
  //   "id": "nv",
  //   "_name": "Navajo, Navaho",
  //   "nativeName": "Diné bizaad, Dinékʼehǰí"
  // },
  // "nb": {
  //   "id": "nb",
  //   "_name": "Norwegian Bokmål",
  //   "nativeName": "Norsk bokmål"
  // },
  // "nd": {
  //   "id": "nd",
  //   "_name": "North Ndebele",
  //   "nativeName": "isiNdebele"
  // },
  // "ne": {
  //   "id": "ne",
  //   "_name": "Nepali",
  //   "nativeName": "नेपाली"
  // },
  // "ng": {
  //   "id": "ng",
  //   "_name": "Ndonga",
  //   "nativeName": "Owambo"
  // },
  // "nn": {
  //   "id": "nn",
  //   "_name": "Norwegian Nynorsk",
  //   "nativeName": "Norsk nynorsk"
  // },
  // "no": {
  //   "id": "no",
  //   "_name": "Norwegian",
  //   "nativeName": "Norsk"
  // },
  // "ii": {
  //   "id": "ii",
  //   "_name": "Nuosu",
  //   "nativeName": "ꆈꌠ꒿ Nuosuhxop"
  // },
  // "nr": {
  //   "id": "nr",
  //   "_name": "South Ndebele",
  //   "nativeName": "isiNdebele"
  // },
  // "oc": {
  //   "id": "oc",
  //   "_name": "Occitan",
  //   "nativeName": "Occitan"
  // },
  // "oj": {
  //   "id": "oj",
  //   "_name": "Ojibwe, Ojibwa",
  //   "nativeName": "ᐊᓂᔑᓈᐯᒧᐎᓐ"
  // },
  // "cu": {
  //   "id": "cu",
  //   "_name": "Old Church Slavonic, Church Slavic, Church Slavonic, Old Bulgarian, Old Slavonic",
  //   "nativeName": "ѩзыкъ словѣньскъ"
  // },
  // "om": {
  //   "id": "om",
  //   "_name": "Oromo",
  //   "nativeName": "Afaan Oromoo"
  // },
  // "or": {
  //   "id": "or",
  //   "_name": "Oriya",
  //   "nativeName": "ଓଡ଼ିଆ"
  // },
  // "os": {
  //   "id": "os",
  //   "_name": "Ossetian, Ossetic",
  //   "nativeName": "ирон æвзаг"
  // },
  // "pa": {
  //   "id": "pa",
  //   "_name": "Panjabi, Punjabi",
  //   "nativeName": "ਪੰਜਾਬੀ, پنجابی‎"
  // },
  // "pi": {
  //   "id": "pi",
  //   "_name": "Pāli",
  //   "nativeName": "पाऴि"
  // },
  // "fa": {
  //   "id": "fa",
  //   "_name": "Persian",
  //   "nativeName": "فارسی"
  // },
  "pl": {
    "id": "pl",
    "_name": "Polish",
    "nativeName": "polski"
  },
  // "ps": {
  //   "id": "ps",
  //   "_name": "Pashto, Pushto",
  //   "nativeName": "پښتو"
  // },
  // "pt": {
  //   "id": "pt",
  //   "_name": "Portuguese",
  //   "nativeName": "Português"
  // },
  // "qu": {
  //   "id": "qu",
  //   "_name": "Quechua",
  //   "nativeName": "Runa Simi, Kichwa"
  // },
  // "rm": {
  //   "id": "rm",
  //   "_name": "Romansh",
  //   "nativeName": "rumantsch grischun"
  // },
  // "rn": {
  //   "id": "rn",
  //   "_name": "Kirundi",
  //   "nativeName": "kiRundi"
  // },
  // "ro": {
  //   "id": "ro",
  //   "_name": "Romanian, Moldavian, Moldovan",
  //   "nativeName": "română"
  // },
  // "ru": {
  //   "id": "ru",
  //   "_name": "Russian",
  //   "nativeName": "русский язык"
  // },
  // "sa": {
  //   "id": "sa",
  //   "_name": "Sanskrit (Saṁskṛta)",
  //   "nativeName": "संस्कृतम्"
  // },
  // "sc": {
  //   "id": "sc",
  //   "_name": "Sardinian",
  //   "nativeName": "sardu"
  // },
  // "sd": {
  //   "id": "sd",
  //   "_name": "Sindhi",
  //   "nativeName": "सिन्धी, سنڌي، سندھی‎"
  // },
  // "se": {
  //   "id": "se",
  //   "_name": "Northern Sami",
  //   "nativeName": "Davvisámegiella"
  // },
  // "sm": {
  //   "id": "sm",
  //   "_name": "Samoan",
  //   "nativeName": "gagana faa Samoa"
  // },
  // "sg": {
  //   "id": "sg",
  //   "_name": "Sango",
  //   "nativeName": "yângâ tî sängö"
  // },
  // "sr": {
  //   "id": "sr",
  //   "_name": "Serbian",
  //   "nativeName": "српски језик"
  // },
  // "gd": {
  //   "id": "gd",
  //   "_name": "Scottish Gaelic; Gaelic",
  //   "nativeName": "Gàidhlig"
  // },
  // "sn": {
  //   "id": "sn",
  //   "_name": "Shona",
  //   "nativeName": "chiShona"
  // },
  // "si": {
  //   "id": "si",
  //   "_name": "Sinhala, Sinhalese",
  //   "nativeName": "සිංහල"
  // },
  // "sk": {
  //   "id": "sk",
  //   "_name": "Slovak",
  //   "nativeName": "slovenčina"
  // },
  // "sl": {
  //   "id": "sl",
  //   "_name": "Slovene",
  //   "nativeName": "slovenščina"
  // },
  // "so": {
  //   "id": "so",
  //   "_name": "Somali",
  //   "nativeName": "Soomaaliga, af Soomaali"
  // },
  // "st": {
  //   "id": "st",
  //   "_name": "Southern Sotho",
  //   "nativeName": "Sesotho"
  // },
  "es": {
    "id": "es",
    "_name": "Spanish; Castilian",
    "nativeName": "español, castellano"
  },
  // "su": {
  //   "id": "su",
  //   "_name": "Sundanese",
  //   "nativeName": "Basa Sunda"
  // },
  // "sw": {
  //   "id": "sw",
  //   "_name": "Swahili",
  //   "nativeName": "Kiswahili"
  // },
  // "ss": {
  //   "id": "ss",
  //   "_name": "Swati",
  //   "nativeName": "SiSwati"
  // },
  // "sv": {
  //   "id": "sv",
  //   "_name": "Swedish",
  //   "nativeName": "svenska"
  // },
  // "ta": {
  //   "id": "ta",
  //   "_name": "Tamil",
  //   "nativeName": "தமிழ்"
  // },
  // "te": {
  //   "id": "te",
  //   "_name": "Telugu",
  //   "nativeName": "తెలుగు"
  // },
  // "tg": {
  //   "id": "tg",
  //   "_name": "Tajik",
  //   "nativeName": "тоҷикӣ, toğikī, تاجیکی‎"
  // },
  // "th": {
  //   "id": "th",
  //   "_name": "Thai",
  //   "nativeName": "ไทย"
  // },
  // "ti": {
  //   "id": "ti",
  //   "_name": "Tigrinya",
  //   "nativeName": "ትግርኛ"
  // },
  // "bo": {
  //   "id": "bo",
  //   "_name": "Tibetan Standard, Tibetan, Central",
  //   "nativeName": "བོད་ཡིག"
  // },
  // "tk": {
  //   "id": "tk",
  //   "_name": "Turkmen",
  //   "nativeName": "Türkmen, Түркмен"
  // },
  // "tl": {
  //   "id": "tl",
  //   "_name": "Tagalog",
  //   "nativeName": "Wikang Tagalog, ᜏᜒᜃᜅ᜔ ᜆᜄᜎᜓᜄ᜔"
  // },
  // "tn": {
  //   "id": "tn",
  //   "_name": "Tswana",
  //   "nativeName": "Setswana"
  // },
  // "to": {
  //   "id": "to",
  //   "_name": "Tonga (Tonga Islands)",
  //   "nativeName": "faka Tonga"
  // },
  // "tr": {
  //   "id": "tr",
  //   "_name": "Turkish",
  //   "nativeName": "Türkçe"
  // },
  // "ts": {
  //   "id": "ts",
  //   "_name": "Tsonga",
  //   "nativeName": "Xitsonga"
  // },
  // "tt": {
  //   "id": "tt",
  //   "_name": "Tatar",
  //   "nativeName": "татарча, tatarça, تاتارچا‎"
  // },
  // "tw": {
  //   "id": "tw",
  //   "_name": "Twi",
  //   "nativeName": "Twi"
  // },
  // "ty": {
  //   "id": "ty",
  //   "_name": "Tahitian",
  //   "nativeName": "Reo Tahiti"
  // },
  // "ug": {
  //   "id": "ug",
  //   "_name": "Uighur, Uyghur",
  //   "nativeName": "Uyƣurqə, ئۇيغۇرچە‎"
  // },
  // "uk": {
  //   "id": "uk",
  //   "_name": "Ukrainian",
  //   "nativeName": "українська"
  // },
  // "ur": {
  //   "id": "ur",
  //   "_name": "Urdu",
  //   "nativeName": "اردو"
  // },
  // "uz": {
  //   "id": "uz",
  //   "_name": "Uzbek",
  //   "nativeName": "zbek, Ўзбек, أۇزبېك‎"
  // },
  // "ve": {
  //   "id": "ve",
  //   "_name": "Venda",
  //   "nativeName": "Tshivenḓa"
  // },
  // "vi": {
  //   "id": "vi",
  //   "_name": "Vietnamese",
  //   "nativeName": "Tiếng Việt"
  // },
  // "vo": {
  //   "id": "vo",
  //   "_name": "Volapük",
  //   "nativeName": "Volapük"
  // },
  // "wa": {
  //   "id": "wa",
  //   "_name": "Walloon",
  //   "nativeName": "Walon"
  // },
  // "cy": {
  //   "id": "cy",
  //   "_name": "Welsh",
  //   "nativeName": "Cymraeg"
  // },
  // "wo": {
  //   "id": "wo",
  //   "_name": "Wolof",
  //   "nativeName": "Wollof"
  // },
  // "fy": {
  //   "id": "fy",
  //   "_name": "Western Frisian",
  //   "nativeName": "Frysk"
  // },
  // "xh": {
  //   "id": "xh",
  //   "_name": "Xhosa",
  //   "nativeName": "isiXhosa"
  // },
  // "yi": {
  //   "id": "yi",
  //   "_name": "Yiddish",
  //   "nativeName": "ייִדיש"
  // },
  // "yo": {
  //   "id": "yo",
  //   "_name": "Yoruba",
  //   "nativeName": "Yorùbá"
  // },
  // "za": {
  //   "id": "za",
  //   "_name": "Zhuang, Chuang",
  //   "nativeName": "Saɯ cueŋƅ, Saw cuengh"
  // }
}

export const DEFAULT_LANGUAGE = {"id":"en","_name":"English","nativeName":"English"};


export const ISO_LANGUAGES = [
  // {"id":"ab","_name":"Abkhaz","nativeName":"аҧсуа"},
  // {"id":"aa","_name":"Afar","nativeName":"Afaraf"},
  // {"id":"af","_name":"Afrikaans","nativeName":"Afrikaans"},
  // {"id":"ak","_name":"Akan","nativeName":"Akan"},
  // {"id":"sq","_name":"Albanian","nativeName":"Shqip"},
  // {"id":"am","_name":"Amharic","nativeName":"አማርኛ"},
  // {"id":"ar","_name":"Arabic","nativeName":"العربية"},
  // {"id":"an","_name":"Aragonese","nativeName":"Aragonés"},
  // {"id":"hy","_name":"Armenian","nativeName":"Հայերեն"},
  // {"id":"as","_name":"Assamese","nativeName":"অসমীয়া"},
  // {"id":"av","_name":"Avaric","nativeName":"авар мацӀ, магӀарул мацӀ"},
  // {"id":"ae","_name":"Avestan","nativeName":"avesta"},
  // {"id":"ay","_name":"Aymara","nativeName":"aymar aru"},
  // {"id":"az","_name":"Azerbaijani","nativeName":"azərbaycan dili"},
  // {"id":"bm","_name":"Bambara","nativeName":"bamanankan"},
  // {"id":"ba","_name":"Bashkir","nativeName":"башҡорт теле"},
  // {"id":"eu","_name":"Basque","nativeName":"euskara, euskera"},
  // {"id":"be","_name":"Belarusian","nativeName":"Беларуская"},
  // {"id":"bn","_name":"Bengali","nativeName":"বাংলা"},
  // {"id":"bh","_name":"Bihari","nativeName":"भोजपुरी"},
  // {"id":"bi","_name":"Bislama","nativeName":"Bislama"},
  // {"id":"bs","_name":"Bosnian","nativeName":"bosanski jezik"},
  // {"id":"br","_name":"Breton","nativeName":"brezhoneg"},
  // {"id":"bg","_name":"Bulgarian","nativeName":"български език"},
  // {"id":"my","_name":"Burmese","nativeName":"ဗမာစာ"},
  // {"id":"ca","_name":"Catalan; Valencian","nativeName":"Català"},
  // {"id":"ch","_name":"Chamorro","nativeName":"Chamoru"},
  // {"id":"ce","_name":"Chechen","nativeName":"нохчийн мотт"},
  // {"id":"ny","_name":"Chichewa; Chewa; Nyanja","nativeName":"chiCheŵa, chinyanja"},
  // {"id":"zh","_name":"Chinese","nativeName":"中文 (Zhōngwén), 汉语, 漢語"},
  // {"id":"cv","_name":"Chuvash","nativeName":"чӑваш чӗлхи"},
  // {"id":"kw","_name":"Cornish","nativeName":"Kernewek"},
  // {"id":"co","_name":"Corsican","nativeName":"corsu, lingua corsa"},
  // {"id":"cr","_name":"Cree","nativeName":"ᓀᐦᐃᔭᐍᐏᐣ"},
  // {"id":"hr","_name":"Croatian","nativeName":"hrvatski"},
  // {"id":"cs","_name":"Czech","nativeName":"česky, čeština"},
  {"id":"da","_name":"Danish","nativeName":"dansk"},
  // {"id":"dv","_name":"Divehi; Dhivehi; Maldivian;","nativeName":"ދިވެހި"},
  {"id":"nl","_name":"Dutch","nativeName":"Nederlands, Vlaams"},
  {"id":"en","_name":"English","nativeName":"English"},
  // {"id":"eo","_name":"Esperanto","nativeName":"Esperanto"},
  // {"id":"et","_name":"Estonian","nativeName":"eesti, eesti keel"},
  // {"id":"ee","_name":"Ewe","nativeName":"Eʋegbe"},
  // {"id":"fo","_name":"Faroese","nativeName":"føroyskt"},
  // {"id":"fj","_name":"Fijian","nativeName":"vosa Vakaviti"},
  // {"id":"fi","_name":"Finnish","nativeName":"suomi, suomen kieli"},
  {"id":"fr","_name":"French","nativeName":"français, langue française"},
  // {"id":"ff","_name":"Fula; Fulah; Pulaar; Pular","nativeName":"Fulfulde, Pulaar, Pular"},
  // {"id":"gl","_name":"Galician","nativeName":"Galego"},
  // {"id":"ka","_name":"Georgian","nativeName":"ქართული"},
  {"id":"de","_name":"German","nativeName":"Deutsch"},
  // {"id":"el","_name":"Greek, Modern","nativeName":"Ελληνικά"},
  // {"id":"gn","_name":"Guaraní","nativeName":"Avañeẽ"},
  // {"id":"gu","_name":"Gujarati","nativeName":"ગુજરાતી"},
  // {"id":"ht","_name":"Haitian; Haitian Creole","nativeName":"Kreyòl ayisyen"},
  // {"id":"ha","_name":"Hausa","nativeName":"Hausa, هَوُسَ"},
  {"id":"he","_name":"Hebrew (modern)","nativeName":"עברית"},
  // {"id":"hz","_name":"Herero","nativeName":"Otjiherero"},
  // {"id":"hi","_name":"Hindi","nativeName":"हिन्दी, हिंदी"},
  // {"id":"ho","_name":"Hiri Motu","nativeName":"Hiri Motu"},
  // {"id":"hu","_name":"Hungarian","nativeName":"Magyar"},
  // {"id":"ia","_name":"Interlingua","nativeName":"Interlingua"},
  // {"id":"id","_name":"Indonesian","nativeName":"Bahasa Indonesia"},
  // {"id":"ie","_name":"Interlingue","nativeName":"Originally called Occidental; then Interlingue after WWII"},
  // {"id":"ga","_name":"Irish","nativeName":"Gaeilge"},
  // {"id":"ig","_name":"Igbo","nativeName":"Asụsụ Igbo"},
  // {"id":"ik","_name":"Inupiaq","nativeName":"Iñupiaq, Iñupiatun"},
  // {"id":"io","_name":"Ido","nativeName":"Ido"},
  // {"id":"is","_name":"Icelandic","nativeName":"Íslenska"},
  {"id":"it","_name":"Italian","nativeName":"Italiano"},
  // {"id":"iu","_name":"Inuktitut","nativeName":"ᐃᓄᒃᑎᑐᑦ"},
  // {"id":"ja","_name":"Japanese","nativeName":"日本語 (にほんご／にっぽんご)"},
  // {"id":"jv","_name":"Javanese","nativeName":"basa Jawa"},
  // {"id":"kl","_name":"Kalaallisut, Greenlandic","nativeName":"kalaallisut, kalaallit oqaasii"},
  // {"id":"kn","_name":"Kannada","nativeName":"ಕನ್ನಡ"},
  // {"id":"kr","_name":"Kanuri","nativeName":"Kanuri"},
  // {"id":"ks","_name":"Kashmiri","nativeName":"कश्मीरी, كشميري‎"},
  // {"id":"kk","_name":"Kazakh","nativeName":"Қазақ тілі"},
  // {"id":"km","_name":"Khmer","nativeName":"ភាសាខ្មែរ"},
  // {"id":"ki","_name":"Kikuyu, Gikuyu","nativeName":"Gĩkũyũ"},
  // {"id":"rw","_name":"Kinyarwanda","nativeName":"Ikinyarwanda"},
  // {"id":"ky","_name":"Kirghiz, Kyrgyz","nativeName":"кыргыз тили"},
  // {"id":"kv","_name":"Komi","nativeName":"коми кыв"},
  // {"id":"kg","_name":"Kongo","nativeName":"KiKongo"},
  // {"id":"ko","_name":"Korean","nativeName":"한국어 (韓國語), 조선말 (朝鮮語)"},
  // {"id":"ku","_name":"Kurdish","nativeName":"Kurdî, كوردی‎"},
  // {"id":"kj","_name":"Kwanyama, Kuanyama","nativeName":"Kuanyama"},
  // {"id":"la","_name":"Latin","nativeName":"latine, lingua latina"},
  // {"id":"lb","_name":"Luxembourgish, Letzeburgesch","nativeName":"Lëtzebuergesch"},
  // {"id":"lg","_name":"Luganda","nativeName":"Luganda"},
  // {"id":"li","_name":"Limburgish, Limburgan, Limburger","nativeName":"Limburgs"},
  // {"id":"ln","_name":"Lingala","nativeName":"Lingála"},
  // {"id":"lo","_name":"Lao","nativeName":"ພາສາລາວ"},
  // {"id":"lt","_name":"Lithuanian","nativeName":"lietuvių kalba"},
  // {"id":"lu","_name":"Luba-Katanga","nativeName":""},
  // {"id":"lv","_name":"Latvian","nativeName":"latviešu valoda"},
  // {"id":"gv","_name":"Manx","nativeName":"Gaelg, Gailck"},
  // {"id":"mk","_name":"Macedonian","nativeName":"македонски јазик"},
  // {"id":"mg","_name":"Malagasy","nativeName":"Malagasy fiteny"},
  // {"id":"ms","_name":"Malay","nativeName":"bahasa Melayu, بهاس ملايو‎"},
  // {"id":"ml","_name":"Malayalam","nativeName":"മലയാളം"},
  // {"id":"mt","_name":"Maltese","nativeName":"Malti"},
  // {"id":"mi","_name":"Māori","nativeName":"te reo Māori"},
  // {"id":"mr","_name":"Marathi (Marāṭhī)","nativeName":"मराठी"},
  // {"id":"mh","_name":"Marshallese","nativeName":"Kajin M̧ajeļ"},
  // {"id":"mn","_name":"Mongolian","nativeName":"монгол"},
  // {"id":"na","_name":"Nauru","nativeName":"Ekakairũ Naoero"},
  // {"id":"nv","_name":"Navajo, Navaho","nativeName":"Diné bizaad, Dinékʼehǰí"},
  // {"id":"nb","_name":"Norwegian Bokmål","nativeName":"Norsk bokmål"},
  // {"id":"nd","_name":"North Ndebele","nativeName":"isiNdebele"},
  // {"id":"ne","_name":"Nepali","nativeName":"नेपाली"},
  // {"id":"ng","_name":"Ndonga","nativeName":"Owambo"},
  // {"id":"nn","_name":"Norwegian Nynorsk","nativeName":"Norsk nynorsk"},
  // {"id":"no","_name":"Norwegian","nativeName":"Norsk"},
  // {"id":"ii","_name":"Nuosu","nativeName":"ꆈꌠ꒿ Nuosuhxop"},
  // {"id":"nr","_name":"South Ndebele","nativeName":"isiNdebele"},
  // {"id":"oc","_name":"Occitan","nativeName":"Occitan"},
  // {"id":"oj","_name":"Ojibwe, Ojibwa","nativeName":"ᐊᓂᔑᓈᐯᒧᐎᓐ"},
  // {"id":"cu","_name":"Old Church Slavonic, Church Slavic, Church Slavonic, Old Bulgarian, Old Slavonic","nativeName":"ѩзыкъ словѣньскъ"},
  // {"id":"om","_name":"Oromo","nativeName":"Afaan Oromoo"},
  // {"id":"or","_name":"Oriya","nativeName":"ଓଡ଼ିଆ"},
  // {"id":"os","_name":"Ossetian, Ossetic","nativeName":"ирон æвзаг"},
  // {"id":"pa","_name":"Panjabi, Punjabi","nativeName":"ਪੰਜਾਬੀ, پنجابی‎"},
  // {"id":"pi","_name":"Pāli","nativeName":"पाऴि"},
  // {"id":"fa","_name":"Persian","nativeName":"فارسی"},
  {"id":"pl","_name":"Polish","nativeName":"polski"},
  // {"id":"ps","_name":"Pashto, Pushto","nativeName":"پښتو"},
  // {"id":"pt","_name":"Portuguese","nativeName":"Português"},
  // {"id":"qu","_name":"Quechua","nativeName":"Runa Simi, Kichwa"},
  // {"id":"rm","_name":"Romansh","nativeName":"rumantsch grischun"},
  // {"id":"rn","_name":"Kirundi","nativeName":"kiRundi"},
  // {"id":"ro","_name":"Romanian, Moldavian, Moldovan","nativeName":"română"},
  // {"id":"ru","_name":"Russian","nativeName":"русский язык"},
  // {"id":"sa","_name":"Sanskrit (Saṁskṛta)","nativeName":"संस्कृतम्"},
  // {"id":"sc","_name":"Sardinian","nativeName":"sardu"},
  // {"id":"sd","_name":"Sindhi","nativeName":"सिन्धी, سنڌي، سندھی‎"},
  // {"id":"se","_name":"Northern Sami","nativeName":"Davvisámegiella"},
  // {"id":"sm","_name":"Samoan","nativeName":"gagana faa Samoa"},
  // {"id":"sg","_name":"Sango","nativeName":"yângâ tî sängö"},
  // {"id":"sr","_name":"Serbian","nativeName":"српски језик"},
  // {"id":"gd","_name":"Scottish Gaelic; Gaelic","nativeName":"Gàidhlig"},
  // {"id":"sn","_name":"Shona","nativeName":"chiShona"},
  // {"id":"si","_name":"Sinhala, Sinhalese","nativeName":"සිංහල"},
  // {"id":"sk","_name":"Slovak","nativeName":"slovenčina"},
  // {"id":"sl","_name":"Slovene","nativeName":"slovenščina"},
  // {"id":"so","_name":"Somali","nativeName":"Soomaaliga, af Soomaali"},
  // {"id":"st","_name":"Southern Sotho","nativeName":"Sesotho"},
  {"id":"es","_name":"Spanish; Castilian","nativeName":"español, castellano"},
  // {"id":"su","_name":"Sundanese","nativeName":"Basa Sunda"},
  // {"id":"sw","_name":"Swahili","nativeName":"Kiswahili"},
  // {"id":"ss","_name":"Swati","nativeName":"SiSwati"},
  // {"id":"sv","_name":"Swedish","nativeName":"svenska"},
  // {"id":"ta","_name":"Tamil","nativeName":"தமிழ்"},
  // {"id":"te","_name":"Telugu","nativeName":"తెలుగు"},
  // {"id":"tg","_name":"Tajik","nativeName":"тоҷикӣ, toğikī, تاجیکی‎"},
  // {"id":"th","_name":"Thai","nativeName":"ไทย"},
  // {"id":"ti","_name":"Tigrinya","nativeName":"ትግርኛ"},
  // {"id":"bo","_name":"Tibetan Standard, Tibetan, Central","nativeName":"བོད་ཡིག"},
  // {"id":"tk","_name":"Turkmen","nativeName":"Türkmen, Түркмен"},
  // {"id":"tl","_name":"Tagalog","nativeName":"Wikang Tagalog, ᜏᜒᜃᜅ᜔ ᜆᜄᜎᜓᜄ᜔"},
  // {"id":"tn","_name":"Tswana","nativeName":"Setswana"},
  // {"id":"to","_name":"Tonga (Tonga Islands)","nativeName":"faka Tonga"},
  // {"id":"tr","_name":"Turkish","nativeName":"Türkçe"},
  // {"id":"ts","_name":"Tsonga","nativeName":"Xitsonga"},
  // {"id":"tt","_name":"Tatar","nativeName":"татарча, tatarça, تاتارچا‎"},
  // {"id":"tw","_name":"Twi","nativeName":"Twi"},
  // {"id":"ty","_name":"Tahitian","nativeName":"Reo Tahiti"},
  // {"id":"ug","_name":"Uighur, Uyghur","nativeName":"Uyƣurqə, ئۇيغۇرچە‎"},
  // {"id":"uk","_name":"Ukrainian","nativeName":"українська"},
  // {"id":"ur","_name":"Urdu","nativeName":"اردو"},
  // {"id":"uz","_name":"Uzbek","nativeName":"zbek, Ўзбек, أۇزبېك‎"},
  // {"id":"ve","_name":"Venda","nativeName":"Tshivenḓa"},
  // {"id":"vi","_name":"Vietnamese","nativeName":"Tiếng Việt"},
  // {"id":"vo","_name":"Volapük","nativeName":"Volapük"},
  // {"id":"wa","_name":"Walloon","nativeName":"Walon"},
  // {"id":"cy","_name":"Welsh","nativeName":"Cymraeg"},
  // {"id":"wo","_name":"Wolof","nativeName":"Wollof"},
  // {"id":"fy","_name":"Western Frisian","nativeName":"Frysk"},
  // {"id":"xh","_name":"Xhosa","nativeName":"isiXhosa"},
  // {"id":"yi","_name":"Yiddish","nativeName":"ייִדיש"},
  // {"id":"yo","_name":"Yoruba","nativeName":"Yorùbá"},
  // {"id":"za","_name":"Zhuang, Chuang","nativeName":"Saɯ cueŋƅ, Saw cuengh"}
]
