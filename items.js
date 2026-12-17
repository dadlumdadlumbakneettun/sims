function normalizeTr(str) {
    return str.toLocaleLowerCase('tr-TR')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .trim();
}

const COLOR_MAP = {
    'acik mavi': '#87bdd6',
    'koyu mavi': '#38638a',
    'acik yesil': '#84c98b',
    'koyu yesil': '#366b41',
    'acik pembe': '#ebb0c5',
    'kirmizi': '#c94f4f',
    'red': '#c94f4f',
    'mavi': '#5d95b8',
    'blue': '#5d95b8',
    'yesil': '#5ca368',
    'green': '#5ca368',
    'sari': '#deb54b',
    'yellow': '#deb54b',
    'turuncu': '#d98448',
    'orange': '#d98448',
    'mor': '#8f63ab',
    'purple': '#8f63ab',
    'lila': '#b48fd1',
    'pembe': '#d9779b',
    'pink': '#d9779b',
    'siyah': '#393d45',
    'black': '#393d45',
    'beyaz': '#edf2f5',
    'white': '#edf2f5',
    'gri': '#8e959c',
    'gray': '#8e959c',
    'grey': '#8e959c',
    'kahverengi': '#946141',
    'kahve': '#946141',
    'brown': '#946141',
    'lacivert': '#38517a',
    'turkuaz': '#58b4ba',
    'camgobegi': '#58b4ba',
    'cyan': '#58b4ba',
    'krem': '#e6decb',
    'bej': '#d4c8ae',
    'altin': '#d6a947',
    'gold': '#d6a947',
    'gumus': '#b8c2c7',
    'bordo': '#8a3444',
    'neon': '#49d977'
};

const TEST_COLORS = [
    { name: '', label: 'OTO', hex: null },
    { name: 'kirmizi', label: 'Kirmizi', hex: '#c94f4f' },
    { name: 'mavi', label: 'Mavi', hex: '#5d95b8' },
    { name: 'yesil', label: 'Yesil', hex: '#5ca368' },
    { name: 'sari', label: 'Sari', hex: '#deb54b' },
    { name: 'mor', label: 'Mor', hex: '#8f63ab' },
    { name: 'pembe', label: 'Pembe', hex: '#d9779b' },
    { name: 'turuncu', label: 'Turuncu', hex: '#d98448' },
    { name: 'turkuaz', label: 'Turkuaz', hex: '#58b4ba' },
    { name: 'altin', label: 'Altin', hex: '#d6a947' },
    { name: 'siyah', label: 'Siyah', hex: '#393d45' },
    { name: 'beyaz', label: 'Beyaz', hex: '#edf2f5' }
];

// 1. EŞYA ANAHTAR KELİMELERİ (Özel/uzun ifadeler her zaman üstte!)
const ITEM_MATCHERS = [
    // --- Öncelikli Çok Kelimeli Eşyalar ---
    { type: 'oyuncu_koltugu', label: 'Oyuncu Koltugu', cmd: 'oyuncu koltugu', keys: ['oyuncu koltugu', 'gaming koltuk'] },
    { type: 'tekli_koltuk', label: 'Tekli Koltuk', cmd: 'tekli koltuk', keys: ['tekli koltuk', 'berjer'] },
    { type: 'armut_koltuk', label: 'Armut Koltuk', cmd: 'armut koltuk', keys: ['armut koltuk', 'armut', 'puf'] },
    { type: 'sallanan_sandalye', label: 'Sallanan Sandalye', cmd: 'sallanan sandalye', keys: ['sallanan sandalye', 'sandalye'] },
    { type: 'yayin_mikrofonu', label: 'Yayin Mikrofonu', cmd: 'mikrofon', keys: ['yayin mikrofonu', 'mikrofon'] },
    { type: 'robot_supurge', label: 'Robot Supurge', cmd: 'robot supurge', keys: ['robot supurge', 'supurge'] },
    { type: 'kahve_makinesi', label: 'Kahve Makinesi', cmd: 'kahve makinesi', keys: ['kahve makinesi', 'espresso'] },
    { type: 'tost_makinesi', label: 'Tost Makinesi', cmd: 'tost makinesi', keys: ['tost makinesi', 'tost'] },
    { type: 'bulasik_makinesi', label: 'Bulasik Makinesi', cmd: 'bulasik makinesi', keys: ['bulasik makinesi', 'bulasik'] },
    { type: 'kurutma_makinesi', label: 'Kurutma Makinesi', cmd: 'kurutma makinesi', keys: ['kurutma makinesi', 'kurutma'] },
    { type: 'camasir', label: 'Camasir Makinesi', cmd: 'camasir makinesi', keys: ['camasir makinesi', 'camasir'] },
    { type: 'misir_makinesi', label: 'Patlamis Misir', cmd: 'patlamis misir', keys: ['patlamis misir', 'popcorn', 'misir'] },
    { type: 'su_sebili', label: 'Su Sebili / Damacana', cmd: 'su sebili', keys: ['su sebili', 'damacana'] },
    { type: 'mutfak_tezgahi', label: 'Mutfak Tezgahi', cmd: 'mutfak tezgahi', keys: ['mutfak tezgahi', 'tezgah'] },
    { type: 'makyaj_masasi', label: 'Makyaj Masasi', cmd: 'makyaj masasi', keys: ['makyaj masasi', 'tuvalet masasi'] },
    { type: 'utuleme', label: 'Utu Masasi', cmd: 'utu masasi', keys: ['utu masasi', 'utu'] },
    { type: 'bilardo', label: 'Bilardo Masasi', cmd: 'bilardo', keys: ['bilardo masasi', 'bilardo'] },
    { type: 'satranc', label: 'Satranc Masasi', cmd: 'satranc', keys: ['satranc masasi', 'satranc'] },
    { type: 'bar_taburesi', label: 'Bar Taburesi', cmd: 'bar taburesi', keys: ['bar taburesi', 'tabure'] },
    { type: 'dus_kabini', label: 'Dus Kabini', cmd: 'dus kabini', keys: ['dus kabini', 'duskabin', 'dusakabin', 'kabin', 'dus'] },
    { type: 'boy_aynasi', label: 'Boy Aynasi', cmd: 'boy aynasi', keys: ['boy aynasi'] },
    { type: 'kedi_agaci', label: 'Kedi Agaci', cmd: 'kedi agaci', keys: ['kedi agaci', 'tirmalama'] },
    { type: 'kedi', label: 'Kedi', cmd: 'kedi', keys: ['kedi evi', 'kedi'] },
    { type: 'kus_kafesi', label: 'Kus Kafesi', cmd: 'kus kafesi', keys: ['kus kafesi', 'papagan', 'kus'] },
    { type: 'meyve_sepeti', label: 'Meyve Sepeti', cmd: 'meyve sepeti', keys: ['meyve sepeti', 'meyve'] },
    { type: 'yilbasi_agaci', label: 'Cam Agaci (Yilbasi)', cmd: 'cam agaci', keys: ['yilbasi agaci', 'cam agaci'] },
    { type: 'kosu_bandi', label: 'Kosu Bandi', cmd: 'kosu bandi', keys: ['kosu bandi', 'treadmill'] },
    { type: 'kum_torbasi', label: 'Boks Torbasi', cmd: 'boks torbasi', keys: ['boks torbasi', 'kum torbasi', 'boks'] },
    { type: 'yoga_mati', label: 'Yoga Mati', cmd: 'yoga mati', keys: ['yoga mati', 'yoga'] },
    { type: 'disko_topu', label: 'Disko Topu', cmd: 'disko topu', keys: ['disko topu', 'disko'] },
    { type: 'mantar_lamba', label: 'Mantar Lamba', cmd: 'mantar lamba', keys: ['mantar lamba', 'mantar'] },
    { type: 'gece_lambasi', label: 'Lav / Gece Lambasi', cmd: 'gece lambasi', keys: ['gece lambasi', 'lav lamba'] },
    { type: 'neon_tabela', label: 'Neon Tabela', cmd: 'neon tabela', keys: ['neon tabela', 'tabela'] },
    { type: 'led_raf', label: 'Isikli Duvar Rafi', cmd: 'duvar rafi', keys: ['duvar rafi', 'raf'] },
    { type: 'plak_duvar', label: 'Altin Plak Duvari', cmd: 'altin plak', keys: ['plak duvar', 'altin plak'] },
    { type: 'poster_oyun', label: 'Oyun Posteri', cmd: 'oyun posteri', keys: ['oyun posteri', 'poster', 'afis'] },
    { type: 'kardan_adam', label: 'Kardan Adam', cmd: 'kardan adam', keys: ['kardan adam'] },
    { type: 'uzay_roketi', label: 'Uzay Roketi', cmd: 'uzay roketi', keys: ['uzay roketi', 'roket', 'uzay'] },
    { type: 'kamp_cadiri', label: 'Oda Cadiri', cmd: 'cadir', keys: ['oda cadiri', 'cadir', 'kamp'] },
    { type: 'kutuphane_kure', label: 'Dunya Kuresi', cmd: 'dunya kuresi', keys: ['dunya kuresi', 'kure'] },
    { type: 'cicek_vazosu', label: 'Gul Vazosu', cmd: 'vazo', keys: ['gul vazosu', 'vazo', 'gul'] },
    { type: 'cop_kovasi', label: 'Cop Kovasi', cmd: 'cop kovasi', keys: ['cop kovasi', 'cop'] },

    // --- Mevcut 32 Temel Eşya ---
    { type: 'radyo', label: 'Radyo / Pikap', cmd: 'radyo', keys: ['muzik seti', 'boombox', 'pikap', 'radyo'] },
    { type: 'tv', label: 'Televizyon (TV)', cmd: 'tv', keys: ['televizyon', 'plazma', 'tv'] },
    { type: 'pc', label: 'Bilgisayar / PC', cmd: 'pc', keys: ['bilgisayar', 'oyun masasi', 'calisma masasi', 'pc'] },
    { type: 'yatak', label: 'Yatak', cmd: 'yatak', keys: ['yatak', 'baza'] },
    { type: 'kombi', label: 'Kombi', cmd: 'kombi', keys: ['kombi', 'kalorifer', 'petek'] },
    { type: 'kuvet', label: 'Kuvet', cmd: 'kuvet', keys: ['kuvet'] },
    { type: 'kitaplik', label: 'Kitaplik', cmd: 'kitaplik', keys: ['kitaplik'] },
    { type: 'hali', label: 'Hali', cmd: 'hali', keys: ['hali', 'kilim', 'paspas'] },
    { type: 'koltuk', label: 'Koltuk (Kanepe)', cmd: 'koltuk', keys: ['koltuk', 'kanepe', 'divan', 'sedir'] },
    { type: 'cerceve', label: 'Cerceve / Tablo', cmd: 'cerceve', keys: ['cerceve', 'tablo', 'resim'] },
    { type: 'gitar', label: 'Gitar', cmd: 'gitar', keys: ['gitar', 'saz', 'baglama'] },
    { type: 'klozet', label: 'Klozet', cmd: 'klozet', keys: ['klozet', 'tuvalet', 'wc'] },
    { type: 'ayna', label: 'Ayna', cmd: 'ayna', keys: ['ayna'] },
    { type: 'buzdolabi', label: 'Buzdolabi', cmd: 'buzdolabi', keys: ['buzdolabi'] },
    { type: 'akvaryum', label: 'Akvaryum', cmd: 'akvaryum', keys: ['akvaryum', 'balik'] },
    { type: 'piyano', label: 'Piyano', cmd: 'piyano', keys: ['piyano'] },
    { type: 'somine', label: 'Somine', cmd: 'somine', keys: ['somine', 'soba'] },
    { type: 'klima', label: 'Klima', cmd: 'klima', keys: ['klima'] },
    { type: 'lamba', label: 'Lambader', cmd: 'lamba', keys: ['lambader', 'abajur', 'lamba', 'avize'] },
    { type: 'bitki', label: 'Bitki / Saksi', cmd: 'bitki', keys: ['bitki', 'cicek', 'saksi', 'agac'] },
    { type: 'sehpa', label: 'Sehpa', cmd: 'sehpa', keys: ['sehpa'] },
    { type: 'atari', label: 'Atari / Arcade', cmd: 'atari', keys: ['atari', 'arcade'] },
    { type: 'firin', label: 'Firin / Ocak', cmd: 'firin', keys: ['firin', 'ocak'] },
    { type: 'lavabo', label: 'Lavabo', cmd: 'lavabo', keys: ['lavabo', 'musluk'] },
    { type: 'saat', label: 'Saat', cmd: 'saat', keys: ['saat'] },
    { type: 'sandik', label: 'Sandik', cmd: 'sandik', keys: ['sandik', 'hazine'] },
    { type: 'sepet', label: 'Sepet', cmd: 'sepet', keys: ['sepet'] },
    { type: 'vantilator', label: 'Vantilator', cmd: 'vantilator', keys: ['vantilator', 'pervane'] },

    // --- Kalan Yeni Eşyalar ---
    { type: 'vr_seti', label: 'VR Gozluk Standi', cmd: 'vr', keys: ['sanal gerceklik', 'vr'] },
    { type: 'konsol', label: 'Oyun Konsolu (PS5)', cmd: 'konsol', keys: ['playstation', 'konsol', 'ps5', 'xbox'] },
    { type: 'laptop', label: 'Laptop', cmd: 'laptop', keys: ['laptop', 'dizustu'] },
    { type: 'yazici', label: 'Yazici', cmd: 'yazici', keys: ['yazici', 'printer'] },
    { type: 'kamera', label: 'Kamera Tripodu', cmd: 'kamera', keys: ['kamera', 'webcam', 'tripod'] },
    { type: 'hoparlor', label: 'Kule Hoparlor', cmd: 'hoparlor', keys: ['hoparlor', 'ses sistemi', 'subwoofer'] },
    { type: 'dj_seti', label: 'DJ Mikseri', cmd: 'dj seti', keys: ['dj seti', 'mikser', 'dj'] },
    { type: 'server', label: 'Sunucu Kasasi', cmd: 'server', keys: ['sunucu', 'server', 'kasa pc'] },
    { type: 'telefon_kulubesi', label: 'Retro Telefon', cmd: 'telefon', keys: ['ankesorlu', 'telefon'] },
    { type: 'projektor', label: 'Projektor', cmd: 'projektor', keys: ['projektor', 'sinema'] },
    { type: 'teleskop', label: 'Teleskop', cmd: 'teleskop', keys: ['teleskop'] },
    { type: 'mikroskop', label: 'Mikroskop', cmd: 'mikroskop', keys: ['mikroskop'] },
    { type: 'mikrodalga', label: 'Mikrodalga', cmd: 'mikrodalga', keys: ['mikrodalga'] },
    { type: 'yemek_masasi', label: 'Yemek Masasi', cmd: 'yemek masasi', keys: ['yemek masasi', 'masa'] },
    { type: 'pasta', label: 'Dogum Gunu Pastasi', cmd: 'pasta', keys: ['pasta', 'kek'] },
    { type: 'pizza', label: 'Pizza Standi', cmd: 'pizza', keys: ['pizza'] },
    { type: 'hamburger', label: 'Dev Burger', cmd: 'hamburger', keys: ['hamburger', 'burger'] },
    { type: 'doner', label: 'Doner Tezgahi', cmd: 'doner', keys: ['doner', 'iskender'] },
    { type: 'caydanlik', label: 'Semaver / Caydanlik', cmd: 'semaver', keys: ['semaver', 'caydanlik', 'cay'] },
    { type: 'dondurma', label: 'Dondurma Dolabi', cmd: 'dondurma', keys: ['dondurma'] },
    { type: 'otomat', label: 'Icecek Otomati', cmd: 'otomat', keys: ['otomat'] },
    { type: 'mangal', label: 'Mangal', cmd: 'mangal', keys: ['mangal', 'barbeku'] },
    { type: 'gardrop', label: 'Gardrop', cmd: 'gardrop', keys: ['gardrop', 'elbise dolabi'] },
    { type: 'komodin', label: 'Komodin', cmd: 'komodin', keys: ['komodin'] },
    { type: 'hamak', label: 'Hamak', cmd: 'hamak', keys: ['hamak'] },
    { type: 'paravan', label: 'Paravan', cmd: 'paravan', keys: ['paravan', 'bolme'] },
    { type: 'askilik', label: 'Askilik', cmd: 'askilik', keys: ['askilik', 'portmanto'] },
    { type: 'ayakkabilik', label: 'Ayakkabilik', cmd: 'ayakkabilik', keys: ['ayakkabilik'] },
    { type: 'vitrin', label: 'Cam Vitrin', cmd: 'vitrin', keys: ['vitrin', 'gumusluk'] },
    { type: 'ranza', label: 'Ranza', cmd: 'ranza', keys: ['ranza'] },
    { type: 'besik', label: 'Bebek Besigi', cmd: 'besik', keys: ['besik'] },
    { type: 'kasa', label: 'Celik Kasa', cmd: 'kasa', keys: ['celik kasa', 'kasa'] },
    { type: 'bavul', label: 'Bavul / Valiz', cmd: 'bavul', keys: ['bavul', 'valiz'] },
    { type: 'merdiven', label: 'Ahsap Merdiven', cmd: 'merdiven', keys: ['merdiven'] },
    { type: 'jakuzi', label: 'Jakuzi', cmd: 'jakuzi', keys: ['jakuzi'] },
    { type: 'havluluk', label: 'Havluluk', cmd: 'havluluk', keys: ['havluluk', 'havlu'] },
    { type: 'tarti', label: 'Baskul / Tarti', cmd: 'tarti', keys: ['baskul', 'tarti'] },
    { type: 'mop', label: 'Temizlik Kovasi', cmd: 'mop', keys: ['vileda', 'mop'] },
    { type: 'sauna', label: 'Mini Sauna', cmd: 'sauna', keys: ['sauna'] },
    { type: 'bateri', label: 'Bateri Seti', cmd: 'bateri', keys: ['bateri', 'davul'] },
    { type: 'keman', label: 'Keman', cmd: 'keman', keys: ['keman'] },
    { type: 'saksafon', label: 'Saksafon', cmd: 'saksafon', keys: ['saksafon'] },
    { type: 'org', label: 'Elektronik Org', cmd: 'org', keys: ['elektronik org', 'synth', 'org'] },
    { type: 'tuval', label: 'Resim Tuvali', cmd: 'tuval', keys: ['tuval', 'sovale'] },
    { type: 'heykeltiras', label: 'Antik Bust Heykel', cmd: 'heykel', keys: ['heykel', 'bust'] },
    { type: 'daktilo', label: 'Retro Daktilo', cmd: 'daktilo', keys: ['daktilo'] },
    { type: 'gramofon', label: 'Gramofon', cmd: 'gramofon', keys: ['gramofon'] },
    { type: 'langirt', label: 'Langirt', cmd: 'langirt', keys: ['langirt'] },
    { type: 'halter', label: 'Halter / Dambil', cmd: 'halter', keys: ['halter', 'dambil', 'agirlik'] },
    { type: 'bisiklet', label: 'Oda Bisikleti', cmd: 'bisiklet', keys: ['kondisyon bisikleti', 'bisiklet'] },
    { type: 'kaykay', label: 'Kaykay', cmd: 'kaykay', keys: ['kaykay', 'skateboard'] },
    { type: 'pota', label: 'Basket Potasi', cmd: 'pota', keys: ['basketbol', 'pota'] },
    { type: 'dart', label: 'Dart Tahtasi', cmd: 'dart', keys: ['dart'] },
    { type: 'kopek', label: 'Yavru Kopek', cmd: 'kopek', keys: ['kopek kulubesi', 'kopek'] },
    { type: 'kaplumbaga', label: 'Teraryum', cmd: 'teraryum', keys: ['teraryum', 'kaplumbaga'] },
    { type: 'kaktus', label: 'Dev Kaktus', cmd: 'kaktus', keys: ['kaktus'] },
    { type: 'bonsai', label: 'Bonsai Agaci', cmd: 'bonsai', keys: ['bonsai'] },
    { type: 'mini_havuz', label: 'Sisme Havuz', cmd: 'havuz', keys: ['havuz'] },
    { type: 'bayrak', label: 'Duvar Bayragi', cmd: 'bayrak', keys: ['bayrak', 'flama'] },
    { type: 'geyik_basi', label: 'Duvar Susu', cmd: 'duvar susu', keys: ['boynuz', 'duvar susu'] },
    { type: 'kupa_vitrin', label: 'Sampiyonluk Kupasi', cmd: 'kupa', keys: ['kupa', 'odul'] },
    { type: 'iksir_rafi', label: 'Buyucu Masasi', cmd: 'iksir', keys: ['iksir', 'buyucu', 'kazan'] }
];

