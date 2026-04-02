const PUBS = [
  {
    name: "Szimpla Kert",
    type: "romkocsma",
    address: "1075 Budapest, Kazinczy u. 14.",
    rating: 4.5,
    desc: "Budapest legelső és leghíresebb romkocsmája. Óriási, többszintes tér, élőzene, vásár vasárnap.",
    lat: 47.4964,
    lng: 19.0618
  },
  {
    name: "Élesztőház",
    type: "söröző",
    address: "1094 Budapest, Tűzoltó u. 22.",
    rating: 4.6,
    desc: "A hazai kraftsör-forradalom origója. 30 sörcsap kizárólag magyar főzdékkel, street food udvarral.",
    lat: 47.4875,
    lng: 19.0700
  },
  {
    name: "Ibolya Espresso",
    type: "kocsma",
    address: "1053 Budapest, Ferenciek tere 5.",
    rating: 4.3,
    desc: "1968 óta működő retró presszó a Ferenciek terén. Legendás melegszendvics, Bambi üdítő.",
    lat: 47.4928,
    lng: 19.0552
  },
  {
    name: "Mátra Borozó",
    type: "borozó",
    address: "1011 Budapest, Corvin tér 1.",
    rating: 4.4,
    desc: "Buda legautentikusabb borozója 1948 óta. Lambériás falak, kanálmért bor, zsíros kenyér.",
    lat: 47.4985,
    lng: 19.0363
  },
  {
    name: "Kisüzem",
    type: "kocsma",
    address: "1077 Budapest, Kis Diófa u. 2.",
    rating: 4.5,
    desc: "A bulinegyed biztos pontja, közel 100 féle rummal. Nappal kávéház, este pezsgő kocsma.",
    lat: 47.4966,
    lng: 19.0641
  },
  {
    name: "Fekete Kutya",
    type: "kocsma",
    address: "1074 Budapest, Dob u. 31.",
    rating: 4.6,
    desc: "Kultúrkocsma a bulinegyed szívében. Csúcsminőségű sörök, jó borok, önazonos hangulat.",
    lat: 47.4980,
    lng: 19.0650
  },
  {
    name: "Keleti Waiting Room",
    type: "söröző",
    address: "1077 Budapest, Bethlen Gábor u. 3.",
    rating: 4.5,
    desc: "Underground hangulatú craft sör paradicsom a Keleti mellett. 30 csapolt és üveges sör.",
    lat: 47.4990,
    lng: 19.0759
  },
  {
    name: "Hintaló Iszoda",
    type: "kocsma",
    address: "1081 Budapest, Bacsó Béla u. 15.",
    rating: 4.4,
    desc: "A város egyetlen iszodája. Nagyi nappali hangulat, koktélok és változó pop-up konyha.",
    lat: 47.4940,
    lng: 19.0706
  },
  {
    name: "Tücsök Sörkert",
    type: "söröző",
    address: "1143 Budapest, Stefánia út 29.",
    rating: 4.3,
    desc: "Zugló legendás, 70+ éves kerthelyiséges kocsmája. Szurkolás, grill, retró hangulat.",
    lat: 47.5082,
    lng: 19.0860
  },
  {
    name: "Lámpás",
    type: "kocsma",
    address: "1074 Budapest, Dob u. 27.",
    rating: 4.4,
    desc: "Kultikus pincekocsma és koncerthelyszín. 15 éve minden este élőzene belépő nélkül.",
    lat: 47.4982,
    lng: 19.0645
  },
  {
    name: "Libella Kávézó",
    type: "kocsma",
    address: "1117 Budapest, Budafoki út 7.",
    rating: 4.3,
    desc: "30 éves retró kocsma a Bartók Béla út mellett. Kutya-, bicikli- és emberbarát.",
    lat: 47.4748,
    lng: 19.0563
  },
  {
    name: "Kiadó Kocsma",
    type: "kocsma",
    address: "1061 Budapest, Jókai tér 3.",
    rating: 4.3,
    desc: "Budapest egyik legismertebb pub-ja a Jókai téren. Nemzetközi konyha, barátságos hangulat.",
    lat: 47.5040,
    lng: 19.0604
  },
  {
    name: "Anker't",
    type: "romkocsma",
    address: "1061 Budapest, Paulay Ede u. 33.",
    rating: 4.2,
    desc: "Menő romkocsma élő showkkal és open mic estekkel. A budapesti underground kedvence.",
    lat: 47.5020,
    lng: 19.0614
  },
  {
    name: "Kuplung",
    type: "romkocsma",
    address: "1075 Budapest, Király u. 46.",
    rating: 4.3,
    desc: "Underground dekorációjú romkocsma graffitikkel. Kiváló konyha és hideg sör.",
    lat: 47.4997,
    lng: 19.0630
  },
  {
    name: "Ellátó Kert",
    type: "romkocsma",
    address: "1075 Budapest, Kazinczy u. 48.",
    rating: 4.2,
    desc: "Mexikói hangulatú, nyitott udvaros romkocsma a Kazinczy utcában. Csocsó, lazulás.",
    lat: 47.4962,
    lng: 19.0627
  },
  {
    name: "Csendes Létterem",
    type: "romkocsma",
    address: "1053 Budapest, Ferenczy István u. 5.",
    rating: 4.3,
    desc: "Vintage bár & kávézó egyedi dekorral. A falakon szórakoztató feliratokkal teli.",
    lat: 47.4922,
    lng: 19.0574
  },
  {
    name: "Legfelsőbb Beeróság",
    type: "söröző",
    address: "1074 Budapest, Dohány u. 20.",
    rating: 4.5,
    desc: "A sörök szerelmeseinek Mekkája. Több száz söre van lager-től IPA-ig.",
    lat: 47.4963,
    lng: 19.0623
  },
  {
    name: "CDFŰ Kultúrpince",
    type: "kocsma",
    address: "1053 Budapest, Kecskeméti u. 2.",
    rating: 4.6,
    desc: "Rejtett pincekocsma bőséges rum- és whiskeykínálattal, darts terem.",
    lat: 47.4905,
    lng: 19.0588
  },
  {
    name: "Cintányéros Borozó",
    type: "borozó",
    address: "1085 Budapest, Stáhly u. 5.",
    rating: 4.8,
    desc: "A Corvin-negyed rejtett gyöngyszeme. Hagyományos magyar borok intim környezetben.",
    lat: 47.4893,
    lng: 19.0637
  },
  {
    name: "Crafty Bar",
    type: "söröző",
    address: "1093 Budapest, Tompa u. 7.",
    rating: 4.4,
    desc: "Magyar kézműves sörök kedvelőinek. Csendes, de élénk környék nyári estéken.",
    lat: 47.4860,
    lng: 19.0678
  },
  {
    name: "Mazel Tov",
    type: "romkocsma",
    address: "1072 Budapest, Akácfa u. 47.",
    rating: 4.3,
    desc: "Stílusos, tágas kulturális tér a zsidónegyedben. Remek koktélok és ételek.",
    lat: 47.4975,
    lng: 19.0665
  },
  {
    name: "Tik-Tak Presszó",
    type: "kocsma",
    address: "1126 Budapest, Böszörményi út 17/c.",
    rating: 4.4,
    desc: "Régi budai presszó hangulat, bővülő whiskey-, pálinka- és sörkínálattal.",
    lat: 47.4946,
    lng: 19.0218
  },
  {
    name: "Szomjas Hajó",
    type: "kocsma",
    address: "1117 Budapest, Goldmann György tér 1.",
    rating: 4.2,
    desc: "Ikonikus hajókocsma a Duna-parton. Sörök, koktélok, nyári hangulat.",
    lat: 47.4722,
    lng: 19.0569
  },
  {
    name: "Dürer Kert",
    type: "romkocsma",
    address: "1074 Budapest, Asbóth u. 7.",
    rating: 4.2,
    desc: "Koncerthelyszín és romkocsma egyben. Élőzene, DJ estek, alternatív kultúra.",
    lat: 47.4998,
    lng: 19.0666
  },
  {
    name: "A Grund",
    type: "romkocsma",
    address: "1082 Budapest, Nagytemplom u. 30.",
    rating: 4.3,
    desc: "Családias hangulatú romkocsma sörkerttel. Jó italok, nyugodt atmoszféra.",
    lat: 47.4945,
    lng: 19.0690
  },
  {
    name: "Kertem",
    type: "romkocsma",
    address: "1077 Budapest, Dob u. 20.",
    rating: 4.0,
    desc: "Zöld udvaros romkocsma a bulinegyedben. Sörkert, koktélok, barbecue.",
    lat: 47.4983,
    lng: 19.0638
  },
  {
    name: "Madhouse",
    type: "söröző",
    address: "1052 Budapest, Petőfi Sándor u. 5.",
    rating: 4.7,
    desc: "Budapest legjobban értékelt sörözője. Kiváló craft sörök és kacsa ételek.",
    lat: 47.4914,
    lng: 19.0530
  },
  {
    name: "Hops Beer Bar",
    type: "söröző",
    address: "1092 Budapest, Ráday u. 17.",
    rating: 4.5,
    desc: "A belváros rejtett gyöngyszeme. Kézműves sörök, barátságos és laza hangulat.",
    lat: 47.4855,
    lng: 19.0631
  },
  {
    name: "Dzzs Bár",
    type: "romkocsma",
    address: "1081 Budapest, Kőfaragó u. 7.",
    rating: 4.3,
    desc: "Budapesti fiatalok kultikus kocsmája, igazi romkocsma hangulattal.",
    lat: 47.4925,
    lng: 19.0700
  },
  {
    name: "Pótkulcs",
    type: "kocsma",
    address: "1088 Budapest, Csepreghy u. 2.",
    rating: 4.3,
    desc: "Egyetemisták kedvence a Corvin-negyed mellett. Barátságos árak, jó zene.",
    lat: 47.4882,
    lng: 19.0658
  },
  {
    name: "Doblo Wine Bar",
    type: "borozó",
    address: "1072 Budapest, Dob u. 20.",
    rating: 4.4,
    desc: "A zsidónegyedben rejtőzködő borozó. Kiváló magyar borok, rusztikus belső.",
    lat: 47.4984,
    lng: 19.0637
  },
  {
    name: "Corvintető",
    type: "romkocsma",
    address: "1084 Budapest, Blaha Lujza tér 1-2.",
    rating: 4.1,
    desc: "Tetőteraszos szórakozóhely gyönyörű kilátással. Techno zene napfelkeltéig.",
    lat: 47.4960,
    lng: 19.0735
  },
  {
    name: "Léhűtő",
    type: "söröző",
    address: "1094 Budapest, Tűzoltó u. 22/B.",
    rating: 4.3,
    desc: "Kézműves söröző a Tűzoltó utcában. Romkocsmás sörkert, lazulásra tökéletes.",
    lat: 47.4878,
    lng: 19.0695
  },
  {
    name: "Trapéz",
    type: "kocsma",
    address: "1077 Budapest, Wesselényi u. 28.",
    rating: 4.9,
    desc: "Kiváló minősítésű bár romkocsma stílusban. Koktélok és sörkínálat.",
    lat: 47.4974,
    lng: 19.0655
  },
  {
    name: "Pinyó Klub",
    type: "romkocsma",
    address: "1082 Budapest, Futó u. 46.",
    rating: 4.3,
    desc: "Romkocsma és söröző a VIII. kerületben. Megfizethető italok, jó társaság.",
    lat: 47.4900,
    lng: 19.0720
  }
];