// 2. KATEGORİLER VE ODA SLOTLARI
const RUG_TYPES = ['hali', 'yoga_mati'];
const WALL_TYPES = [
    'kombi', 'ayna', 'cerceve', 'klima', 'saat',
    'dart', 'neon_tabela', 'led_raf', 'plak_duvar', 'poster_oyun', 'bayrak', 'geyik_basi'
];

const SLOT_PREFERENCES = {
    koltuk: [1, 3, 7, 0, 5, 8],
    tv: [0, 3, 4, 1, 2],
    sehpa: [5, 7, 1, 3, 8],
    yemek_masasi: [5, 3, 7, 1, 8],
    kuvet: [3, 2, 4, 0, 1],
    jakuzi: [3, 2, 4, 0, 1],
    dus_kabini: [2, 6, 4, 0, 3],
    klozet: [2, 6, 4, 0, 3],
    yatak: [2, 3, 0, 1, 4],
    ranza: [2, 3, 0, 4],
    lamba: [6, 8, 7, 4, 2, 9, 10],
    bitki: [6, 8, 7, 4, 2, 9, 10],
    gitar: [6, 8, 7, 4, 2, 9, 10]
};

const ROOM_SLOTS = {
    rug: [
        { x: 19, y: 20, z: 1 },
        { x: 24, y: 38, z: 1 }
    ],
    wallLeft: [
        { x: 4, y: 12, z: 18, wallSide: 'left' },
        { x: 4, y: 25, z: 18, wallSide: 'left' },
        { x: 4, y: 47, z: 11, wallSide: 'left' }
    ],
    wallRight: [
        { x: 10, y: 4, z: 18, wallSide: 'right' },
        { x: 25, y: 4, z: 18, wallSide: 'right' },
        { x: 48, y: 4, z: 11, wallSide: 'right' }
    ],
    floor: [
        { x: 5, y: 22, z: 0 },
        { x: 39, y: 22, z: 0 },
        { x: 5, y: 6, z: 0 },
        { x: 23, y: 5, z: 0 },
        { x: 5, y: 40, z: 0 },
        { x: 25, y: 25, z: 0 },
        { x: 43, y: 5, z: 0 },
        { x: 22, y: 42, z: 0 },
        { x: 41, y: 41, z: 0 },
        { x: 51, y: 18, z: 0 },
        { x: 51, y: 34, z: 0 },
        { x: 14, y: 51, z: 0 },
        { x: 34, y: 51, z: 0 }
    ]
};

function parseItemCommand(rawText) {
    const cleanOrig = rawText.split(' (')[0].trim();
    let norm = normalizeTr(cleanOrig);
    let chosenColor = null;

    const hexMatch = norm.match(/#[0-9a-f]{6}/);
    if (hexMatch) {
        chosenColor = hexMatch[0];
        norm = norm.replace(hexMatch[0], '').trim();
    }

    const colorKeys = Object.keys(COLOR_MAP).sort((a, b) => b.length - a.length);
    for (const ck of colorKeys) {
        const regex = new RegExp(`(^|\\s)${ck}($|\\s)`, 'i');
        if (regex.test(norm)) {
            chosenColor = COLOR_MAP[ck];
            norm = norm.replace(regex, ' ').trim();
            break;
        }
    }

    let itemType = 'mystery';
    for (const m of ITEM_MATCHERS) {
        for (const k of m.keys) {
            const regex = new RegExp(`(^|\\s)${k}($|\\s)`, 'i');
            if (regex.test(norm) || (k.length >= 4 && norm.includes(k))) {
                itemType = m.type;
                break;
            }
        }
        if (itemType !== 'mystery') break;
    }

    return { type: itemType, color: chosenColor, label: cleanOrig };
}

// 3. YÜKSEK DETAYLI PIXEL-ART EŞYA ÇİZİMLERİ
const BOOK_COLORS = ['#c94f59', '#56ab68', '#4d88bd', '#e0a243', '#9661b3', '#d9779b', '#58b4ba'];

function drawSafeGlow(iso, x, y, z, radius, color, alpha) {
    const prev = iso.currentHitId;
    iso.currentHitId = -1;
    iso.glow(x, y, z, radius, color, alpha);
    iso.currentHitId = prev;
}

const FurnitureCatalog = {
    getCategory(type) {
        if (RUG_TYPES.includes(type)) return 'rug';
        if (WALL_TYPES.includes(type)) return 'wall';
        return 'floor';
    },

    getPreferredSlots(type) {
        return SLOT_PREFERENCES[type] || [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    },

    draw(iso, item) {
        const { type, x, y, z = 0, color, wallSide } = item;
        const fn = this.renderers[type] || this.renderers.mystery;
        fn(iso, x, y, z, color, wallSide);
    },

    renderers: {
        /* ==================== MEVCUT 32 EŞYA ==================== */
        tv(iso, x, y, z, c) {
            const standTop = c ? window.shadeHex(c, 0.85) : '#a46c48';
            const standHi = window.shadeHex(standTop, 1.12);
            const standL = window.shadeHex(standTop, 0.8);
            const standR = window.shadeHex(standTop, 0.62);
            const tvTop = c || '#b8bcb8';
            const tvHi = window.shadeHex(tvTop, 1.1);
            const tvL = window.shadeHex(tvTop, 0.8);
            const tvR = window.shadeHex(tvTop, 0.64);

            iso.box(x + 1, y + 1, z, 2, 2, 2, null, standL, standR);
            iso.box(x + 6, y + 1, z, 2, 2, 2, null, standL, standR);
            iso.box(x + 1, y + 11, z, 2, 2, 2, null, standL, standR);
            iso.box(x + 6, y + 11, z, 2, 2, 2, null, standL, standR);

            iso.box(x, y, z + 2, 9, 14, 7,
                (lx, ly) => (lx === 0 || ly === 0 || lx === 8 || ly === 13) ? standHi : ((lx + ly * 2) % 6 === 0 ? standL : standTop),
                standL,
                (ly, lz) => {
                    if (ly === 0 || ly === 13 || lz === 0 || lz === 6) return standR;
                    if (ly >= 3 && ly <= 10 && lz >= 2 && lz <= 4) {
                        if (lz === 3 && ly >= 4 && ly <= 8) return ly === 8 ? '#49f27b' : '#3a4047';
                        if (lz === 2 && ly === 10) return '#d9534f';
                        if (lz === 2 && ly === 9) return '#4e82b4';
                        return '#261810';
                    }
                    if ((ly === 1 || ly === 12) && lz === 3) return '#d4a646';
                    return (lz === 3) ? standR : standL;
                }
            );

            iso.box(x, y + 4, z + 10, 2, 6, 7, tvL, tvR, tvR);
            iso.box(x + 1, y + 2, z + 9, 7, 10, 9,
                (lx, ly) => (lx === 0 || ly === 0) ? tvHi : tvTop,
                tvL,
                (ly, lz) => {
                    if (ly === 0 || ly === 9 || lz === 0 || lz === 8) return tvR;
                    if (ly === 8) {
                        if (lz === 6 || lz === 5) return '#595e63';
                        if (lz === 2 || lz === 3) return (lz % 2 === 0) ? '#2f3338' : '#7b8085';
                        if (lz === 1) return '#ff4d4d';
                        return tvL;
                    }
                    if (ly >= 1 && ly <= 6 && lz >= 1 && lz <= 7) {
                        if (ly === 1 || ly === 6 || lz === 1 || lz === 7) return '#233136';
                        if (ly === 2 && lz === 6) return '#b5e8f5';
                        if (ly === 3 && lz === 5) return '#90d1e0';
                        if (lz === 2) return '#4b8252';
                        if (ly === 5 && lz === 5) return '#f5cf53';
                        return (lz % 2 === 0) ? '#446b78' : '#4e7987';
                    }
                    return tvTop;
                }
            );

            const ant = iso.toScreen(x + 4, y + 7, z + 18);
            iso.line2D(ant.px, ant.py, ant.px - 6, ant.py - 7, '#8e9499');
            iso.line2D(ant.px, ant.py, ant.px + 6, ant.py - 7, '#8e9499');
            iso.setPixel(ant.px - 6, ant.py - 7, '#e8eef0');
            iso.setPixel(ant.px + 6, ant.py - 7, '#e8eef0');
        },

        yatak(iso, x, y, z, c) {
            const base = c || '#6899b3';
            const stripe2 = window.shadeHex(base, 1.24);
            const edgeDark = window.shadeHex(base, 0.72);
            const wood = '#965e3b';
            const woodL = '#75472b';
            const woodR = '#59341e';

            iso.box(x, y, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x + 12, y, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x, y + 19, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x + 12, y + 19, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x, y, z + 1, 14, 21, 3, wood, woodL, woodR);

            iso.box(x, y, z + 4, 14, 2, 8, wood, (lx, lz) => {
                if (lx === 0 || lx === 13 || lz === 7) return '#ab6d46';
                if (lx >= 3 && lx <= 10 && lz >= 2 && lz <= 5) return woodR;
                return woodL;
            }, woodR);
            iso.box(x, y, z + 12, 2, 2, 2, '#b8784f', woodL, woodR);
            iso.box(x + 12, y, z + 12, 2, 2, 2, '#b8784f', woodL, woodR);

            iso.box(x + 1, y + 2, z + 4, 12, 17, 4, (lx, ly) => {
                if (ly < 4) return '#f2f6f7';
                if (ly === 4) return '#cfdbe0';
                const s = Math.floor((ly - 5) / 3) % 3;
                const col = s === 0 ? base : (s === 1 ? stripe2 : '#e8eff2');
                return (lx === 0 || lx === 11) ? window.shadeHex(col, 0.9) : col;
            }, (lx, lz) => (lz === 3 ? '#dce6eb' : window.shadeHex(base, 0.84)),
               (ly, lz) => (ly < 4 ? '#cbd6db' : (lz === 0 ? edgeDark : window.shadeHex(base, 0.72))));

            iso.box(x + 2, y + 3, z + 8, 4, 4, 2, (lx, ly) => (lx === 1 && ly === 1) ? '#ffffff' : '#eef3f5', '#d2dce0', '#bcc7cc');
            iso.box(x + 8, y + 3, z + 8, 4, 4, 2, (lx, ly) => (lx === 1 && ly === 1) ? '#ffffff' : '#eef3f5', '#d2dce0', '#bcc7cc');

            iso.box(x, y + 19, z + 4, 14, 2, 5, wood, woodL, woodR);
            iso.box(x, y + 19, z + 9, 2, 2, 1, '#b8784f', woodL, woodR);
            iso.box(x + 12, y + 19, z + 9, 2, 2, 1, '#b8784f', woodL, woodR);
        },

        kombi(iso, x, y, z, c, wallSide = 'left') {
            const body = c || '#eef3f5';
            const bodyHi = window.shadeHex(body, 1.06);
            const bodyL = window.shadeHex(body, 0.85);
            const bodyR = window.shadeHex(body, 0.7);
            const drawFace = (u, v) => {
                if (u === 0 || u === 7 || v === 0 || v === 12) return bodyR;
                if (v === 11 && u >= 2 && u <= 5) return '#5c666b';
                if (v === 9 && u >= 2 && u <= 5) return body;
                if (v >= 3 && v <= 5 && u >= 2 && u <= 5) {
                    if (v === 4 && u === 3) return '#49f27b';
                    if (v === 4 && u === 4) return '#a7f7be';
                    if (v === 3 && u === 5) return '#ffaa3b';
                    return '#1e2c30';
                }
                if (v === 1 && u === 2) return '#cfd8dc';
                if (v === 1 && (u === 4 || u === 5)) return '#717a80';
                return bodyL;
            };
            if (wallSide === 'right') {
                iso.box(x + 3, y, z + 13, 2, 2, 7, '#cfd8dc', '#9ea6ab', '#828a8f');
                iso.box(x, y, z, 8, 4, 13, bodyHi, (lx, lz) => drawFace(lx, lz), bodyR);
                iso.box(x + 1, y + 1, z - 6, 1, 1, 6, null, (lx, lz) => lz === 4 ? '#d94848' : '#c98f55', '#9e6c38');
                iso.box(x + 3, y + 1, z - 6, 1, 1, 6, null, '#a8b1b5', '#7e868a');
                iso.box(x + 5, y + 1, z - 6, 1, 1, 6, null, (lx, lz) => lz === 4 ? '#3b82d6' : '#c98f55', '#9e6c38');
            } else {
                iso.box(x, y + 3, z + 13, 2, 2, 7, '#cfd8dc', '#9ea6ab', '#828a8f');
                iso.box(x, y, z, 4, 8, 13, bodyHi, bodyL, (ly, lz) => drawFace(ly, lz));
                iso.box(x + 1, y + 1, z - 6, 1, 1, 6, null, '#9e6c38', (ly, lz) => lz === 4 ? '#d94848' : '#c98f55');
                iso.box(x + 1, y + 3, z - 6, 1, 1, 6, null, '#7e868a', '#a8b1b5');
                iso.box(x + 1, y + 5, z - 6, 1, 1, 6, null, '#9e6c38', (ly, lz) => lz === 4 ? '#3b82d6' : '#c98f55');
            }
        },

        dus_kabini(iso, x, y, z, c) {
            const frame = c || '#b8c2c7';
            const frameDark = window.shadeHex(frame, 0.7);
            iso.box(x, y, z, 15, 15, 2, (lx, ly) => {
                if (lx === 0 || ly === 0 || lx === 14 || ly === 14) return '#d8e3e8';
                if (lx >= 6 && lx <= 8 && ly >= 6 && ly <= 8) return (lx === 7 && ly === 7) ? '#454e52' : '#9aa6ab';
                if (lx === 1 || ly === 1) return '#c9dae0';
                return '#eef5f7';
            }, '#cdd9de', '#b5c3c9');
            iso.box(x + 1, y + 1, z + 2, 1, 1, 25, frame, frameDark, frameDark);
            iso.box(x + 2, y + 1, z + 12, 2, 2, 2, '#d4dfe3', frameDark, frameDark);
            iso.box(x + 1, y + 1, z + 26, 5, 5, 2, frame, frameDark, frameDark);
            for (let i = 0; i < 10; i++) {
                const p = iso.toScreen(x + 3 + (i % 3), y + 3 + ((i * 2) % 3), z + 4 + ((i * 5) % 21));
                iso.setPixel(p.px, p.py, (i % 2 === 0) ? '#9be0f7' : '#d6f4ff');
            }
            iso.box(x, y + 14, z + 2, 15, 1, 27, null, (lx, lz) => {
                if (lx === 0 || lx === 14 || lz === 0 || lz === 26) return null;
                if (Math.abs((lx - 3) - (lz - 10)) <= 0 || Math.abs((lx - 7) - (lz - 12)) <= 0) return '#ffffff';
                return '#8fd0e8';
            }, null, 0.4);
            iso.box(x + 14, y, z + 2, 1, 15, 27, null, null, (ly, lz) => {
                if (ly === 0 || ly === 14 || lz === 0 || lz === 26) return null;
                if (Math.abs((ly - 4) - (lz - 9)) <= 0) return '#ffffff';
                return '#78bed9';
            }, 0.4);
            iso.box(x, y + 14, z + 2, 1, 1, 27, frame, frameDark, frameDark);
            iso.box(x + 14, y + 14, z + 2, 1, 1, 27, frame, frameDark, frameDark);
            iso.box(x + 14, y, z + 2, 1, 1, 27, frame, frameDark, frameDark);
            iso.box(x, y + 14, z + 28, 15, 1, 1, '#dce5e8', frameDark, frameDark);
            iso.box(x + 14, y, z + 28, 1, 15, 1, '#dce5e8', frameDark, frameDark);
            iso.box(x + 14, y + 6, z + 12, 1, 1, 5, '#ffffff', frameDark, '#dce5e8');
        },

        kuvet(iso, x, y, z, c) {
            const shell = c || '#eef3f5';
            const shellHi = window.shadeHex(shell, 1.06);
            const shellL = window.shadeHex(shell, 0.86);
            const shellR = window.shadeHex(shell, 0.74);
            [[2, 1], [20, 1], [2, 10], [20, 10]].forEach(([ax, ay]) => {
                iso.box(x + ax, y + ay, z, 2, 2, 2, '#ebbf63', '#c49645', '#966e26');
            });
            iso.box(x, y, z + 2, 24, 13, 10, (lx, ly) => {
                if (lx === 0 || lx === 23 || ly === 0 || ly === 12) return shellHi;
                if (lx >= 3 && lx <= 20 && ly >= 2 && ly <= 10) {
                    if (lx === 3 || ly === 2) return '#7eb6cc';
                    if ((lx + ly * 2) % 9 === 0 || (lx >= 6 && lx <= 9 && ly >= 4 && ly <= 6)) return '#eaf8fc';
                    return ((lx + ly) % 3 === 0) ? '#98d2e6' : '#89c4d9';
                }
                return shell;
            }, (lx, lz) => (lz === 9 ? shellHi : (lz === 8 ? shell : shellL)),
               (ly, lz) => (lz === 9 ? shellHi : shellR));
            iso.box(x + 21, y + 4, z + 12, 2, 1, 2, '#ebbf63', '#c49645', '#966e26');
            iso.box(x + 21, y + 8, z + 12, 2, 1, 2, '#ebbf63', '#c49645', '#966e26');
            iso.box(x + 20, y + 6, z + 12, 3, 2, 4, '#ebbf63', '#c49645', '#966e26');
            iso.box(x + 19, y + 6, z + 15, 2, 2, 1, '#f5d27a', '#c49645', '#966e26');
        },

        kitaplik(iso, x, y, z, c) {
            const wood = c || '#9c6644';
            const woodHi = window.shadeHex(wood, 1.12);
            const woodL = window.shadeHex(wood, 0.78);
            const woodR = window.shadeHex(wood, 0.62);
            iso.box(x, y, z, 8, 12, 32,
                (lx, ly) => (lx === 0 || ly === 0 || lx === 7 || ly === 11) ? woodHi : wood,
                woodL,
                (ly, lz) => {
                    if (ly === 0 || ly === 11 || lz === 0 || lz === 30 || lz === 31) return woodR;
                    if (lz === 8 || lz === 16 || lz === 24) return woodHi;
                    const row = Math.floor(lz / 8);
                    const locZ = lz % 8;
                    if (locZ >= 1 && locZ <= 6) {
                        if (row === 2 && ly >= 4 && ly <= 6) return locZ <= 2 ? '#96583e' : (ly === 5 && locZ === 4 ? '#6fa866' : '#4b7a47');
                        if (row === 0 && ly >= 8 && ly <= 9 && locZ <= 3) return locZ === 1 ? '#d4a646' : '#589dc4';
                        const bIdx = Math.floor((ly + row * 3) / 2);
                        const bHeight = 4 + ((bIdx + row) % 3);
                        if (locZ <= bHeight) {
                            const col = BOOK_COLORS[(bIdx + row) % BOOK_COLORS.length];
                            return locZ === bHeight ? window.shadeHex(col, 1.2) : col;
                        }
                    }
                    return '#301d13';
                }
            );
        },

        hali(iso, x, y, z, c) {
            const base = c || '#96c5d1';
            const border = window.shadeHex(base, 1.28);
            const dark = window.shadeHex(base, 0.8);
            const mid = window.shadeHex(base, 1.14);
            const w = 24, h = 24;
            iso.box(x, y, z, w, h, 1, (lx, ly) => {
                if (lx === 0 || lx === w - 1 || ly === 0 || ly === h - 1) return ((lx + ly) % 2 === 0) ? '#eef7f9' : null;
                if (lx === 1 || lx === w - 2 || ly === 1 || ly === h - 2) return dark;
                if (lx === 4 || lx === w - 5 || ly === 4 || ly === h - 5) return border;
                const d = Math.abs(lx - w / 2) + Math.abs(ly - h / 2);
                if (Math.abs(d - 7) < 1.1) return '#eef7f9';
                if (d < 2.8) return mid;
                return ((lx + ly) % 5 === 0) ? window.shadeHex(base, 0.95) : base;
            });
        },

        koltuk(iso, x, y, z, c) {
            const base = c || '#7aa9c2';
            const hi = window.shadeHex(base, 1.14);
            const side = window.shadeHex(base, 0.78);
            const dark = window.shadeHex(base, 0.62);
            [[1, 1], [7, 1], [1, 19], [7, 19]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 2, null, '#6b4229', '#54321e'));
            iso.box(x, y, z + 1, 10, 22, 5, (lx, ly) => (ly === 7 || ly === 14 ? dark : (lx === 1 ? hi : base)), side, (ly, lz) => (lz === 0 ? '#4d3221' : dark));
            iso.box(x + 7, y, z + 6, 3, 22, 7, (lx, ly) => (lx === 0 ? hi : window.shadeHex(base, 0.92)), side, (ly, lz) => ((ly === 7 || ly === 14) ? dark : side));
            iso.box(x, y, z + 5, 9, 3, 5, (lx, ly) => (ly === 1 ? hi : base), side, dark);
            iso.box(x, y + 19, z + 5, 9, 3, 5, (lx, ly) => (ly === 1 ? hi : base), side, dark);
            iso.box(x + 4, y + 4, z + 6, 3, 4, 3, '#f2ede4', '#d6d0c4', '#bfb8ab');
            iso.box(x + 4, y + 14, z + 6, 3, 4, 3, '#f2ede4', '#d6d0c4', '#bfb8ab');
        },

        tekli_koltuk(iso, x, y, z, c) {
            const base = c || '#87b5cc';
            const hi = window.shadeHex(base, 1.14);
            const side = window.shadeHex(base, 0.78);
            const dark = window.shadeHex(base, 0.62);
            [[1, 1], [7, 1], [1, 7], [7, 7]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 2, null, '#6b4229', '#54321e'));
            iso.box(x, y, z + 1, 10, 10, 5, (lx, ly) => (lx === 1 || ly === 1) ? hi : base, side, dark);
            iso.box(x + 7, y, z + 6, 3, 10, 7, hi, side, dark);
            iso.box(x, y, z + 5, 9, 2, 4, hi, side, dark);
            iso.box(x, y + 8, z + 5, 9, 2, 4, hi, side, dark);
            iso.box(x + 4, y + 3, z + 6, 2, 4, 3, '#f2ede4', '#d6d0c4', '#bfb8ab');
        },

        cerceve(iso, x, y, z, c, wallSide = 'left') {
            const frame = c || '#8f5b3a';
            const frameDark = window.shadeHex(frame, 0.72);
            const drawArt = (u, v) => {
                if (u === 0 || u === 9 || v === 0 || v === 11) return frameDark;
                if (u === 1 || u === 8 || v === 1 || v === 10) return '#e8e2d5';
                if (v === 2) return '#48754b';
                if (v === 3 || v === 4) return (u >= 3 && u <= 6) ? '#4f6b82' : '#5e9661';
                if (u === 6 && v === 8) return '#ffe066';
                return v > 6 ? '#5e97b8' : '#f29e6b';
            };
            if (wallSide === 'right') iso.box(x, y, z, 10, 1, 12, frame, (lx, lz) => drawArt(lx, lz), frameDark);
            else iso.box(x, y, z, 1, 10, 12, frame, frameDark, (ly, lz) => drawArt(ly, lz));
        },

        gitar(iso, x, y, z, c) {
            const body = c || '#c48349';
            const hi = window.shadeHex(body, 1.24);
            const dark = window.shadeHex(body, 0.72);
            iso.box(x + 1, y + 1, z, 4, 4, 1, '#393d45', '#26292e', '#1c1e22');
            iso.sprite(x + 3, y + 3, z + 1, [
                '.....sp.',
                '....b...',
                '...n....',
                '..n.....',
                '.ggg....',
                'gGogd...',
                'gGggd...',
                '.dgd....'
            ], { s: '#d8e0e3', p: '#4a2e1d', b: '#875736', n: '#c7a477', g: body, G: hi, d: dark, o: '#24140b' }, -3, -14);
        },

        klozet(iso, x, y, z, c) {
            const lid = c || '#9c6844';
            iso.box(x + 2, y + 2, z, 8, 6, 4, '#e3e9eb', '#cfd8db', '#bcc7cc');
            iso.box(x + 1, y + 1, z + 4, 9, 8, 4, '#f5f8fa', '#dce3e6', '#c6d0d4');
            iso.box(x + 3, y + 2, z + 8, 6, 6, 1, lid, window.shadeHex(lid, 0.8), window.shadeHex(lid, 0.65));
            iso.box(x + 3, y + 3, z + 8, 1, 4, 1, '#c4c9cc');
            iso.box(x, y + 1, z + 4, 4, 8, 11, '#f5f8fa', '#dce3e6', '#c6d0d4');
            iso.box(x, y + 1, z + 15, 4, 8, 1, '#ffffff', '#e3eaed', '#d0d9de');
            iso.box(x + 1, y + 8, z + 13, 2, 1, 1, '#f5d27a', '#c49645', '#9e752e');
            iso.box(x, y - 3, z + 12, 2, 3, 3, '#ffffff', '#e0e7eb', '#c6d0d4');
        },

        ayna(iso, x, y, z, c, wallSide = 'left') {
            const frame = c || '#8f5b3a';
            const frameHi = window.shadeHex(frame, 1.15);
            const drawGlass = (u, v) => {
                if (u === 0 || u === 9 || v === 0 || v === 13) return frame;
                if (u === 1 || u === 8 || v === 1 || v === 12) return frameHi;
                if (Math.abs((u - 2) - (v - 4)) <= 1 || Math.abs((u - 5) - (v - 5)) <= 0) return '#f2fcff';
                return v > 7 ? '#b8deeb' : '#9ac6d6';
            };
            if (wallSide === 'right') {
                iso.box(x, y, z, 10, 1, 14, frame, (lx, lz) => drawGlass(lx, lz), frame);
                iso.box(x + 1, y + 1, z, 8, 2, 1, frameHi, frame, frame);
                iso.box(x + 3, y + 1, z + 1, 2, 1, 2, '#d9779b');
            } else {
                iso.box(x, y, z, 1, 10, 14, frame, frame, (ly, lz) => drawGlass(ly, lz));
                iso.box(x + 1, y + 1, z, 2, 8, 1, frameHi, frame, frame);
                iso.box(x + 1, y + 3, z + 1, 1, 2, 2, '#d9779b');
            }
        },

        pc(iso, x, y, z, c) {
            const desk = c ? window.shadeHex(c, 0.85) : '#9c6644';
            const deskL = window.shadeHex(desk, 0.78);
            const deskR = window.shadeHex(desk, 0.64);
            iso.box(x, y, z, 2, 9, 9, null, deskL, deskR);
            iso.box(x + 10, y, z, 6, 9, 9, null, (lx, lz) => (lz === 4 || lz === 8 ? deskR : (lx === 3 && (lz === 2 || lz === 6) ? '#d4a646' : deskL)), deskR);
            iso.box(x, y, z + 9, 16, 10, 2, desk, deskL, deskR);
            iso.box(x + 5, y + 2, z + 11, 5, 2, 2, '#8a8880');
            iso.box(x + 4, y + 1, z + 12, 8, 4, 7, '#c7c5bc', (lx, lz) => {
                if (lx >= 1 && lx <= 6 && lz >= 1 && lz <= 5) return (lx === 2 && lz === 4) ? '#ffffff' : (lz === 5 ? '#3c6e85' : '#65a2bd');
                return '#8e8c84';
            }, '#7a7870');
            iso.box(x + 4, y + 6, z + 11, 6, 2, 1, (lx) => (lx % 2 === 0 ? '#ebe8df' : '#9c9990'));
            iso.box(x + 12, y + 6, z + 11, 3, 3, 1, '#32363d');
            iso.box(x + 13, y + 7, z + 11, 1, 1, 1, '#e8eef0');
            iso.box(x + 1, y + 6, z + 11, 2, 2, 2, '#f2f6f7', '#d2dce0', '#5c3c29');
            const chairC = c || '#5e96ba';
            iso.box(x + 6, y + 13, z, 3, 3, 2, '#393d45', '#25282e', '#1c1e22');
            iso.box(x + 5, y + 11, z + 2, 6, 6, 3, chairC, window.shadeHex(chairC, 0.8), window.shadeHex(chairC, 0.65));
            iso.box(x + 5, y + 15, z + 5, 6, 2, 5, window.shadeHex(chairC, 0.9), window.shadeHex(chairC, 0.78), window.shadeHex(chairC, 0.65));
        },

        buzdolabi(iso, x, y, z, c) {
            const body = c || '#e8eef0';
            const hi = window.shadeHex(body, 1.06);
            const L = window.shadeHex(body, 0.86);
            const R = window.shadeHex(body, 0.72);
            iso.box(x, y, z, 10, 11, 29, hi, L, (ly, lz) => {
                if (ly === 0 || ly === 10 || lz === 0 || lz === 28) return R;
                if (lz === 19) return '#525b5e';
                if (ly === 2 && ((lz >= 13 && lz <= 17) || (lz >= 21 && lz <= 25))) return '#94a0a6';
                if (ly >= 5 && ly <= 7 && lz >= 12 && lz <= 16) return (lz === 15 && ly === 6) ? '#63d7ff' : '#3b4347';
                if (ly === 6 && lz === 25) return '#d94f4f';
                if (ly === 8 && lz === 23) return '#4fa8d9';
                if (ly >= 5 && ly <= 7 && lz >= 21 && lz <= 22) return '#f7e479';
                return L;
            });
        },

        camasir(iso, x, y, z, c) {
            const body = c || '#edf2f5';
            const L = window.shadeHex(body, 0.86);
            const R = window.shadeHex(body, 0.72);
            iso.box(x, y, z, 10, 10, 14, body, L, (ly, lz) => {
                if (ly === 0 || ly === 9 || lz === 0 || lz === 13) return R;
                if (lz === 10) return '#788287';
                if (lz === 12 && ly >= 1 && ly <= 3) return '#c5cfd4';
                if (lz === 12 && ly === 5) return '#454c52';
                if (lz === 12 && ly >= 7 && ly <= 8) return '#4af27a';
                const d = (ly - 5) * (ly - 5) + (lz - 5) * (lz - 5);
                if (d <= 12 && d >= 7) return '#9aa6ad';
                if (d < 7) return (lz === 6 && ly === 4) ? '#ffffff' : (lz < 5 ? (((ly + lz) % 2 === 0) ? '#5ea6c7' : '#d8f1fa') : '#2f3c42');
                return L;
            });
        },

        akvaryum(iso, x, y, z, c) {
            const stand = c || '#7d4f33';
            const standL = window.shadeHex(stand, 0.8);
            const standR = window.shadeHex(stand, 0.65);
            iso.box(x, y, z, 8, 13, 10, stand, standL, (ly, lz) => {
                if (ly === 0 || ly === 12 || lz === 0 || lz === 9) return standR;
                if (ly === 6) return standR;
                if (lz === 5 && (ly === 4 || ly === 8)) return '#d4a646';
                return standL;
            });
            iso.box(x + 1, y + 1, z + 10, 6, 11, 1, '#decb95');
            iso.box(x + 2, y + 8, z + 11, 2, 2, 2, '#7c848a');
            iso.box(x + 2, y + 2, z + 11, 1, 1, 6, '#4c9e53');
            iso.box(x + 4, y + 9, z + 11, 1, 1, 5, '#5db865');
            iso.box(x + 3, y + 6, z + 15, 1, 2, 1, '#ff7b29');
            iso.box(x + 3, y + 3, z + 17, 1, 2, 1, '#ffe042');
            iso.box(x + 4, y + 8, z + 13, 1, 2, 1, '#4fb3ff');
            iso.setPixel(iso.toScreen(x + 2, y + 2, z + 18).px, iso.toScreen(x + 2, y + 2, z + 18).py, '#ffffff');
            iso.box(x + 1, y + 1, z + 10, 6, 11, 9, '#9de0f5', '#68bdd9', '#57a8c4', 0.42);
            iso.box(x + 1, y + 1, z + 19, 6, 11, 1, '#2b3036', '#1e2226', (ly) => (ly >= 2 && ly <= 9 ? '#8ff0ff' : '#1b1e21'));
        },

        piyano(iso, x, y, z, c) {
            const wood = c || '#4a2e20';
            const hi = window.shadeHex(wood, 1.2);
            const dark = window.shadeHex(wood, 0.7);
            iso.box(x, y, z, 7, 15, 17, hi, window.shadeHex(wood, 0.85), (ly, lz) => {
                if (lz === 1 && (ly === 6 || ly === 8)) return '#ffd700';
                if (lz === 12 && ly >= 4 && ly <= 10) return '#f2efe6';
                if (lz === 13 && (ly === 5 || ly === 9)) return '#333333';
                return dark;
            });
            iso.box(x + 6, y + 1, z + 8, 3, 13, 2, (lx, ly) => (lx === 0 && (ly % 2 === 1) && ly !== 6 ? '#1c1c1c' : '#ffffff'), '#e8e8e8', '#cfcfcf');
            iso.box(x + 3, y + 12, z + 17, 2, 2, 3, '#d4a646', '#9e752e', '#7a581f');
            iso.box(x + 11, y + 5, z, 4, 5, 5, '#3b2419', window.shadeHex(wood, 0.85), dark);
            iso.box(x + 11, y + 5, z + 5, 4, 5, 1, '#9c4141', '#782f2f', '#5e2222');
        },

        somine(iso, x, y, z, c) {
            const brick = c || '#9e4c3a';
            const L = window.shadeHex(brick, 0.82);
            const R = window.shadeHex(brick, 0.65);
            drawSafeGlow(iso, x + 9, y + 7, z + 3, 11, '#ff8c2b', 0.25);
            iso.box(x, y, z, 8, 15, 16, '#875538', L, (ly, lz) => {
                if (lz === 15) return '#6b4229';
                if (ly >= 3 && ly <= 11 && lz <= 9) {
                    if (lz <= 1 && ly >= 4 && ly <= 10) return '#4f2c1b';
                    if (lz >= 2 && lz <= 5 && ly >= 5 && ly <= 9) {
                        if (lz === 2 && ly >= 6 && ly <= 8) return '#fff59e';
                        if (lz <= 3 && ly >= 5 && ly <= 9) return '#ffa024';
                        return ((ly + lz) % 2 === 0) ? '#ff551a' : '#261b18';
                    }
                    return '#1c1716';
                }
                return ((ly + lz * 2) % 3 === 0) ? R : L;
            });
            iso.box(x + 1, y + 3, z + 16, 6, 9, 10, brick, L, R);
            iso.box(x + 5, y + 6, z + 16, 2, 3, 3, '#d4a646', '#f2efe6', '#9e752e');
            iso.box(x + 5, y + 2, z + 16, 1, 1, 2, '#f2efe6');
            iso.box(x + 5, y + 12, z + 16, 1, 1, 2, '#f2efe6');
        },

        klima(iso, x, y, z, c, wallSide = 'left') {
            const body = c || '#eef3f5';
            const L = window.shadeHex(body, 0.85);
            const R = window.shadeHex(body, 0.72);
            const drawUnit = (u, v) => {
                if (v === 4 || u === 0 || u === 12) return R;
                if (v === 1 && u >= 1 && u <= 11) return '#3a4347';
                if (v === 2 && u >= 2 && u <= 10) return '#cfd9de';
                if (v === 3 && u === 9) return '#5eff8f';
                if (v === 3 && u === 10) return '#30383b';
                return L;
            };
            if (wallSide === 'right') iso.box(x, y, z + 8, 13, 4, 5, body, (lx, lz) => drawUnit(lx, lz), R);
            else iso.box(x, y, z + 8, 4, 13, 5, body, L, (ly, lz) => drawUnit(ly, lz));
        },

        lamba(iso, x, y, z, c) {
            const shade = c || '#fff0b3';
            iso.box(x + 1, y + 1, z, 4, 4, 1, '#8c9296', '#5d6266', '#4c5054');
            iso.box(x + 2, y + 2, z + 1, 2, 2, 1, '#adb4b8', '#7c8285', '#676c70');
            iso.box(x + 2, y + 2, z + 2, 1, 1, 21, '#aeb5b8', '#7c8285', '#676c70');
            drawSafeGlow(iso, x + 2, y + 2, z + 25, 14, shade, 0.42);
            iso.box(x + 1, y + 1, z + 23, 5, 5, 5,
                (lx, ly) => (lx === 2 && ly === 2) ? '#ffffff' : shade,
                (lx, lz) => (lz === 0 || lz === 4) ? window.shadeHex(shade, 0.78) : window.shadeHex(shade, 0.9),
                (ly, lz) => (lz === 0 || lz === 4) ? window.shadeHex(shade, 0.72) : window.shadeHex(shade, 0.82)
            );
        },

        bitki(iso, x, y, z, c) {
            const pot = c || '#96583e';
            const potHi = window.shadeHex(pot, 1.18);
            const potDark = window.shadeHex(pot, 0.74);
            iso.box(x + 2, y + 2, z, 5, 5, 4, (lx, ly) => (lx >= 1 && lx <= 3 && ly >= 1 && ly <= 3) ? '#3d281c' : potHi, pot, potDark);
            iso.box(x + 1, y + 1, z + 4, 7, 7, 1, (lx, ly) => (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4) ? '#3d281c' : potHi, potHi, pot);
            iso.sprite(x + 4, y + 4, z + 5, [
                '..gG..Gg..',
                '.gGGggGGg.',
                'gGGgGGgGGg',
                '.ggdGGdgg.',
                '...d..d...'
            ], { d: '#365e33', g: '#4b7a47', G: '#72b066' }, -5, -5);
        },

        sehpa(iso, x, y, z, c) {
            const wood = c || '#9e6846';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.64);
            [[1, 1], [8, 1], [1, 8], [8, 8]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 5, null, L, R));
            iso.box(x + 1, y + 1, z + 2, 9, 9, 1, wood, L, R);
            iso.box(x, y, z + 5, 11, 11, 2, (lx, ly) => (lx === 0 || ly === 0) ? window.shadeHex(wood, 1.12) : wood, L, R);
            iso.box(x + 2, y + 2, z + 7, 4, 5, 2, '#3d708c', '#c95249', '#ebe4d5');
            iso.box(x + 6, y + 6, z + 7, 3, 3, 1, '#e3ebed', '#c6d0d4', '#b0bcc2');
            iso.box(x + 7, y + 7, z + 8, 2, 2, 2, (lx, ly) => (lx === 0 && ly === 0) ? '#4f301e' : '#ffffff', '#dce3e6', '#c4ccd1');
        },

        atari(iso, x, y, z, c) {
            const cab = c || '#495287';
            const hi = window.shadeHex(cab, 1.15);
            const L = window.shadeHex(cab, 0.78);
            const R = window.shadeHex(cab, 0.64);
            iso.box(x, y, z, 8, 9, 13, cab, L, (ly, lz) => (ly >= 2 && ly <= 6 && lz >= 2 && lz <= 8 ? (lz === 5 && (ly === 3 || ly === 5) ? '#ff4242' : '#21242b') : R));
            iso.box(x + 2, y + 1, z + 13, 7, 7, 1, (lx, ly) => (lx === 4 && ly === 2 ? '#ff3b3b' : (lx === 4 && (ly === 4 || ly === 5) ? '#ffd93b' : '#262930')), '#1a1c21', '#14161a');
            iso.box(x, y, z + 13, 5, 9, 11, hi, L, (ly, lz) => {
                if (lz >= 8 && lz <= 9 && ly >= 1 && ly <= 7) return (ly % 2 === 0) ? '#ffe047' : '#ff6b47';
                if (ly >= 1 && ly <= 7 && lz >= 2 && lz <= 6) return (lz === 4 && (ly === 3 || ly === 5)) ? '#ff59b4' : (lz === 2 && ly === 4 ? '#ffffff' : '#182436');
                return L;
            });
        },

        kedi(iso, x, y, z, c) {
            const cushion = c || '#d9779b';
            const dark = window.shadeHex(cushion, 0.72);
            iso.box(x + 1, y + 1, z, 8, 8, 2, (lx, ly) => (lx === 0 || ly === 0 || lx === 7 || ly === 7) ? dark : cushion, window.shadeHex(cushion, 0.82), dark);
            iso.sprite(x + 5, y + 5, z + 2, [
                '.o...o.',
                '.opopo.',
                '.oWoWo.',
                '..ono..',
                '.ooddd.',
                'oooooo.'
            ], { o: '#e69147', d: '#b86827', p: '#f2b8c6', W: '#1c1c1c', n: '#ff7096' }, -3, -6);
            iso.box(x + 9, y + 6, z, 3, 3, 1, (lx, ly) => (lx === 1 && ly === 1) ? '#734a2e' : '#58b4ba', '#428e94', '#337175');
        },

        radyo(iso, x, y, z, c) {
            const wood = '#8f5b3a';
            iso.box(x + 1, y + 1, z, 7, 7, 8, wood, '#70452b', (ly, lz) => (lz >= 1 && lz <= 5 && ly >= 1 && ly <= 5 ? (ly % 2 === 0 ? '#d9534f' : '#2a2d33') : '#5e3922'));
            iso.box(x + 2, y + 2, z + 8, 5, 5, 3, (lx, ly) => (lx >= 1 && lx <= 3 && ly >= 1 && ly <= 3 ? (lx === 2 && ly === 2 ? '#ff5555' : '#1b1d21') : (c || '#d16b82')), '#3d4147', '#6ec4c9');
        },

        firin(iso, x, y, z, c) {
            const body = c || '#e8eef0';
            iso.box(x, y, z, 9, 10, 13, (lx, ly) => ((lx === 2 || lx === 6) && (ly === 2 || ly === 7)) ? '#22262b' : body, window.shadeHex(body, 0.84), (ly, lz) => {
                if (lz === 11 && ly % 2 === 1) return '#3a4047';
                if (lz === 9 && ly >= 2 && ly <= 7) return '#9aa4ab';
                if (ly >= 2 && ly <= 7 && lz >= 2 && lz <= 7) return (lz <= 4 && ly >= 3 && ly <= 6) ? '#ffaa3b' : '#32383d';
                return window.shadeHex(body, 0.72);
            });
            iso.box(x + 5, y + 6, z + 13, 3, 3, 2, '#b0b8bd', '#7a8287', '#62696e');
            iso.box(x + 2, y + 2, z + 13, 3, 3, 1, '#c94f4f', '#9e3838', '#7d2a2a');
        },

        lavabo(iso, x, y, z, c) {
            const wood = c || '#9e6846';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.64);
            iso.box(x, y, z, 8, 14, 12, wood, L, (ly, lz) => {
                if (ly === 0 || ly === 13 || lz === 11) return R;
                if (lz >= 3 && lz <= 5 && ly >= 2 && ly <= 11) return (ly === 6 || ly === 7) ? '#321e14' : (lz === 4 ? '#d9e3e8' : '#f2f6f7');
                if (lz === 2) return wood;
                if (lz <= 1 || (lz >= 6 && lz <= 10)) return (ly === 1 || ly === 12) ? R : '#321e14';
                return L;
            });
            iso.box(x + 2, y + 3, z + 12, 5, 8, 2, (lx, ly) => (lx >= 1 && lx <= 3 && ly >= 1 && ly <= 6) ? '#cadbe3' : '#f5f8fa', '#dce3e6', '#c6d0d4');
            iso.box(x + 1, y + 6, z + 14, 2, 2, 3, '#f5d27a', '#c49645', '#9e752e');
            iso.box(x + 2, y + 1, z + 12, 2, 2, 3, '#6da3bd', '#517f96', '#40667a');
        },

        saat(iso, x, y, z, c, wallSide = 'left') {
            const rim = c || '#8f5b3a';
            const drawFace = (u, v) => {
                if (u === 0 || u === 6 || v === 0 || v === 6) return rim;
                if ((u === 3 && v >= 3 && v <= 5) || (v === 3 && u >= 3 && u <= 4)) return '#222222';
                if ((u === 3 && v === 1) || (u === 1 && v === 3) || (u === 5 && v === 3)) return '#8a8f94';
                return '#f5f7f7';
            };
            if (wallSide === 'right') {
                iso.box(x, y, z + 8, 7, 1, 7, rim, (lx, lz) => drawFace(lx, lz), rim);
                iso.box(x + 2, y, z + 4, 3, 1, 4, rim, (lx, lz) => (lx === 1 && lz === 1 ? '#ffd700' : '#4a2e1d'), rim);
            } else {
                iso.box(x, y, z + 8, 1, 7, 7, rim, rim, (ly, lz) => drawFace(ly, lz));
                iso.box(x, y + 2, z + 4, 1, 3, 4, rim, rim, (ly, lz) => (ly === 1 && lz === 1 ? '#ffd700' : '#4a2e1d'));
            }
        },

        sandik(iso, x, y, z, c) {
            const wood = c || '#945d39';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.65);
            iso.box(x + 1, y + 1, z, 8, 11, 5, wood, L, (ly, lz) => (ly === 1 || ly === 9 ? '#d6a947' : (lz === 4 && ly === 5 ? '#ffe052' : R)));
            iso.box(x + 1, y + 1, z + 5, 8, 11, 3, (lx, ly) => (ly === 1 || ly === 9 || lx === 0 || lx === 7) ? '#ebbf52' : window.shadeHex(wood, 1.08), L, (ly, lz) => (ly === 1 || ly === 9 ? '#c49635' : (ly === 5 && lz === 0 ? '#ffe052' : R)));
        },

        sepet(iso, x, y, z, c) {
            const cloth = c || '#7aa8bf';
            const clothHi = window.shadeHex(cloth, 1.2);
            iso.box(x + 1, y + 1, z, 7, 7, 5, (lx, ly) => (lx >= 1 && lx <= 5 && ly >= 1 && ly <= 5 ? ((lx + ly) % 2 === 0 ? clothHi : cloth) : '#a66b47'),
                (lx, lz) => ((lx + lz) % 2 === 0 ? '#8f5b3a' : '#73462a'), (ly, lz) => ((ly + lz) % 2 === 0 ? '#7d4d30' : '#5e3821'));
            iso.box(x + 2, y + 2, z + 5, 4, 4, 1, clothHi, cloth, cloth);
        },

        vantilator(iso, x, y, z, c) {
            const blade = c || '#6ac0de';
            iso.box(x + 1, y + 1, z, 5, 5, 1, '#e3e8eb', '#bfc7cc', '#a4adb3');
            iso.box(x + 3, y + 3, z + 1, 1, 1, 11, '#d2d8dc', '#9aa2a6', '#858d91');
            iso.box(x + 2, y + 2, z + 12, 4, 5, 5, '#cfd6db', '#aeb6bd', (ly, lz) => {
                if (ly === 0 || ly === 4 || lz === 0 || lz === 4) return '#959fa6';
                if (ly === 2 && lz === 2) return '#e3e8eb';
                return (ly + lz) % 2 === 0 ? blade : '#3e464d';
            });
        },

        /* ==================== YENİ 100 EŞYA ==================== */

        // --- A. OYUN, YAYIN & TEKNOLOJİ (15) ---
        oyuncu_koltugu(iso, x, y, z, c) {
            const accent = c || '#e0485c';
            const dark = '#262930';
            iso.box(x + 3, y + 3, z, 5, 5, 1, '#3b404a', '#23262e', '#1a1c21');
            iso.box(x + 5, y + 5, z + 1, 1, 1, 3, '#636973', '#494e57', '#383c42');
            iso.box(x + 2, y + 2, z + 4, 7, 7, 2, (lx, ly) => (ly === 0 || ly === 6 ? accent : dark), accent, dark);
            iso.box(x + 7, y + 2, z + 6, 2, 7, 11, dark, dark, (ly, lz) => (ly === 0 || ly === 6 || lz === 9 ? accent : (lz === 8 && ly >= 2 && ly <= 4 ? accent : '#30343d')));
            iso.box(x + 3, y + 1, z + 6, 4, 1, 3, '#444852', '#2f333b', '#22252b');
            iso.box(x + 3, y + 9, z + 6, 4, 1, 3, '#444852', '#2f333b', '#22252b');
        },

        yayin_mikrofonu(iso, x, y, z, c) {
            const mic = c || '#3d424a';
            iso.box(x + 2, y + 2, z, 4, 4, 1, '#26292e', '#1a1c21', '#14161a');
            iso.box(x + 3, y + 3, z + 1, 1, 1, 9, '#8c949e', '#697078', '#52585e');
            iso.box(x + 2, y + 2, z + 10, 3, 3, 4, mic, window.shadeHex(mic, 0.8), (ly, lz) => (lz === 2 ? '#49f27b' : '#26292e'));
            iso.box(x + 5, y + 2, z + 11, 1, 3, 3, '#1e2024'); // Pop filter
        },

        vr_seti(iso, x, y, z, c) {
            const body = c || '#eef3f5';
            iso.box(x + 1, y + 1, z, 7, 7, 7, '#7d4f33', '#613c24', '#4a2c1a');
            iso.box(x + 3, y + 3, z + 7, 3, 3, 4, '#2f333b', '#22252b', '#1a1c21');
            iso.box(x + 2, y + 2, z + 11, 5, 5, 3, body, window.shadeHex(body, 0.85), (ly, lz) => (lz === 1 ? '#29d4ff' : '#252930'));
        },

        konsol(iso, x, y, z, c) {
            const shell = c || '#edf2f5';
            iso.box(x, y, z, 8, 12, 6, '#9c6644', '#7d4f33', '#633c23');
            iso.box(x + 2, y + 3, z + 6, 4, 3, 6, shell, (lx, lz) => (lx === 3 ? '#29a8ff' : '#24282e'), shell);
            iso.box(x + 3, y + 8, z + 6, 3, 2, 1, '#2a2e36'); // Gamepad
        },

        laptop(iso, x, y, z, c) {
            const topC = c || '#9fa7ad';
            iso.box(x + 1, y + 1, z, 9, 9, 6, '#9c6644', '#7d4f33', '#633c23');
            iso.box(x + 3, y + 3, z + 6, 6, 6, 1, '#393e47', '#262930', '#1d2026');
            iso.box(x + 3, y + 2, z + 7, 6, 1, 5, topC, (lx, lz) => (lx >= 1 && lx <= 4 && lz >= 1 && lz <= 3 ? '#59c7ff' : '#2b2f36'), topC);
        },

        yazici(iso, x, y, z, c) {
            const body = c || '#e8eef0';
            iso.box(x + 1, y + 1, z, 8, 9, 6, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 6, 6, 7, 4, body, window.shadeHex(body, 0.85), (ly, lz) => (lz === 1 && ly >= 1 && ly <= 5 ? '#ffffff' : '#4a5259'));
            iso.box(x + 3, y + 3, z + 10, 4, 2, 2, '#ffffff', '#dce3e6', '#c4ccd1');
        },

        kamera(iso, x, y, z, c) {
            const cam = c || '#393d45';
            iso.box(x + 2, y + 2, z, 1, 1, 8, '#7a828a', '#596066', '#464b52');
            iso.box(x + 5, y + 2, z, 1, 1, 8, '#7a828a', '#596066', '#464b52');
            iso.box(x + 3, y + 5, z, 1, 1, 8, '#7a828a', '#596066', '#464b52');
            iso.box(x + 2, y + 2, z + 8, 4, 4, 2, '#596066');
            iso.box(x + 2, y + 2, z + 10, 4, 5, 3, cam, window.shadeHex(cam, 0.8), (ly, lz) => (ly === 2 && lz === 1 ? '#57d4ff' : '#22252b'));
        },

        hoparlor(iso, x, y, z, c) {
            const wood = c || '#2c3038';
            const L = window.shadeHex(wood, 0.82);
            const R = window.shadeHex(wood, 0.68);
            iso.box(x + 2, y + 2, z, 6, 6, 17, wood, L, (ly, lz) => {
                if (ly === 0 || ly === 5 || lz === 0 || lz === 16) return R;
                if ((ly >= 2 && ly <= 3) && ((lz >= 3 && lz <= 5) || (lz >= 8 && lz <= 10) || lz === 13)) return '#8a949e';
                return '#1a1c21';
            });
        },

        dj_seti(iso, x, y, z, c) {
            const body = c || '#393e47';
            iso.box(x, y, z, 9, 13, 8, '#262930', '#1c1e24', '#14161a');
            iso.box(x + 1, y + 1, z + 8, 7, 11, 2, (lx, ly) => {
                if ((ly >= 2 && ly <= 4 || ly >= 7 && ly <= 9) && lx >= 2 && lx <= 4) return '#cfd6db';
                if (ly === 5 && lx >= 2 && lx <= 5) return '#49f27b';
                return body;
            }, body, '#22252b');
        },

        server(iso, x, y, z, c) {
            const rack = c || '#23272e';
            iso.box(x + 1, y + 1, z, 8, 9, 22, rack, '#191c21', (ly, lz) => {
                if (ly === 0 || ly === 8 || lz === 0 || lz === 21) return '#3a404a';
                if (lz % 3 === 1 && ly >= 2 && ly <= 6) {
                    return ly === 6 ? '#49f27b' : (ly === 5 ? '#3da6ff' : '#303640');
                }
                return '#16181c';
            });
        },

        robot_supurge(iso, x, y, z, c) {
            const body = c || '#393d45';
            iso.box(x + 2, y + 2, z, 6, 6, 2, (lx, ly) => {
                if (lx === 3 && ly === 3) return '#49f27b';
                if (lx === 0 || ly === 0 || lx === 5 || ly === 5) return window.shadeHex(body, 0.8);
                return body;
            }, '#26292e', '#1c1e22');
        },

        telefon_kulubesi(iso, x, y, z, c) {
            const red = c || '#c94545';
            const dark = window.shadeHex(red, 0.7);
            iso.box(x + 1, y + 1, z, 7, 7, 22, red, window.shadeHex(red, 0.84), (ly, lz) => {
                if (ly >= 2 && ly <= 4 && lz >= 6 && lz <= 18) return '#8ecae6';
                return dark;
            });
            iso.box(x + 1, y + 1, z + 22, 7, 7, 2, dark, dark, dark);
        },

        projektor(iso, x, y, z, c) {
            const body = c || '#e8eef0';
            iso.box(x + 2, y + 2, z, 6, 6, 5, '#7d4f33', '#613c24', '#4d2f1b');
            iso.box(x + 2, y + 2, z + 5, 6, 6, 3, body, window.shadeHex(body, 0.85), (ly, lz) => (ly === 3 && lz === 1 ? '#5ce1ff' : '#949ea3'));
            drawSafeGlow(iso, x + 9, y + 5, z + 7, 7, '#a8efff', 0.3);
        },

        teleskop(iso, x, y, z, c) {
            const tube = c || '#eef3f5';
            iso.box(x + 2, y + 2, z, 1, 1, 9, '#7a5236', '#5e3d26', '#4a2f1d');
            iso.box(x + 5, y + 3, z, 1, 1, 9, '#7a5236', '#5e3d26', '#4a2f1d');
            iso.box(x + 3, y + 5, z, 1, 1, 9, '#7a5236', '#5e3d26', '#4a2f1d');
            const p = iso.toScreen(x + 3, y + 3, z + 10);
            iso.line2D(p.px - 4, p.py + 2, p.px + 5, p.py - 5, tube);
            iso.line2D(p.px - 4, p.py + 3, p.px + 5, p.py - 4, window.shadeHex(tube, 0.78));
            iso.setPixel(p.px + 5, p.py - 5, '#6ecfff');
        },

        mikroskop(iso, x, y, z, c) {
            const body = c || '#d4dce0';
            iso.box(x + 1, y + 1, z, 7, 7, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 5, 5, 5, 1, '#393d45');
            iso.box(x + 2, y + 3, z + 6, 2, 2, 5, body, '#9ea7ad', '#7e868c');
            iso.box(x + 3, y + 3, z + 8, 3, 2, 1, '#26292e');
            iso.box(x + 4, y + 3, z + 9, 1, 2, 3, '#6eb8d4');
        },

        /* --- B. MUTFAK & YİYECEK (18) --- */
        kahve_makinesi(iso, x, y, z, c) {
            const body = c || '#393d45';
            iso.box(x + 1, y + 1, z, 7, 7, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 5, 5, 5, 7, body, window.shadeHex(body, 0.8), (ly, lz) => {
                if (ly >= 1 && ly <= 3 && lz >= 1 && lz <= 3) return lz === 1 ? '#4f2c1a' : '#26292e';
                if (lz === 5 && ly === 2) return '#49f27b';
                return '#aeb6bd';
            });
        },

        tost_makinesi(iso, x, y, z, c) {
            const body = c || '#c94f4f';
            iso.box(x + 1, y + 1, z, 7, 7, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 5, 5, 5, 3, body, window.shadeHex(body, 0.8), (ly, lz) => (lz === 1 ? '#e3a857' : '#9aa2a6'));
        },

        mikrodalga(iso, x, y, z, c) {
            const body = c || '#eef3f5';
            iso.box(x + 1, y + 1, z, 8, 10, 6, '#9c6644', '#7d4f33', '#633c23');
            iso.box(x + 2, y + 2, z + 6, 6, 8, 5, body, window.shadeHex(body, 0.85), (ly, lz) => {
                if (ly >= 1 && ly <= 4 && lz >= 1 && lz <= 3) return '#ffaa3b';
                if (ly === 6 && lz === 3) return '#49f27b';
                return '#3a4047';
            });
        },

        su_sebili(iso, x, y, z, c) {
            const body = c || '#eef3f5';
            iso.box(x + 2, y + 2, z, 6, 6, 12, body, window.shadeHex(body, 0.85), (ly, lz) => {
                if (lz === 8 && (ly === 2 || ly === 3)) return ly === 2 ? '#4fb3ff' : '#ff4d4d';
                return window.shadeHex(body, 0.72);
            });
            iso.box(x + 2, y + 2, z + 12, 6, 6, 7, '#8ad4f5', '#68bdd9', '#57a8c4', 0.65);
        },

        bulasik_makinesi(iso, x, y, z, c) {
            const body = c || '#d8e0e3';
            iso.box(x, y, z, 10, 10, 14, body, window.shadeHex(body, 0.85), (ly, lz) => {
                if (lz === 12) return (ly === 7 ? '#49f27b' : '#3a4047');
                if (lz === 10 && ly >= 2 && ly <= 7) return '#8d969c';
                return window.shadeHex(body, 0.72);
            });
        },

        mutfak_tezgahi(iso, x, y, z, c) {
            const cab = c || '#9c6644';
            iso.box(x, y, z, 9, 15, 11, '#dce3e6', window.shadeHex(cab, 0.82), (ly, lz) => {
                if (ly === 7) return '#5c3b26';
                if (lz === 9) return '#5c3b26';
                if (lz === 6 && (ly === 5 || ly === 9)) return '#d4a646';
                return cab;
            });
            iso.box(x + 2, y + 3, z + 11, 5, 6, 1, '#9ab5c2');
            iso.box(x + 1, y + 5, z + 12, 2, 2, 2, '#b8c2c7');
        },

        yemek_masasi(iso, x, y, z, c) {
            const wood = c || '#a46c48';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.64);
            [[1, 1], [11, 1], [1, 13], [11, 13]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 8, null, L, R));
            iso.box(x, y, z + 8, 14, 16, 2, wood, L, R);
            // Tabaklar ve sürahi
            iso.box(x + 2, y + 3, z + 10, 3, 3, 1, '#ffffff');
            iso.box(x + 9, y + 10, z + 10, 3, 3, 1, '#ffffff');
            iso.box(x + 6, y + 7, z + 10, 2, 2, 3, '#72b8d4');
        },

        bar_taburesi(iso, x, y, z, c) {
            const seat = c || '#c94f4f';
            iso.box(x + 3, y + 3, z, 4, 4, 1, '#8c9499', '#676e73', '#52585c');
            iso.box(x + 4, y + 4, z + 1, 1, 1, 9, '#b0b8bd', '#7e868c', '#636a70');
            iso.box(x + 2, y + 2, z + 10, 6, 6, 2, seat, window.shadeHex(seat, 0.8), window.shadeHex(seat, 0.65));
        },

        pasta(iso, x, y, z, c) {
            const cream = c || '#f29cb8';
            iso.box(x + 1, y + 1, z, 8, 8, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 5, 6, 6, 3, '#fff5f7', cream, window.shadeHex(cream, 0.8));
            iso.box(x + 3, y + 3, z + 8, 4, 4, 2, '#fff5f7', cream, window.shadeHex(cream, 0.8));
            iso.box(x + 4, y + 4, z + 10, 1, 1, 2, '#ffd700');
            iso.setPixel(iso.toScreen(x + 4, y + 4, z + 13).px, iso.toScreen(x + 4, y + 4, z + 13).py, '#ff8800');
        },

        pizza(iso, x, y, z, c) {
            iso.box(x + 1, y + 1, z, 8, 8, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 5, 6, 6, 1, c || '#e8d7c1', '#d1bfa6', '#b8a58c');
            iso.box(x + 3, y + 3, z + 6, 4, 4, 1, (lx, ly) => ((lx + ly) % 2 === 0 ? '#d94848' : '#ffd24c'));
        },

        hamburger(iso, x, y, z, c) {
            iso.box(x + 2, y + 2, z, 6, 6, 2, '#d99e5b', '#b57e41', '#94632e'); // Alt ekmek
            iso.box(x + 2, y + 2, z + 2, 6, 6, 2, '#633724', '#4d2819', '#3b1e12'); // Köfte
            iso.box(x + 2, y + 2, z + 4, 6, 6, 1, '#ffcf3b'); // Peynir
            iso.box(x + 2, y + 2, z + 5, 6, 6, 1, c || '#5eb857'); // Marul
            iso.box(x + 2, y + 2, z + 6, 6, 6, 2, (lx, ly) => ((lx + ly) % 3 === 0 ? '#fff5d6' : '#e0a45e'), '#b88242', '#94632e');
        },

        doner(iso, x, y, z, c) {
            const metal = c || '#c5cfd4';
            iso.box(x + 1, y + 1, z, 8, 9, 8, metal, window.shadeHex(metal, 0.8), window.shadeHex(metal, 0.68));
            iso.box(x + 3, y + 3, z + 8, 4, 4, 8, '#8c4b27', (lx, lz) => (lz % 2 === 0 ? '#6e381b' : '#a65d35'), '#592c14');
            iso.box(x + 1, y + 1, z + 8, 1, 7, 8, '#ff7722'); // Izgara ateşi
        },

        caydanlik(iso, x, y, z, c) {
            const pot = c || '#c94f4f';
            iso.box(x + 1, y + 1, z, 7, 7, 6, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 6, 5, 5, 4, pot, window.shadeHex(pot, 0.82), window.shadeHex(pot, 0.68));
            iso.box(x + 3, y + 3, z + 10, 3, 3, 3, '#e8eef0', '#c4ccd1', '#a4adb3');
        },

        meyve_sepeti(iso, x, y, z, c) {
            iso.box(x + 1, y + 1, z, 7, 7, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 5, 5, 5, 2, c || '#b87d4b', '#946134', '#754b25');
            iso.box(x + 3, y + 3, z + 7, 2, 2, 2, '#d94848'); // Elma
            iso.box(x + 5, y + 3, z + 7, 2, 2, 2, '#ff9829'); // Portakal
            iso.box(x + 4, y + 5, z + 7, 2, 2, 2, '#ffd93b'); // Muz
        },

        dondurma(iso, x, y, z, c) {
            const body = c || '#eef3f5';
            iso.box(x, y, z, 9, 13, 10, (lx, ly) => (lx >= 2 && lx <= 6 && ly >= 2 && ly <= 10 ? '#9de0f5' : body),
                window.shadeHex(body, 0.84), window.shadeHex(body, 0.72));
            iso.box(x + 2, y + 3, z + 8, 2, 3, 2, '#ff8cb8');
            iso.box(x + 2, y + 7, z + 8, 2, 3, 2, '#7ce087');
        },

        misir_makinesi(iso, x, y, z, c) {
            const red = c || '#c94545';
            iso.box(x + 1, y + 1, z, 7, 7, 7, red, window.shadeHex(red, 0.8), window.shadeHex(red, 0.65));
            iso.box(x + 1, y + 1, z + 7, 7, 7, 8, red, (lx, lz) => (lx >= 1 && lx <= 5 && lz >= 1 && lz <= 6 ? (lz <= 3 ? '#fff3a8' : '#b8e8f5') : red),
                (ly, lz) => (ly >= 1 && ly <= 5 && lz >= 1 && lz <= 6 ? (lz <= 3 ? '#fff3a8' : '#9ad0e0') : window.shadeHex(red, 0.75)));
            iso.box(x + 1, y + 1, z + 15, 7, 7, 2, '#ffd700', '#deb235', '#b89025');
        },

        otomat(iso, x, y, z, c) {
            const body = c || '#c94545';
            const L = window.shadeHex(body, 0.82);
            const R = window.shadeHex(body, 0.68);
            iso.box(x, y, z, 9, 10, 24, body, L, (ly, lz) => {
                if (ly >= 1 && ly <= 6 && lz >= 9 && lz <= 21) return (lz % 3 === 0 ? '#5ce1ff' : (ly % 2 === 0 ? '#ffcf40' : '#a8e6ff'));
                if (ly >= 2 && ly <= 6 && lz >= 2 && lz <= 5) return '#262930';
                if (ly === 8 && lz === 14) return '#49f27b';
                return R;
            });
        },

        mangal(iso, x, y, z, c) {
            const metal = c || '#393d45';
            [[2, 2], [7, 2], [2, 7], [7, 7]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 1, 1, 6, null, '#596066', '#42474d'));
            iso.box(x + 1, y + 1, z + 6, 8, 8, 4, (lx, ly) => {
                if (lx >= 1 && lx <= 6 && ly >= 1 && ly <= 6) return ((lx + ly) % 2 === 0 ? '#ff6a1a' : '#ffcf40');
                return metal;
            }, window.shadeHex(metal, 0.8), window.shadeHex(metal, 0.65));
        },

        /* --- C. ODA & KLASİK MOBİLYA (16) --- */
        gardrop(iso, x, y, z, c) {
            const wood = c || '#9c6644';
            const L = window.shadeHex(wood, 0.8);
            const R = window.shadeHex(wood, 0.66);
            iso.box(x, y, z, 9, 14, 30, wood, L, (ly, lz) => {
                if (ly === 0 || ly === 13 || lz === 0 || lz === 29) return R;
                if (ly === 6 || ly === 7) return R;
                if (lz === 15 && (ly === 5 || ly === 8)) return '#d6a947';
                return L;
            });
        },

        komodin(iso, x, y, z, c) {
            const wood = c || '#9c6644';
            const L = window.shadeHex(wood, 0.8);
            const R = window.shadeHex(wood, 0.65);
            iso.box(x + 1, y + 1, z, 7, 8, 9, wood, L, (ly, lz) => (lz === 4 || lz === 8 ? R : (ly === 4 && (lz === 2 || lz === 6) ? '#d6a947' : L)));
            iso.box(x + 3, y + 3, z + 9, 3, 3, 4, '#fff0b3', '#e8c468', '#c9a44b');
        },

        makyaj_masasi(iso, x, y, z, c) {
            const wood = c || '#f2e8eb';
            const L = window.shadeHex(wood, 0.85);
            const R = window.shadeHex(wood, 0.72);
            iso.box(x + 1, y + 1, z, 2, 11, 9, null, L, R);
            iso.box(x + 1, y + 1, z + 8, 7, 11, 2, wood, L, R);
            iso.box(x + 1, y + 3, z + 10, 2, 7, 9, wood, L, (ly, lz) => (ly >= 1 && ly <= 5 && lz >= 1 && lz <= 7 ? '#a8d8ea' : R));
            iso.box(x + 4, y + 4, z, 4, 4, 5, '#d9779b', L, R);
        },

        sallanan_sandalye(iso, x, y, z, c) {
            const wood = c || '#9c6644';
            const L = window.shadeHex(wood, 0.8);
            const R = window.shadeHex(wood, 0.65);
            iso.box(x + 1, y + 2, z, 8, 1, 1, wood);
            iso.box(x + 1, y + 7, z, 8, 1, 1, wood);
            iso.box(x + 2, y + 2, z + 1, 6, 6, 5, '#87b5cc', L, R);
            iso.box(x + 7, y + 2, z + 6, 2, 6, 7, wood, L, R);
        },

        armut_koltuk(iso, x, y, z, c) {
            const col = c || '#d9779b';
            const hi = window.shadeHex(col, 1.15);
            const L = window.shadeHex(col, 0.82);
            const R = window.shadeHex(col, 0.68);
            iso.box(x + 1, y + 1, z, 9, 9, 5, col, L, R);
            iso.box(x + 2, y + 2, z + 5, 7, 7, 3, hi, col, L);
        },

        hamak(iso, x, y, z, c) {
            const cloth = c || '#58b4ba';
            iso.box(x + 1, y + 1, z, 2, 2, 16, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 1, y + 20, z, 2, 2, 16, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 1, y + 3, z + 6, 5, 17, 2, cloth, window.shadeHex(cloth, 0.82), window.shadeHex(cloth, 0.7));
            iso.box(x + 2, y + 4, z + 8, 3, 4, 2, '#ffffff');
        },

        paravan(iso, x, y, z, c) {
            const wood = c || '#b88356';
            const L = window.shadeHex(wood, 0.82);
            const R = window.shadeHex(wood, 0.68);
            iso.box(x + 1, y + 1, z, 2, 7, 24, wood, L, (ly, lz) => (lz % 4 === 0 ? R : '#f2ebd9'));
            iso.box(x + 3, y + 7, z, 6, 2, 24, wood, (lx, lz) => (lz % 4 === 0 ? R : '#e6dec8'), R);
        },

        askilik(iso, x, y, z, c) {
            const wood = c || '#8f5b3a';
            iso.box(x + 2, y + 2, z, 5, 5, 1, wood, '#70452b', '#59351e');
            iso.box(x + 4, y + 4, z + 1, 1, 1, 22, wood, '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 21, 5, 5, 1, '#d6a947');
            iso.box(x + 2, y + 4, z + 12, 2, 3, 8, '#4e82b4'); // Ceket
        },

        ayakkabilik(iso, x, y, z, c) {
            const wood = c || '#9c6644';
            iso.box(x, y, z, 7, 13, 10, wood, window.shadeHex(wood, 0.8), (ly, lz) => {
                if (lz === 3 || lz === 7) return '#5c3b26';
                if (lz === 1 && ly >= 2 && ly <= 4) return '#d94848';
                if (lz === 5 && ly >= 7 && ly <= 10) return '#4e82b4';
                return '#362116';
            });
        },

        boy_aynasi(iso, x, y, z, c) {
            const frame = c || '#9c6644';
            iso.box(x + 2, y + 2, z, 5, 7, 1, frame, window.shadeHex(frame, 0.8), window.shadeHex(frame, 0.68));
            iso.box(x + 3, y + 2, z + 1, 2, 7, 24, frame, frame, (ly, lz) => {
                if (ly === 0 || ly === 6 || lz === 0 || lz === 23) return frame;
                if (Math.abs((ly - 1) - (lz - 10)) <= 1) return '#f2fcff';
                return '#a8d8ea';
            });
        },

        vitrin(iso, x, y, z, c) {
            const wood = c || '#8f5b3a';
            iso.box(x, y, z, 8, 12, 28, wood, window.shadeHex(wood, 0.8), (ly, lz) => {
                if (ly === 0 || ly === 11 || lz === 0 || lz === 27 || lz === 9 || lz === 18) return '#5e3922';
                if ((lz === 12 && ly === 5) || (lz === 20 && ly === 7)) return '#ffd700';
                return '#9de0f5';
            });
        },

        ranza(iso, x, y, z, c) {
            const wood = c || '#8f5b3a';
            const blanket = '#5d95b8';
            [[0, 0], [12, 0], [0, 19], [12, 19]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 28, wood, '#70452b', '#59351e'));
            iso.box(x + 1, y + 1, z + 3, 12, 19, 3, blanket, '#4b7b99', '#3a617a');
            iso.box(x + 1, y + 1, z + 17, 12, 19, 3, '#c94f4f', '#9e3b3b', '#7d2b2b');
            iso.box(x + 2, y + 2, z + 6, 8, 3, 1, '#ffffff');
            iso.box(x + 2, y + 2, z + 20, 8, 3, 1, '#ffffff');
        },

        besik(iso, x, y, z, c) {
            const wood = c || '#eef3f5';
            const L = window.shadeHex(wood, 0.85);
            const R = window.shadeHex(wood, 0.72);
            iso.box(x + 1, y + 1, z, 10, 14, 3, wood, L, R);
            iso.box(x + 1, y + 1, z + 3, 10, 14, 7, '#a8d5e5', (lx, lz) => (lx % 2 === 0 ? wood : null), (ly, lz) => (ly % 2 === 0 ? L : null));
            iso.box(x + 3, y + 3, z + 3, 6, 4, 2, '#f5c7d9');
        },

        kasa(iso, x, y, z, c) {
            const steel = c || '#4b5259';
            const L = window.shadeHex(steel, 0.82);
            const R = window.shadeHex(steel, 0.68);
            iso.box(x + 1, y + 1, z, 8, 8, 10, steel, L, (ly, lz) => {
                if (ly === 0 || ly === 7 || lz === 0 || lz === 9) return R;
                if (ly === 4 && lz === 5) return '#ffd700';
                if (ly === 3 && lz === 5) return '#d4dce0';
                return L;
            });
        },

        bavul(iso, x, y, z, c) {
            const body = c || '#5d95b8';
            const L = window.shadeHex(body, 0.82);
            const R = window.shadeHex(body, 0.68);
            iso.box(x + 2, y + 2, z, 6, 8, 10, body, L, (ly, lz) => (ly === 2 || ly === 5 ? '#393d45' : R));
            iso.box(x + 4, y + 4, z + 10, 1, 3, 4, '#26292e');
        },

        merdiven(iso, x, y, z, c) {
            const wood = c || '#9c6644';
            iso.box(x + 2, y + 2, z, 2, 2, 24, wood, '#70452b', '#59351e');
            iso.box(x + 2, y + 8, z, 2, 2, 24, wood, '#70452b', '#59351e');
            for (let rz = 3; rz <= 21; rz += 4) {
                iso.box(x + 2, y + 3, z + rz, 1, 6, 1, '#b87c54');
            }
        },

        /* --- D. BANYO & TEMİZLİK (8) --- */
        kurutma_makinesi(iso, x, y, z, c) {
            const body = c || '#eef3f5';
            iso.box(x, y, z, 10, 10, 14, body, window.shadeHex(body, 0.85), (ly, lz) => {
                if (lz === 11 && ly >= 5 && ly <= 8) return '#ff9f43';
                const d = (ly - 5) * (ly - 5) + (lz - 5) * (lz - 5);
                if (d <= 11 && d >= 7) return '#393d45';
                if (d < 7) return '#4d545c';
                return window.shadeHex(body, 0.72);
            });
        },

        jakuzi(iso, x, y, z, c) {
            const shell = c || '#eef3f5';
            iso.box(x, y, z, 20, 18, 9, (lx, ly) => {
                if (lx >= 2 && lx <= 17 && ly >= 2 && ly <= 15) {
                    return ((lx + ly) % 4 === 0) ? '#ffffff' : '#7acae6';
                }
                return shell;
            }, window.shadeHex(shell, 0.84), window.shadeHex(shell, 0.72));
            iso.box(x + 17, y + 8, z + 9, 2, 2, 3, '#d4a646');
        },

        utuleme(iso, x, y, z, c) {
            const pad = c || '#87bdd6';
            iso.box(x + 2, y + 2, z, 1, 1, 9, '#b0b8bd');
            iso.box(x + 2, y + 11, z, 1, 1, 9, '#b0b8bd');
            iso.box(x + 1, y + 1, z + 9, 5, 13, 1, pad, window.shadeHex(pad, 0.8), window.shadeHex(pad, 0.7));
            iso.box(x + 2, y + 3, z + 10, 3, 4, 2, '#eef3f5', '#5d95b8', '#393d45'); // Ütü
        },

        havluluk(iso, x, y, z, c) {
            const towel = c || '#d9779b';
            iso.box(x + 2, y + 2, z, 4, 6, 1, '#b8c2c7');
            iso.box(x + 3, y + 2, z + 1, 1, 1, 16, '#b8c2c7');
            iso.box(x + 3, y + 7, z + 1, 1, 1, 16, '#b8c2c7');
            iso.box(x + 3, y + 2, z + 16, 1, 6, 1, '#d8e2e6');
            iso.box(x + 3, y + 3, z + 7, 2, 4, 9, towel, window.shadeHex(towel, 0.8), window.shadeHex(towel, 0.68));
        },

        tarti(iso, x, y, z, c) {
            const body = c || '#eef3f5';
            iso.box(x + 2, y + 2, z, 6, 6, 1, (lx, ly) => (lx === 1 && ly >= 2 && ly <= 3 ? '#26383d' : body), '#cfd8dc', '#b8c2c7');
        },

        cop_kovasi(iso, x, y, z, c) {
            const bin = c || '#8e959c';
            iso.box(x + 2, y + 2, z, 5, 5, 8, '#393d45', window.shadeHex(bin, 0.82), window.shadeHex(bin, 0.68));
            iso.box(x + 2, y + 2, z + 8, 5, 5, 1, bin);
        },

        mop(iso, x, y, z, c) {
            const bucket = c || '#5d95b8';
            iso.box(x + 2, y + 2, z, 6, 6, 6, (lx, ly) => (lx >= 1 && lx <= 4 && ly >= 1 && ly <= 4 ? '#7acae6' : bucket),
                window.shadeHex(bucket, 0.8), window.shadeHex(bucket, 0.68));
            iso.box(x + 4, y + 4, z + 4, 1, 1, 16, '#d94848');
        },

        sauna(iso, x, y, z, c) {
            const wood = c || '#bd8555';
            const L = window.shadeHex(wood, 0.82);
            const R = window.shadeHex(wood, 0.68);
            iso.box(x, y, z, 12, 12, 24, wood, L, (ly, lz) => {
                if (ly >= 2 && ly <= 9 && lz >= 4 && lz <= 20) return '#7acae6';
                return R;
            });
            iso.box(x + 2, y + 2, z + 1, 4, 4, 3, '#ff6622'); // Sıcak taşlar
        },

        /* --- E. MÜZİK, SANAT & HOBİ (12) --- */
        bateri(iso, x, y, z, c) {
            const drum = c || '#c94f4f';
            iso.box(x + 2, y + 3, z, 6, 6, 7, drum, window.shadeHex(drum, 0.8), (ly, lz) => (ly >= 1 && ly <= 4 && lz >= 1 && lz <= 5 ? '#f2efe6' : drum));
            iso.box(x + 1, y + 1, z + 4, 3, 3, 5, drum, '#f2efe6', '#d9d3c3');
            iso.box(x + 1, y + 8, z + 1, 1, 1, 12, '#b0b8bd');
            iso.box(x, y + 7, z + 13, 4, 4, 1, '#ffd700'); // Zil
        },

        keman(iso, x, y, z, c) {
            const body = c || '#b8622a';
            iso.box(x + 2, y + 2, z, 4, 4, 1, '#393d45');
            iso.sprite(x + 4, y + 4, z + 1, [
                '...b.',
                '..n..',
                '.kkk.',
                'kKdkk',
                '.kkk.'
            ], { b: '#4a2e1d', n: '#c7a477', k: body, K: window.shadeHex(body, 1.2), d: '#26140a' }, -2, -10);
        },

        saksafon(iso, x, y, z, c) {
            const brass = c || '#ebbf4d';
            iso.box(x + 2, y + 2, z, 4, 4, 1, '#393d45');
            iso.sprite(x + 4, y + 4, z + 1, [
                '..b..',
                '..g..',
                '..g.G',
                '.ggG.',
                '..gg.'
            ], { b: '#222222', g: brass, G: window.shadeHex(brass, 1.2) }, -2, -10);
        },

        org(iso, x, y, z, c) {
            const body = c || '#393d45';
            iso.box(x + 2, y + 1, z, 2, 12, 8, null, '#26292e', '#1a1c21');
            iso.box(x + 1, y, z + 8, 5, 14, 2, (lx, ly) => (lx === 2 ? (ly % 2 === 0 ? '#ffffff' : '#1a1a1a') : body), body, '#26292e');
        },

        tuval(iso, x, y, z, c) {
            const wood = '#8f5b3a';
            iso.box(x + 2, y + 2, z, 1, 1, 18, wood);
            iso.box(x + 2, y + 8, z, 1, 1, 18, wood);
            iso.box(x + 2, y + 2, z + 8, 2, 7, 10, '#f5f2eb', wood, (ly, lz) => (lz > 5 ? '#58b4ba' : (c || '#c94f4f')));
        },

        heykeltiras(iso, x, y, z, c) {
            const marble = c || '#eef3f5';
            iso.box(x + 2, y + 2, z, 5, 5, 10, marble, window.shadeHex(marble, 0.85), window.shadeHex(marble, 0.72));
            iso.box(x + 3, y + 3, z + 10, 3, 3, 5, marble, window.shadeHex(marble, 0.88), window.shadeHex(marble, 0.76));
        },

        daktilo(iso, x, y, z, c) {
            const body = c || '#4e82b4';
            iso.box(x + 1, y + 1, z, 7, 7, 6, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 6, 5, 5, 3, body, window.shadeHex(body, 0.8), window.shadeHex(body, 0.65));
            iso.box(x + 2, y + 3, z + 9, 2, 3, 3, '#ffffff'); // Kağıt
        },

        gramofon(iso, x, y, z, c) {
            const horn = c || '#ebbf4d';
            iso.box(x + 1, y + 1, z, 7, 7, 6, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 6, 5, 5, 2, '#9c6644', '#70452b', '#59351e');
            iso.box(x + 3, y + 3, z + 8, 3, 3, 1, '#1a1c21');
            iso.box(x + 2, y + 2, z + 9, 3, 3, 5, horn, window.shadeHex(horn, 0.82), window.shadeHex(horn, 0.7));
        },

        kutuphane_kure(iso, x, y, z, c) {
            const sea = c || '#4e82b4';
            iso.box(x + 2, y + 2, z, 5, 5, 7, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 3, y + 3, z + 7, 3, 3, 1, '#d4a646');
            iso.box(x + 2, y + 2, z + 8, 5, 5, 5, (lx, ly) => ((lx + ly) % 2 === 0 ? '#5ca368' : sea), sea, window.shadeHex(sea, 0.75));
        },

        satranc(iso, x, y, z, c) {
            const wood = c || '#8f5b3a';
            iso.box(x + 1, y + 1, z, 8, 8, 6, wood, window.shadeHex(wood, 0.8), window.shadeHex(wood, 0.65));
            iso.box(x + 2, y + 2, z + 6, 6, 6, 1, (lx, ly) => ((lx + ly) % 2 === 0 ? '#f5f2eb' : '#2b2521'));
        },

        bilardo(iso, x, y, z, c) {
            const felt = c || '#438c52';
            [[1, 1], [11, 1], [1, 15], [11, 15]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 6, null, '#6b4229', '#52311d'));
            iso.box(x, y, z + 6, 14, 18, 3, (lx, ly) => (lx <= 1 || lx >= 12 || ly <= 1 || ly >= 16 ? '#8f5b3a' : felt), '#70452b', '#59351e');
            iso.box(x + 5, y + 6, z + 9, 1, 1, 1, '#ffffff');
            iso.box(x + 7, y + 11, z + 9, 1, 1, 1, '#ff4d4d');
            iso.box(x + 8, y + 12, z + 9, 1, 1, 1, '#ffd93b');
        },

        langirt(iso, x, y, z, c) {
            const body = c || '#c94f4f';
            [[1, 1], [9, 1], [1, 13], [9, 13]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 6, null, '#393d45', '#26292e'));
            iso.box(x, y, z + 6, 12, 16, 4, (lx, ly) => (lx === 0 || lx === 11 || ly === 0 || ly === 15 ? body : '#489c56'),
                window.shadeHex(body, 0.8), window.shadeHex(body, 0.68));
            for (let ry = 3; ry <= 12; ry += 3) iso.box(x - 1, y + ry, z + 9, 14, 1, 1, '#cfd6db');
        },

        /* --- F. SPOR & FİTNESS (8) --- */
        kosu_bandi(iso, x, y, z, c) {
            const body = c || '#393d45';
            iso.box(x + 1, y + 1, z, 8, 16, 2, (lx, ly) => (lx >= 2 && lx <= 5 ? '#22252b' : body), '#26292e', '#1a1c21');
            iso.box(x + 1, y + 1, z + 2, 8, 2, 11, body, '#26292e', '#1a1c21');
            iso.box(x + 2, y + 1, z + 12, 6, 3, 2, '#596066', '#49f27b', '#26292e');
        },

        halter(iso, x, y, z, c) {
            const plate = c || '#393d45';
            iso.box(x + 1, y + 2, z, 2, 8, 5, '#4b5259', '#353a40', '#26292e');
            iso.box(x + 1, y + 1, z + 5, 1, 10, 1, '#cfd6db');
            iso.box(x + 1, y + 2, z + 4, 2, 2, 3, plate);
            iso.box(x + 1, y + 8, z + 4, 2, 2, 3, plate);
        },

        kum_torbasi(iso, x, y, z, c) {
            const bag = c || '#c94f4f';
            iso.box(x + 2, y + 2, z, 5, 5, 1, '#393d45');
            iso.box(x + 1, y + 1, z + 1, 1, 1, 22, '#4b5259');
            iso.box(x + 1, y + 1, z + 22, 4, 4, 1, '#4b5259');
            iso.box(x + 3, y + 3, z + 8, 4, 4, 12, bag, window.shadeHex(bag, 0.8), window.shadeHex(bag, 0.65));
        },

        bisiklet(iso, x, y, z, c) {
            const frame = c || '#5d95b8';
            iso.box(x + 2, y + 1, z, 4, 12, 1, '#393d45');
            iso.box(x + 3, y + 3, z + 1, 2, 8, 6, frame, window.shadeHex(frame, 0.8), window.shadeHex(frame, 0.68));
            iso.box(x + 3, y + 3, z + 7, 3, 2, 2, '#22252b'); // Sele
            iso.box(x + 3, y + 9, z + 7, 2, 2, 4, '#cfd6db'); // Gidon
        },

        kaykay(iso, x, y, z, c) {
            const deck = c || '#e05858';
            iso.box(x + 2, y + 2, z, 1, 1, 1, '#f2f2f2');
            iso.box(x + 4, y + 8, z, 1, 1, 1, '#f2f2f2');
            iso.box(x + 2, y + 2, z + 1, 3, 8, 1, (lx, ly) => (ly % 3 === 0 ? '#ffd700' : deck));
        },

        pota(iso, x, y, z, c) {
            const rim = c || '#ff6622';
            iso.box(x + 2, y + 2, z, 5, 5, 2, '#393d45');
            iso.box(x + 4, y + 4, z + 2, 1, 1, 20, '#697078');
            iso.box(x + 4, y + 1, z + 20, 1, 7, 6, '#ffffff', '#ffffff', (ly, lz) => (ly >= 2 && ly <= 4 && lz >= 1 && lz <= 4 ? rim : '#ffffff'));
            iso.box(x + 5, y + 3, z + 19, 3, 3, 1, rim);
        },

        yoga_mati(iso, x, y, z, c) {
            const mat = c || '#8f63ab';
            iso.box(x + 2, y + 2, z, 10, 18, 1, (lx, ly) => (lx === 0 || lx === 9 || ly === 0 || ly === 17 ? window.shadeHex(mat, 0.8) : mat));
        },

        dart(iso, x, y, z, c, wallSide = 'left') {
            const ring = c || '#c94545';
            const drawBoard = (u, v) => {
                const d = (u - 3) * (u - 3) + (v - 3) * (v - 3);
                if (d > 11) return null;
                if (d <= 1) return ring;
                return (u + v) % 2 === 0 ? '#f5f2eb' : '#1e2024';
            };
            if (wallSide === 'right') iso.box(x, y, z + 7, 7, 1, 7, null, (lx, lz) => drawBoard(lx, lz), null);
            else iso.box(x, y, z + 7, 1, 7, 7, null, null, (ly, lz) => drawBoard(ly, lz));
        },

        /* --- G. EVCİL HAYVAN, BİTKİ & DOĞA (10) --- */
        kopek(iso, x, y, z, c) {
            const house = c || '#b86f42';
            iso.box(x + 1, y + 1, z, 8, 8, 6, '#c94f4f', window.shadeHex(house, 0.82), (ly, lz) => (ly >= 2 && ly <= 5 && lz <= 4 ? '#221610' : house));
            iso.sprite(x + 8, y + 7, z + 1, [
                '.k..k.',
                '.kkkk.',
                '.kWkW.',
                '..kn..',
                '.kkkk.'
            ], { k: '#d99e5b', W: '#1a1a1a', n: '#2b1b12' }, -2, -5);
        },

        kus_kafesi(iso, x, y, z, c) {
            const cage = c || '#d6a947';
            iso.box(x + 2, y + 2, z, 5, 5, 6, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 2, y + 2, z + 6, 5, 5, 7, cage, (lx, lz) => (lx % 2 === 0 ? cage : null), (ly, lz) => (ly % 2 === 0 ? cage : null));
            iso.box(x + 4, y + 4, z + 8, 2, 2, 2, '#49d977'); // Papağan
        },

        kaplumbaga(iso, x, y, z, c) {
            iso.box(x + 1, y + 1, z, 7, 9, 6, '#7d4f33', '#613c24', '#4d2f1b');
            iso.box(x + 2, y + 2, z + 6, 5, 7, 1, '#c9b37e');
            iso.box(x + 3, y + 4, z + 7, 2, 2, 2, c || '#5ca368'); // Kaplumbağa
            iso.box(x + 2, y + 2, z + 6, 5, 7, 5, '#9de0f5', '#68bdd9', '#57a8c4', 0.4);
        },

        kaktus(iso, x, y, z, c) {
            const k = c || '#539c59';
            iso.box(x + 2, y + 2, z, 5, 5, 4, '#96583e', '#7d462e', '#633521');
            iso.box(x + 3, y + 3, z + 4, 3, 3, 12, k, window.shadeHex(k, 0.82), window.shadeHex(k, 0.68));
            iso.box(x + 3, y + 1, z + 9, 2, 2, 5, k, window.shadeHex(k, 0.82), window.shadeHex(k, 0.68));
            iso.box(x + 3, y + 6, z + 11, 2, 2, 4, k, window.shadeHex(k, 0.82), window.shadeHex(k, 0.68));
        },

        bonsai(iso, x, y, z, c) {
            const leaf = c || '#5ca368';
            iso.box(x + 2, y + 2, z, 6, 6, 2, '#3d454d', '#2b3036', '#1e2226');
            iso.box(x + 4, y + 4, z + 2, 2, 2, 5, '#734a2e');
            iso.box(x + 2, y + 2, z + 7, 6, 6, 4, window.shadeHex(leaf, 1.15), leaf, window.shadeHex(leaf, 0.78));
        },

        cicek_vazosu(iso, x, y, z, c) {
            iso.box(x + 2, y + 2, z, 5, 5, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 3, y + 3, z + 5, 3, 3, 4, '#a8d8ea', '#7ab6cc', '#5d95ab');
            iso.box(x + 4, y + 4, z + 9, 1, 1, 3, '#4b7a47');
            iso.box(x + 3, y + 3, z + 12, 3, 3, 2, c || '#d94865');
        },

        kedi_agaci(iso, x, y, z, c) {
            const plush = c || '#d4c8ae';
            iso.box(x + 1, y + 1, z, 8, 8, 2, plush, window.shadeHex(plush, 0.85), window.shadeHex(plush, 0.72));
            iso.box(x + 4, y + 4, z + 2, 2, 2, 14, '#b89463');
            iso.box(x + 2, y + 2, z + 16, 6, 6, 2, plush, window.shadeHex(plush, 0.85), window.shadeHex(plush, 0.72));
            iso.box(x + 2, y + 2, z + 9, 5, 5, 5, '#8f63ab', '#714c8a', '#593b6e');
        },

        yilbasi_agaci(iso, x, y, z, c) {
            const pine = c || '#3d7a47';
            iso.box(x + 4, y + 4, z, 2, 2, 3, '#734a2e');
            iso.box(x + 1, y + 1, z + 3, 8, 8, 5, pine, (lx, lz) => (lx === 2 && lz === 2 ? '#ff4242' : pine), window.shadeHex(pine, 0.78));
            iso.box(x + 2, y + 2, z + 8, 6, 6, 5, pine, (lx, lz) => (lx === 4 && lz === 2 ? '#42aaff' : pine), window.shadeHex(pine, 0.78));
            iso.box(x + 3, y + 3, z + 13, 4, 4, 4, pine, window.shadeHex(pine, 0.85), window.shadeHex(pine, 0.75));
            iso.box(x + 4, y + 4, z + 17, 2, 2, 2, '#ffd700');
        },

        mantar_lamba(iso, x, y, z, c) {
            const cap = c || '#e05858';
            drawSafeGlow(iso, x + 4, y + 4, z + 8, 10, cap, 0.35);
            iso.box(x + 3, y + 3, z, 3, 3, 5, '#f5efe6', '#dcd4c8', '#c4bcb0');
            iso.box(x + 2, y + 2, z + 5, 5, 5, 3, (lx, ly) => ((lx + ly) % 3 === 0 ? '#ffffff' : cap), cap, window.shadeHex(cap, 0.78));
        },

        mini_havuz(iso, x, y, z, c) {
            const rim = c || '#4ea8de';
            iso.box(x, y, z, 18, 16, 4, (lx, ly) => {
                if (lx >= 2 && lx <= 15 && ly >= 2 && ly <= 13) return ((lx + ly) % 3 === 0 ? '#a8e6ff' : '#68c3e8');
                return rim;
            }, window.shadeHex(rim, 0.82), window.shadeHex(rim, 0.68));
            iso.box(x + 6, y + 6, z + 4, 3, 3, 1, '#ffd93b'); // Ördek simit
        },

        /* --- H. DUVAR, IŞIK & EĞLENCE / FANTASTİK (13) --- */
        neon_tabela(iso, x, y, z, c, wallSide = 'left') {
            const neon = c || '#ff33cc';
            drawSafeGlow(iso, x + (wallSide === 'right' ? 5 : 2), y + (wallSide === 'left' ? 5 : 2), z + 10, 9, neon, 0.38);
            const drawSign = (u, v) => {
                if (u === 0 || u === 11 || v === 0 || v === 5) return neon;
                if (v === 2 && (u >= 2 && u <= 9 && u !== 5)) return '#ffffff';
                return '#1a1a24';
            };
            if (wallSide === 'right') iso.box(x, y, z + 8, 12, 1, 6, '#1a1a24', (lx, lz) => drawSign(lx, lz), '#1a1a24');
            else iso.box(x, y, z + 8, 1, 12, 6, '#1a1a24', '#1a1a24', (ly, lz) => drawSign(ly, lz));
        },

        led_raf(iso, x, y, z, c, wallSide = 'left') {
            const led = c || '#49f27b';
            if (wallSide === 'right') {
                iso.box(x, y, z + 6, 12, 3, 2, '#9c6644', (lx, lz) => (lz === 0 ? led : '#70452b'), '#59351e');
                iso.box(x + 2, y + 1, z + 8, 2, 2, 3, '#d94848');
                iso.box(x + 7, y + 1, z + 8, 2, 2, 4, '#589dc4');
            } else {
                iso.box(x, y, z + 6, 3, 12, 2, '#9c6644', '#70452b', (ly, lz) => (lz === 0 ? led : '#59351e'));
                iso.box(x + 1, y + 2, z + 8, 2, 2, 3, '#d94848');
                iso.box(x + 1, y + 7, z + 8, 2, 2, 4, '#589dc4');
            }
        },

        plak_duvar(iso, x, y, z, c, wallSide = 'left') {
            const gold = c || '#ffd700';
            const drawPlaq = (u, v) => {
                if (u === 0 || u === 7 || v === 0 || v === 9) return '#26292e';
                const d = (u - 3.5) * (u - 3.5) + (v - 5) * (v - 5);
                if (d <= 6) return (d < 1.2 ? '#c94f4f' : gold);
                return '#e8eef0';
            };
            if (wallSide === 'right') iso.box(x, y, z + 5, 8, 1, 10, '#26292e', (lx, lz) => drawPlaq(lx, lz), '#26292e');
            else iso.box(x, y, z + 5, 1, 8, 10, '#26292e', '#26292e', (ly, lz) => drawPlaq(ly, lz));
        },

        poster_oyun(iso, x, y, z, c, wallSide = 'left') {
            const bg = c || '#38467a';
            const drawPost = (u, v) => {
                if (u === 0 || u === 8 || v === 0 || v === 11) return '#ffffff';
                if (v >= 5 && v <= 8 && u >= 2 && u <= 6) return '#ffd700';
                return bg;
            };
            if (wallSide === 'right') iso.box(x, y, z + 4, 9, 1, 12, bg, (lx, lz) => drawPost(lx, lz), bg);
            else iso.box(x, y, z + 4, 1, 9, 12, bg, bg, (ly, lz) => drawPost(ly, lz));
        },

        bayrak(iso, x, y, z, c, wallSide = 'left') {
            const flag = c || '#d93838';
            const drawF = (u, v) => {
                if (v === 8) return '#d6a947';
                if (u === 4 && v === 4) return '#ffffff';
                return flag;
            };
            if (wallSide === 'right') iso.box(x, y, z + 5, 12, 1, 9, flag, (lx, lz) => drawF(lx, lz), flag);
            else iso.box(x, y, z + 5, 1, 12, 9, flag, flag, (ly, lz) => drawF(ly, lz));
        },

        geyik_basi(iso, x, y, z, c, wallSide = 'left') {
            const wood = c || '#8f5b3a';
            if (wallSide === 'right') {
                iso.box(x + 2, y, z + 7, 5, 1, 6, wood, '#70452b', '#59351e');
                iso.box(x + 3, y + 1, z + 9, 3, 3, 3, '#c4966c');
                iso.box(x + 2, y + 1, z + 12, 1, 1, 3, '#e8dec8');
                iso.box(x + 6, y + 1, z + 12, 1, 1, 3, '#e8dec8');
            } else {
                iso.box(x, y + 2, z + 7, 1, 5, 6, wood, '#70452b', '#59351e');
                iso.box(x + 1, y + 3, z + 9, 3, 3, 3, '#c4966c');
                iso.box(x + 1, y + 2, z + 12, 1, 1, 3, '#e8dec8');
                iso.box(x + 1, y + 6, z + 12, 1, 1, 3, '#e8dec8');
            }
        },

        gece_lambasi(iso, x, y, z, c) {
            const lava = c || '#ff47b6';
            drawSafeGlow(iso, x + 4, y + 4, z + 10, 10, lava, 0.35);
            iso.box(x + 2, y + 2, z, 5, 5, 5, '#8f5b3a', '#70452b', '#59351e');
            iso.box(x + 3, y + 3, z + 5, 3, 3, 2, '#9ea4a8');
            iso.box(x + 3, y + 3, z + 7, 3, 3, 6, '#3c2952', (lx, lz) => (lz % 2 === 0 ? lava : '#643a8a'), lava);
        },

        disko_topu(iso, x, y, z, c) {
            iso.box(x + 2, y + 2, z, 5, 5, 1, '#393d45');
            iso.box(x + 4, y + 4, z + 1, 1, 1, 14, '#8e959c');
            drawSafeGlow(iso, x + 4, y + 4, z + 17, 12, c || '#8fd0ff', 0.35);
            iso.box(x + 2, y + 2, z + 15, 5, 5, 5, (lx, ly) => ((lx + ly) % 2 === 0 ? '#ffffff' : '#8fd0ff'),
                (lx, lz) => ((lx + lz) % 2 === 0 ? '#e3f4ff' : '#73828c'), (ly, lz) => ((ly + lz) % 2 === 0 ? '#ffffff' : '#63717a'));
        },

        kupa_vitrin(iso, x, y, z, c) {
            const gold = c || '#ffd700';
            iso.box(x + 2, y + 2, z, 5, 5, 6, '#393d45', '#26292e', '#1a1c21');
            iso.box(x + 3, y + 3, z + 6, 3, 3, 2, '#8f5b3a');
            iso.box(x + 3, y + 3, z + 8, 3, 3, 4, gold, window.shadeHex(gold, 0.85), window.shadeHex(gold, 0.72));
        },

        iksir_rafi(iso, x, y, z, c) {
            const glowC = c || '#49f27b';
            drawSafeGlow(iso, x + 4, y + 4, z + 9, 9, glowC, 0.3);
            iso.box(x + 1, y + 1, z, 7, 7, 6, '#734a2e', '#593720', '#452917');
            iso.box(x + 2, y + 2, z + 6, 5, 5, 4, '#2f333b', '#22252b', '#1a1c21');
            iso.box(x + 3, y + 3, z + 9, 3, 3, 1, glowC);
        },

        kardan_adam(iso, x, y, z, c) {
            const scarf = c || '#d93838';
            iso.box(x + 2, y + 2, z, 6, 6, 5, '#ffffff', '#dce6eb', '#c4d2d9');
            iso.box(x + 3, y + 3, z + 5, 4, 4, 1, scarf);
            iso.box(x + 3, y + 3, z + 6, 4, 4, 4, '#ffffff', '#dce6eb', (ly, lz) => (lz === 2 && ly === 2 ? '#ff7b29' : '#c4d2d9'));
            iso.box(x + 3, y + 3, z + 10, 4, 4, 2, '#22252b');
        },

        uzay_roketi(iso, x, y, z, c) {
            const fin = c || '#d93838';
            iso.box(x + 2, y + 2, z, 5, 5, 2, '#ff8c24');
            iso.box(x + 3, y + 3, z + 2, 3, 3, 10, '#ffffff', '#dce3e6', (ly, lz) => (lz === 6 && ly === 1 ? '#58c4e8' : '#c4ccd1'));
            iso.box(x + 2, y + 3, z + 2, 1, 3, 3, fin);
            iso.box(x + 4, y + 4, z + 12, 1, 1, 3, fin);
        },

        kamp_cadiri(iso, x, y, z, c) {
            const tent = c || '#d98448';
            const L = window.shadeHex(tent, 0.82);
            const R = window.shadeHex(tent, 0.68);
            iso.box(x + 1, y + 1, z, 12, 12, 4, tent, L, (ly, lz) => (ly >= 4 && ly <= 7 ? '#261c17' : R));
            iso.box(x + 2, y + 2, z + 4, 10, 10, 4, tent, L, (ly, lz) => (ly >= 3 && ly <= 6 ? '#261c17' : R));
            iso.box(x + 4, y + 4, z + 8, 6, 6, 3, window.shadeHex(tent, 1.1), L, R);
        },

        mystery(iso, x, y, z, c) {
            const boxC = c || '#d6a947';
            const L = window.shadeHex(boxC, 0.8);
            const R = window.shadeHex(boxC, 0.66);
            iso.box(x + 1, y + 1, z, 8, 8, 8,
                (lx, ly) => (lx === 3 || lx === 4 || ly === 3 || ly === 4) ? '#fff5f7' : boxC,
                (lx, lz) => (lx === 3 || lx === 4) ? '#e8d8db' : L,
                (ly, lz) => (ly === 3 || ly === 4) ? '#d6c4c7' : R
            );
            iso.box(x + 3, y + 3, z + 8, 4, 4, 2, '#ffe052', '#deb235', '#b89025');
        }
    }
};

function renderRoomItems(iso, items) {
    if (!items || items.length === 0) return;

    const indexed = items.map((item, idx) => ({ item, idx }));
    const rugs = indexed.filter(e => FurnitureCatalog.getCategory(e.item.type) === 'rug');
    const walls = indexed.filter(e => FurnitureCatalog.getCategory(e.item.type) === 'wall');
    const floors = indexed.filter(e => FurnitureCatalog.getCategory(e.item.type) === 'floor');

    floors.sort((a, b) => (a.item.x + a.item.y) - (b.item.x + b.item.y));

    const drawEntry = (entry) => {
        iso.currentHitId = entry.idx;
        FurnitureCatalog.draw(iso, entry.item);
        iso.currentHitId = -1;
    };

    rugs.forEach(drawEntry);
    walls.forEach(drawEntry);
    floors.forEach(drawEntry);
}

window.TEST_COLORS = TEST_COLORS;
window.ITEM_MATCHERS = ITEM_MATCHERS;
window.ROOM_SLOTS = ROOM_SLOTS;
window.parseItemCommand = parseItemCommand;
window.FurnitureCatalog = FurnitureCatalog;
window.renderRoomItems = renderRoomItems;
