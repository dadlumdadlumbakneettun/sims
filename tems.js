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

// 1. EŞYA ANAHTAR KELİMELERİ
const ITEM_MATCHERS = [
    { type: 'dus_kabini', label: 'Dus Kabini', cmd: 'dus kabini', keys: ['dus kabini', 'duskabin', 'dusakabin', 'kabin', 'dus'] },
    { type: 'camasir', label: 'Camasir Makinesi', cmd: 'camasir makinesi', keys: ['camasir makinesi', 'camasir'] },
    { type: 'tekli_koltuk', label: 'Tekli Koltuk', cmd: 'tekli koltuk', keys: ['tekli koltuk', 'berjer'] },
    { type: 'kedi', label: 'Kedi', cmd: 'kedi', keys: ['kedi evi', 'kedi'] },
    { type: 'radyo', label: 'Radyo / Pikap', cmd: 'radyo', keys: ['muzik seti', 'boombox', 'pikap', 'radyo'] },
    { type: 'tv', label: 'Televizyon (TV)', cmd: 'tv', keys: ['televizyon', 'plazma', 'tv'] },
    { type: 'pc', label: 'Bilgisayar / PC', cmd: 'pc', keys: ['bilgisayar', 'oyun masasi', 'pc', 'laptop', 'masa'] },
    { type: 'yatak', label: 'Yatak', cmd: 'yatak', keys: ['yatak', 'ranza', 'baza'] },
    { type: 'kombi', label: 'Kombi', cmd: 'kombi', keys: ['kombi', 'kalorifer', 'petek'] },
    { type: 'kuvet', label: 'Kuvet', cmd: 'kuvet', keys: ['kuvet', 'jakuzi'] },
    { type: 'kitaplik', label: 'Kitaplik', cmd: 'kitaplik', keys: ['kitaplik', 'gardrop'] },
    { type: 'hali', label: 'Hali', cmd: 'hali', keys: ['hali', 'kilim', 'paspas'] },
    { type: 'koltuk', label: 'Koltuk (Kanepe)', cmd: 'koltuk', keys: ['koltuk', 'kanepe', 'divan', 'sedir'] },
    { type: 'cerceve', label: 'Cerceve / Tablo', cmd: 'cerceve', keys: ['cerceve', 'tablo', 'resim', 'poster'] },
    { type: 'gitar', label: 'Gitar', cmd: 'gitar', keys: ['gitar', 'saz', 'baglama'] },
    { type: 'klozet', label: 'Klozet', cmd: 'klozet', keys: ['klozet', 'tuvalet', 'wc'] },
    { type: 'ayna', label: 'Ayna', cmd: 'ayna', keys: ['ayna'] },
    { type: 'buzdolabi', label: 'Buzdolabi', cmd: 'buzdolabi', keys: ['buzdolabi', 'dolap'] },
    { type: 'akvaryum', label: 'Akvaryum', cmd: 'akvaryum', keys: ['akvaryum', 'balik'] },
    { type: 'piyano', label: 'Piyano', cmd: 'piyano', keys: ['piyano', 'org'] },
    { type: 'somine', label: 'Somine', cmd: 'somine', keys: ['somine', 'soba'] },
    { type: 'klima', label: 'Klima', cmd: 'klima', keys: ['klima'] },
    { type: 'lamba', label: 'Lambader', cmd: 'lamba', keys: ['lambader', 'abajur', 'lamba', 'avize'] },
    { type: 'bitki', label: 'Bitki / Saksi', cmd: 'bitki', keys: ['bitki', 'cicek', 'saksi', 'agac'] },
    { type: 'sehpa', label: 'Sehpa', cmd: 'sehpa', keys: ['sehpa', 'kahve'] },
    { type: 'atari', label: 'Atari / Arcade', cmd: 'atari', keys: ['atari', 'arcade', 'oyun'] },
    { type: 'firin', label: 'Firin / Ocak', cmd: 'firin', keys: ['firin', 'ocak'] },
    { type: 'lavabo', label: 'Lavabo', cmd: 'lavabo', keys: ['lavabo', 'musluk'] },
    { type: 'saat', label: 'Saat', cmd: 'saat', keys: ['saat'] },
    { type: 'sandik', label: 'Sandik', cmd: 'sandik', keys: ['sandik', 'kasa'] },
    { type: 'sepet', label: 'Sepet', cmd: 'sepet', keys: ['sepet'] },
    { type: 'vantilator', label: 'Vantilator', cmd: 'vantilator', keys: ['vantilator', 'pervane'] }
];

// 2. KATEGORİLER VE ODA SLOTLARI
const RUG_TYPES = ['hali'];
const WALL_TYPES = ['kombi', 'ayna', 'cerceve', 'klima', 'saat'];

const SLOT_PREFERENCES = {
    koltuk: [1, 3, 7, 0, 5, 8],
    tv: [0, 3, 4, 1, 2],
    sehpa: [5, 7, 1, 3, 8],
    kuvet: [3, 2, 4, 0, 1],
    dus_kabini: [2, 6, 4, 0, 3],
    klozet: [2, 6, 4, 0, 3],
    yatak: [2, 3, 0, 1, 4],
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
        // 1. TELEVİZYON (Ahşap damarlı konsol + konsol/kaset + detaylı retro CRT TV)
        tv(iso, x, y, z, c) {
            const standTop = c ? window.shadeHex(c, 0.85) : '#a46c48';
            const standHi = window.shadeHex(standTop, 1.12);
            const standL = window.shadeHex(standTop, 0.8);
            const standR = window.shadeHex(standTop, 0.62);
            const tvTop = c || '#b8bcb8';
            const tvHi = window.shadeHex(tvTop, 1.1);
            const tvL = window.shadeHex(tvTop, 0.8);
            const tvR = window.shadeHex(tvTop, 0.64);

            // Konsol ayakları
            iso.box(x + 1, y + 1, z, 2, 2, 2, null, standL, standR);
            iso.box(x + 6, y + 1, z, 2, 2, 2, null, standL, standR);
            iso.box(x + 1, y + 11, z, 2, 2, 2, null, standL, standR);
            iso.box(x + 6, y + 11, z, 2, 2, 2, null, standL, standR);

            // Konsol gövdesi
            iso.box(x, y, z + 2, 9, 14, 7,
                (lx, ly) => (lx === 0 || ly === 0 || lx === 8 || ly === 13) ? standHi : ((lx + ly * 2) % 6 === 0 ? standL : standTop),
                standL,
                (ly, lz) => {
                    if (ly === 0 || ly === 13 || lz === 0 || lz === 6) return standR;
                    // Orta açık raf + retro oynatıcı + yeşil LED + kasetler
                    if (ly >= 3 && ly <= 10 && lz >= 2 && lz <= 4) {
                        if (lz === 3 && ly >= 4 && ly <= 8) return ly === 8 ? '#49f27b' : '#3a4047';
                        if (lz === 2 && ly === 10) return '#d9534f';
                        if (lz === 2 && ly === 9) return '#4e82b4';
                        return '#261810';
                    }
                    // Yan kapak çizgisi & kulplar
                    if (ly === 1 && lz === 3) return '#d4a646';
                    if (ly === 12 && lz === 3) return '#d4a646';
                    return (lz === 3) ? standR : standL;
                }
            );

            // CRT TV arka tüp çıkıntısı
            iso.box(x, y + 4, z + 10, 2, 6, 7, tvL, tvR, tvR);

            // CRT TV ana kasa
            iso.box(x + 1, y + 2, z + 9, 7, 10, 9,
                (lx, ly) => (lx === 0 || ly === 0) ? tvHi : tvTop,
                tvL,
                (ly, lz) => {
                    if (ly === 0 || ly === 9 || lz === 0 || lz === 8) return tvR;
                    // Sağ kontrol & hoparlör paneli
                    if (ly === 8) {
                        if (lz === 6 || lz === 5) return '#595e63'; // Döner kanallar
                        if (lz === 2 || lz === 3) return (lz % 2 === 0) ? '#2f3338' : '#7b8085'; // Hoparlör
                        if (lz === 1) return '#ff4d4d'; // Güç ışığı
                        return tvL;
                    }
                    // Ekran çerçevesi + piksel sahnesi
                    if (ly >= 1 && ly <= 6 && lz >= 1 && lz <= 7) {
                        if (ly === 1 || ly === 6 || lz === 1 || lz === 7) return '#233136';
                        if (ly === 2 && lz === 6) return '#b5e8f5'; // Cam parlama
                        if (ly === 3 && lz === 5) return '#90d1e0';
                        if (lz === 2) return '#4b8252'; // Çimen
                        if (ly === 5 && lz === 5) return '#f5cf53'; // Güneş
                        return (lz % 2 === 0) ? '#446b78' : '#4e7987'; // Scanline
                    }
                    return tvTop;
                }
            );

            // Krom V anten ve uç topları
            const ant = iso.toScreen(x + 4, y + 7, z + 18);
            iso.line2D(ant.px, ant.py, ant.px - 6, ant.py - 7, '#8e9499');
            iso.line2D(ant.px, ant.py, ant.px + 6, ant.py - 7, '#8e9499');
            iso.setPixel(ant.px - 6, ant.py - 7, '#e8eef0');
            iso.setPixel(ant.px + 6, ant.py - 7, '#e8eef0');
        },

        // 2. YATAK (Klasik oymalı başlık, çift yastık, kıvrımlı katlı yorgan)
        yatak(iso, x, y, z, c) {
            const base = c || '#6899b3';
            const stripe2 = window.shadeHex(base, 1.24);
            const edgeDark = window.shadeHex(base, 0.72);
            const wood = '#965e3b';
            const woodL = '#75472b';
            const woodR = '#59341e';

            // Alt ayaklar
            iso.box(x, y, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x + 12, y, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x, y + 19, z, 2, 2, 2, null, woodL, woodR);
            iso.box(x + 12, y + 19, z, 2, 2, 2, null, woodL, woodR);

            // Ahşap kasa
            iso.box(x, y, z + 1, 14, 21, 3, wood, woodL, woodR);

            // Başlık & yan direkler
            iso.box(x, y, z + 4, 14, 2, 8, wood, (lx, lz) => {
                if (lx === 0 || lx === 13 || lz === 7) return '#ab6d46';
                if (lx >= 3 && lx <= 10 && lz >= 2 && lz <= 5) return woodR;
                return woodL;
            }, woodR);
            iso.box(x, y, z + 12, 2, 2, 2, '#b8784f', woodL, woodR);
            iso.box(x + 12, y, z + 12, 2, 2, 2, '#b8784f', woodL, woodR);

            // Yatak & Yorgan (kenardan sarkan kıvrımlı kumaş)
            iso.box(x + 1, y + 2, z + 4, 12, 17, 4, (lx, ly) => {
                if (ly < 4) return '#f2f6f7';
                if (ly === 4) return '#cfdbe0'; // Kat izi
                const s = Math.floor((ly - 5) / 3) % 3;
                const col = s === 0 ? base : (s === 1 ? stripe2 : '#e8eff2');
                return (lx === 0 || lx === 11) ? window.shadeHex(col, 0.9) : col;
            }, (lx, lz) => (lz === 3 ? '#dce6eb' : window.shadeHex(base, 0.84)),
               (ly, lz) => (ly < 4 ? '#cbd6db' : (lz === 0 ? edgeDark : window.shadeHex(base, 0.72))));

            // İki kabarık yastık
            iso.box(x + 2, y + 3, z + 8, 4, 4, 2, (lx, ly) => (lx === 1 && ly === 1) ? '#ffffff' : '#eef3f5', '#d2dce0', '#bcc7cc');
            iso.box(x + 8, y + 3, z + 8, 4, 4, 2, (lx, ly) => (lx === 1 && ly === 1) ? '#ffffff' : '#eef3f5', '#d2dce0', '#bcc7cc');

            // Ayak ucu tahtası & topuzları
            iso.box(x, y + 19, z + 4, 14, 2, 5, wood, woodL, woodR);
            iso.box(x, y + 19, z + 9, 2, 2, 1, '#b8784f', woodL, woodR);
            iso.box(x + 12, y + 19, z + 9, 2, 2, 1, '#b8784f', woodL, woodR);
        },

        // 3. KOMBİ (Üst menfez, ışıklı LCD, basınç saati, vanalı bakır borular)
        kombi(iso, x, y, z, c, wallSide = 'left') {
            const body = c || '#eef3f5';
            const bodyHi = window.shadeHex(body, 1.06);
            const bodyL = window.shadeHex(body, 0.85);
            const bodyR = window.shadeHex(body, 0.7);

            const drawFace = (u, v) => {
                if (u === 0 || u === 7 || v === 0 || v === 12) return bodyR;
                if (v === 11 && u >= 2 && u <= 5) return '#5c666b'; // Üst menfez
                if (v === 9 && u >= 2 && u <= 5) return body;
                // Dijital LCD Ekran & Yeşil/Turuncu LED
                if (v >= 3 && v <= 5 && u >= 2 && u <= 5) {
                    if (v === 4 && u === 3) return '#49f27b';
                    if (v === 4 && u === 4) return '#a7f7be';
                    if (v === 3 && u === 5) return '#ffaa3b';
                    return '#1e2c30';
                }
                // Basınç manometresi + iki ayar düğmesi
                if (v === 1 && u === 2) return '#cfd8dc';
                if (v === 1 && (u === 4 || u === 5)) return '#717a80';
                return bodyL;
            };

            if (wallSide === 'right') {
                iso.box(x + 3, y, z + 13, 2, 2, 7, '#cfd8dc', '#9ea6ab', '#828a8f');
                iso.box(x, y, z, 8, 4, 13, bodyHi, (lx, lz) => drawFace(lx, lz), bodyR);
                // Alt vanalı tesisat boruları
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

        // 4. DUŞ KABİNİ (Fayans taban, tepe duşu, akan su damlacıkları, krom ray & cam)
        dus_kabini(iso, x, y, z, c) {
            const frame = c || '#b8c2c7';
            const frameDark = window.shadeHex(frame, 0.7);

            // Tekne tabanı + metal gider süzgeci
            iso.box(x, y, z, 15, 15, 2, (lx, ly) => {
                if (lx === 0 || ly === 0 || lx === 14 || ly === 14) return '#d8e3e8';
                if (lx >= 6 && lx <= 8 && ly >= 6 && ly <= 8) return (lx === 7 && ly === 7) ? '#454e52' : '#9aa6ab';
                if (lx === 1 || ly === 1) return '#c9dae0';
                return '#eef5f7';
            }, '#cdd9de', '#b5c3c9');

            // Köşe duş kolonu, batarya ve tepe duş başlığı
            iso.box(x + 1, y + 1, z + 2, 1, 1, 25, frame, frameDark, frameDark);
            iso.box(x + 2, y + 1, z + 12, 2, 2, 2, '#d4dfe3', frameDark, frameDark); // Batarya
            iso.box(x + 1, y + 1, z + 26, 5, 5, 2, frame, frameDark, frameDark); // Tepe duş

            // Akan su damlacıkları & buhar
            for (let i = 0; i < 10; i++) {
                const wx = x + 3 + (i % 3);
                const wy = y + 3 + ((i * 2) % 3);
                const wz = z + 4 + ((i * 5) % 21);
                const p = iso.toScreen(wx, wy, wz);
                iso.setPixel(p.px, p.py, (i % 2 === 0) ? '#9be0f7' : '#d6f4ff');
            }

            // Yarı saydam temperli cam paneller + diyagonal parlama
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

            // Krom çerçeve dikmeleri, menteşeler ve kapı kolu
            iso.box(x, y + 14, z + 2, 1, 1, 27, frame, frameDark, frameDark);
            iso.box(x + 14, y + 14, z + 2, 1, 1, 27, frame, frameDark, frameDark);
            iso.box(x + 14, y, z + 2, 1, 1, 27, frame, frameDark, frameDark);
            iso.box(x, y + 14, z + 28, 15, 1, 1, '#dce5e8', frameDark, frameDark);
            iso.box(x + 14, y, z + 28, 1, 15, 1, '#dce5e8', frameDark, frameDark);
            iso.box(x + 14, y + 6, z + 12, 1, 1, 5, '#ffffff', frameDark, '#dce5e8');
        },

        // 5. KÜVET (Aslan ayaklı, köpüklü su dolu, pirinç batarya & el duşlu)
        kuvet(iso, x, y, z, c) {
            const shell = c || '#eef3f5';
            const shellHi = window.shadeHex(shell, 1.06);
            const shellL = window.shadeHex(shell, 0.86);
            const shellR = window.shadeHex(shell, 0.74);

            // Altın aslan ayaklar
            [[2, 1], [20, 1], [2, 10], [20, 10]].forEach(([ax, ay]) => {
                iso.box(x + ax, y + ay, z, 2, 2, 2, '#ebbf63', '#c49645', '#966e26');
            });

            // Küvet gövdesi + iç su + köpükler
            iso.box(x, y, z + 2, 24, 13, 10, (lx, ly) => {
                if (lx === 0 || lx === 23 || ly === 0 || ly === 12) return shellHi;
                if (lx >= 3 && lx <= 20 && ly >= 2 && ly <= 10) {
                    if (lx === 3 || ly === 2) return '#7eb6cc';
                    if ((lx + ly * 2) % 9 === 0 || (lx >= 6 && lx <= 9 && ly >= 4 && ly <= 6)) return '#eaf8fc'; // Köpük
                    return ((lx + ly) % 3 === 0) ? '#98d2e6' : '#89c4d9';
                }
                return shell;
            }, (lx, lz) => (lz === 9 ? shellHi : (lz === 8 ? shell : shellL)),
               (ly, lz) => (lz === 9 ? shellHi : shellR));

            // Pirinç batarya, musluk kolları ve el duşu
            iso.box(x + 21, y + 4, z + 12, 2, 1, 2, '#ebbf63', '#c49645', '#966e26');
            iso.box(x + 21, y + 8, z + 12, 2, 1, 2, '#ebbf63', '#c49645', '#966e26');
            iso.box(x + 20, y + 6, z + 12, 3, 2, 4, '#ebbf63', '#c49645', '#966e26');
            iso.box(x + 19, y + 6, z + 15, 2, 2, 1, '#f5d27a', '#c49645', '#966e26');
        },

        // 6. KİTAPLIK (Üst taç pervazı, farklı boyda kitaplar, minik saksı ve küre)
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
                        // 3. rafta minik saksı ve altın küre
                        if (row === 2 && ly >= 4 && ly <= 6) {
                            if (locZ <= 2) return '#96583e';
                            return (ly === 5 && locZ === 4) ? '#6fa866' : '#4b7a47';
                        }
                        if (row === 0 && ly >= 8 && ly <= 9 && locZ <= 3) {
                            return locZ === 1 ? '#d4a646' : '#589dc4';
                        }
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

        // 7. HALI (Çok katmanlı geometrik desen & kenar püskülleri)
        hali(iso, x, y, z, c) {
            const base = c || '#96c5d1';
            const border = window.shadeHex(base, 1.28);
            const dark = window.shadeHex(base, 0.8);
            const mid = window.shadeHex(base, 1.14);
            const w = 24, h = 24;
            iso.box(x, y, z, w, h, 1, (lx, ly) => {
                // Kenar püskülleri
                if (lx === 0 || lx === w - 1 || ly === 0 || ly === h - 1) {
                    return ((lx + ly) % 2 === 0) ? '#eef7f9' : null;
                }
                if (lx === 1 || lx === w - 2 || ly === 1 || ly === h - 2) return dark;
                if (lx === 4 || lx === w - 5 || ly === 4 || ly === h - 5) return border;
                const d = Math.abs(lx - w / 2) + Math.abs(ly - h / 2);
                if (Math.abs(d - 7) < 1.1) return '#eef7f9';
                if (d < 2.8) return mid;
                return ((lx + ly) % 5 === 0) ? window.shadeHex(base, 0.95) : base;
            });
        },

        // 8. KOLTUK (Ahşap ayaklar, ayrı minder dikişleri, dolgulu sırt ve kırlentler)
        koltuk(iso, x, y, z, c) {
            const base = c || '#7aa9c2';
            const hi = window.shadeHex(base, 1.14);
            const side = window.shadeHex(base, 0.78);
            const dark = window.shadeHex(base, 0.62);

            // Kısa ahşap ayaklar
            [[1, 1], [7, 1], [1, 19], [7, 19]].forEach(([ax, ay]) => {
                iso.box(x + ax, y + ay, z, 2, 2, 2, null, '#6b4229', '#54321e');
            });

            // Oturma minderleri
            iso.box(x, y, z + 1, 10, 22, 5, (lx, ly) => {
                if (ly === 7 || ly === 14) return dark;
                if (lx === 1) return hi;
                return base;
            }, side, (ly, lz) => (lz === 0 ? '#4d3221' : dark));

            // Kapitone sırtlık
            iso.box(x + 7, y, z + 6, 3, 22, 7,
                (lx, ly) => (lx === 0 ? hi : window.shadeHex(base, 0.92)),
                (lx, lz) => ((lz === 3 && lx === 1) ? dark : side),
                (ly, lz) => ((ly === 7 || ly === 14) ? dark : side)
            );

            // Kolçaklar + üst biye
            iso.box(x, y, z + 5, 9, 3, 5, (lx, ly) => (ly === 1 ? hi : base), side, dark);
            iso.box(x, y + 19, z + 5, 9, 3, 5, (lx, ly) => (ly === 1 ? hi : base), side, dark);

            // İki süslü kırlent
            iso.box(x + 4, y + 4, z + 6, 3, 4, 3, '#f2ede4', '#d6d0c4', '#bfb8ab');
            iso.box(x + 4, y + 14, z + 6, 3, 4, 3, '#f2ede4', '#d6d0c4', '#bfb8ab');
        },

        // 8b. TEKLİ KOLTUK (Ahşap ayaklı, dolgulu berjer)
        tekli_koltuk(iso, x, y, z, c) {
            const base = c || '#87b5cc';
            const hi = window.shadeHex(base, 1.14);
            const side = window.shadeHex(base, 0.78);
            const dark = window.shadeHex(base, 0.62);

            [[1, 1], [7, 1], [1, 7], [7, 7]].forEach(([ax, ay]) => {
                iso.box(x + ax, y + ay, z, 2, 2, 2, null, '#6b4229', '#54321e');
            });
            iso.box(x, y, z + 1, 10, 10, 5, (lx, ly) => (lx === 1 || ly === 1) ? hi : base, side, dark);
            iso.box(x + 7, y, z + 6, 3, 10, 7, hi, side, dark);
            iso.box(x, y, z + 5, 9, 2, 4, hi, side, dark);
            iso.box(x, y + 8, z + 5, 9, 2, 4, hi, side, dark);
            iso.box(x + 4, y + 3, z + 6, 2, 4, 3, '#f2ede4', '#d6d0c4', '#bfb8ab');
        },

        // 9. ÇERÇEVE / TABLO (Paspartulu gün batımı dağ manzarası)
        cerceve(iso, x, y, z, c, wallSide = 'left') {
            const frame = c || '#8f5b3a';
            const frameDark = window.shadeHex(frame, 0.72);
            const drawArt = (u, v) => {
                if (u === 0 || u === 9 || v === 0 || v === 11) return frameDark;
                if (u === 1 || u === 8 || v === 1 || v === 10) return '#e8e2d5'; // Paspartu
                if (v === 2) return '#48754b';
                if (v === 3 || v === 4) return (u >= 3 && u <= 6) ? '#4f6b82' : '#5e9661'; // Dağ/göl
                if (u === 6 && v === 8) return '#ffe066'; // Güneş
                return v > 6 ? '#5e97b8' : '#f29e6b'; // Gün batımı göğü
            };
            if (wallSide === 'right') {
                iso.box(x, y, z, 10, 1, 12, frame, (lx, lz) => drawArt(lx, lz), frameDark);
            } else {
                iso.box(x, y, z, 1, 10, 12, frame, frameDark, (ly, lz) => drawArt(ly, lz));
            }
        },

        // 10. GİTAR (Detaylı akustik/elektro gövde, sap perdeleri, burgu & stand)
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
            ], {
                s: '#d8e0e3', p: '#4a2e1d', b: '#875736', n: '#c7a477',
                g: body, G: hi, d: dark, o: '#24140b'
            }, -3, -14);
        },

        // 11. KLOZET (Basamaklı kapak, altın kol, yanında duvar tipi tuvalet kağıdı)
        klozet(iso, x, y, z, c) {
            const lid = c || '#9c6844';
            iso.box(x + 2, y + 2, z, 8, 6, 4, '#e3e9eb', '#cfd8db', '#bcc7cc');
            iso.box(x + 1, y + 1, z + 4, 9, 8, 4, '#f5f8fa', '#dce3e6', '#c6d0d4');
            iso.box(x + 3, y + 2, z + 8, 6, 6, 1, lid, window.shadeHex(lid, 0.8), window.shadeHex(lid, 0.65));
            iso.box(x + 3, y + 3, z + 8, 1, 4, 1, '#c4c9cc'); // Menteşe
            iso.box(x, y + 1, z + 4, 4, 8, 11, '#f5f8fa', '#dce3e6', '#c6d0d4');
            iso.box(x, y + 1, z + 15, 4, 8, 1, '#ffffff', '#e3eaed', '#d0d9de');
            iso.box(x + 1, y + 8, z + 13, 2, 1, 1, '#f5d27a', '#c49645', '#9e752e');
            // Yanında duvarda tuvalet kağıdı rulosu
            iso.box(x, y - 3, z + 12, 2, 3, 3, '#ffffff', '#e0e7eb', '#c6d0d4');
        },

        // 12. AYNA (Çift kat çerçeve, parlak cam, alt rafta parfüm şişesi)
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

        // 13. BİLGİSAYAR / PC MASASI (Çekmeceli masa, monitör penceresi, klavye, kupa, döner koltuk)
        pc(iso, x, y, z, c) {
            const desk = c ? window.shadeHex(c, 0.85) : '#9c6644';
            const deskL = window.shadeHex(desk, 0.78);
            const deskR = window.shadeHex(desk, 0.64);
            iso.box(x, y, z, 2, 9, 9, null, deskL, deskR);
            iso.box(x + 10, y, z, 6, 9, 9, null, (lx, lz) => {
                if (lz === 4 || lz === 8) return deskR;
                if (lx === 3 && (lz === 2 || lz === 6)) return '#d4a646';
                return deskL;
            }, deskR);
            iso.box(x, y, z + 9, 16, 10, 2, desk, deskL, deskR);

            // Monitör + pencere ekranı
            iso.box(x + 5, y + 2, z + 11, 5, 2, 2, '#8a8880');
            iso.box(x + 4, y + 1, z + 12, 8, 4, 7, '#c7c5bc', (lx, lz) => {
                if (lx >= 1 && lx <= 6 && lz >= 1 && lz <= 5) {
                    if (lx === 2 && lz === 4) return '#ffffff';
                    return (lz === 5) ? '#3c6e85' : '#65a2bd';
                }
                return '#8e8c84';
            }, '#7a7870');

            // Klavye, mousepad, mouse & kahve kupası
            iso.box(x + 4, y + 6, z + 11, 6, 2, 1, (lx) => (lx % 2 === 0 ? '#ebe8df' : '#9c9990'));
            iso.box(x + 12, y + 6, z + 11, 3, 3, 1, '#32363d');
            iso.box(x + 13, y + 7, z + 11, 1, 1, 1, '#e8eef0');
            iso.box(x + 1, y + 6, z + 11, 2, 2, 2, '#f2f6f7', '#d2dce0', '#5c3c29');

            // Döner koltuk
            const chairC = c || '#5e96ba';
            iso.box(x + 6, y + 13, z, 3, 3, 2, '#393d45', '#25282e', '#1c1e22');
            iso.box(x + 5, y + 11, z + 2, 6, 6, 3, chairC, window.shadeHex(chairC, 0.8), window.shadeHex(chairC, 0.65));
            iso.box(x + 5, y + 15, z + 5, 6, 2, 5, window.shadeHex(chairC, 0.9), window.shadeHex(chairC, 0.78), window.shadeHex(chairC, 0.65));
        },

        // 14. BUZDOLABI (Çift kapaklı, su sebili, krom kulplar ve renkli magnetler)
        buzdolabi(iso, x, y, z, c) {
            const body = c || '#e8eef0';
            const hi = window.shadeHex(body, 1.06);
            const L = window.shadeHex(body, 0.86);
            const R = window.shadeHex(body, 0.72);
            iso.box(x, y, z, 10, 11, 29, hi, L, (ly, lz) => {
                if (ly === 0 || ly === 10 || lz === 0 || lz === 28) return R;
                if (lz === 19) return '#525b5e'; // Kapak ayrımı
                // Krom kulplar
                if (ly === 2 && ((lz >= 13 && lz <= 17) || (lz >= 21 && lz <= 25))) return '#94a0a6';
                // Su sebili (alt kapak)
                if (ly >= 5 && ly <= 7 && lz >= 12 && lz <= 16) {
                    return (lz === 15 && ly === 6) ? '#63d7ff' : '#3b4347';
                }
                // Renkli magnetler ve not kağıdı (üst kapak)
                if (ly === 6 && lz === 25) return '#d94f4f';
                if (ly === 8 && lz === 23) return '#4fa8d9';
                if (ly >= 5 && ly <= 7 && lz >= 21 && lz <= 22) return '#f7e479';
                return L;
            });
        },

        // 15. ÇAMAŞIR MAKİNESİ (Deterjan çekmecesi, dijital ekran, köpüklü cam tambur)
        camasir(iso, x, y, z, c) {
            const body = c || '#edf2f5';
            const L = window.shadeHex(body, 0.86);
            const R = window.shadeHex(body, 0.72);
            iso.box(x, y, z, 10, 10, 14, body, L, (ly, lz) => {
                if (ly === 0 || ly === 9 || lz === 0 || lz === 13) return R;
                if (lz === 10) return '#788287';
                // Deterjan çekmecesi + düğme + LED ekran
                if (lz === 12 && ly >= 1 && ly <= 3) return '#c5cfd4';
                if (lz === 12 && ly === 5) return '#454c52';
                if (lz === 12 && ly >= 7 && ly <= 8) return '#4af27a';
                const d = (ly - 5) * (ly - 5) + (lz - 5) * (lz - 5);
                if (d <= 12 && d >= 7) return '#9aa6ad'; // Tambur çerçevesi
                if (d < 7) {
                    if (lz === 6 && ly === 4) return '#ffffff'; // Cam parlama
                    if (lz < 5) return ((ly + lz) % 2 === 0) ? '#5ea6c7' : '#d8f1fa'; // Su ve köpük
                    return '#2f3c42';
                }
                return L;
            });
        },

        // 16. AKVARYUM (Çift kapaklı dolap, çakıl, yosun, 3 balık, kabarcık, LED kapak)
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
            // Kum & kaya & yosun
            iso.box(x + 1, y + 1, z + 10, 6, 11, 1, '#decb95');
            iso.box(x + 2, y + 8, z + 11, 2, 2, 2, '#7c848a');
            iso.box(x + 2, y + 2, z + 11, 1, 1, 6, '#4c9e53');
            iso.box(x + 4, y + 9, z + 11, 1, 1, 5, '#5db865');
            // 3 Tropik balık + kabarcıklar
            iso.box(x + 3, y + 6, z + 15, 1, 2, 1, '#ff7b29'); // Turuncu balık
            iso.box(x + 3, y + 3, z + 17, 1, 2, 1, '#ffe042'); // Sarı balık
            iso.box(x + 4, y + 8, z + 13, 1, 2, 1, '#4fb3ff'); // Mavi balık
            iso.setPixel(iso.toScreen(x + 2, y + 2, z + 18).px, iso.toScreen(x + 2, y + 2, z + 18).py, '#ffffff');
            // Cam + Işıklı Kapak
            iso.box(x + 1, y + 1, z + 10, 6, 11, 9, '#9de0f5', '#68bdd9', '#57a8c4', 0.42);
            iso.box(x + 1, y + 1, z + 19, 6, 11, 1, '#2b3036', '#1e2226', (ly) => (ly >= 2 && ly <= 9 ? '#8ff0ff' : '#1b1e21'));
        },

        // 17. PİYANO (Altın pedallar, siyah/beyaz tuşlar, nota sehpası, şamdan, tabure)
        piyano(iso, x, y, z, c) {
            const wood = c || '#4a2e20';
            const hi = window.shadeHex(wood, 1.2);
            const dark = window.shadeHex(wood, 0.7);
            iso.box(x, y, z, 7, 15, 17, hi, window.shadeHex(wood, 0.85), (ly, lz) => {
                if (lz === 1 && (ly === 6 || ly === 8)) return '#ffd700'; // Pedallar
                if (lz === 12 && ly >= 4 && ly <= 10) return '#f2efe6'; // Nota kağıdı
                if (lz === 13 && (ly === 5 || ly === 9)) return '#333333'; // Notalar
                return dark;
            });
            // Tuş takımı
            iso.box(x + 6, y + 1, z + 8, 3, 13, 2, (lx, ly) => {
                if (lx === 0 && (ly % 2 === 1) && ly !== 6) return '#1c1c1c';
                return '#ffffff';
            }, '#e8e8e8', '#cfcfcf');
            // Üstteki minik metronom
            iso.box(x + 3, y + 12, z + 17, 2, 2, 3, '#d4a646', '#9e752e', '#7a581f');
            // Piyano taburesi
            iso.box(x + 11, y + 5, z, 4, 5, 5, '#3b2419', window.shadeHex(wood, 0.85), dark);
            iso.box(x + 11, y + 5, z + 5, 4, 5, 1, '#9c4141', '#782f2f', '#5e2222');
        },

        // 18. ŞÖMİNE (Tuğla örgü, yanan odunlar, katmanlı alevler + sıcak ışık, şömine üstü saat)
        somine(iso, x, y, z, c) {
            const brick = c || '#9e4c3a';
            const L = window.shadeHex(brick, 0.82);
            const R = window.shadeHex(brick, 0.65);

            // Yere düşen sıcak ateş parıltısı (hitbox bozmadan)
            drawSafeGlow(iso, x + 9, y + 7, z + 3, 11, '#ff8c2b', 0.25);

            iso.box(x, y, z, 8, 15, 16, '#875538', L, (ly, lz) => {
                if (lz === 15) return '#6b4229'; // Şömine rafı
                if (ly >= 3 && ly <= 11 && lz <= 9) {
                    // Odunlar + 3 katmanlı pixel ateş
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
            // Şömine bacası + raf üstü dekor saat ve mumlar
            iso.box(x + 1, y + 3, z + 16, 6, 9, 10, brick, L, R);
            iso.box(x + 5, y + 6, z + 16, 2, 3, 3, '#d4a646', '#f2efe6', '#9e752e');
            iso.box(x + 5, y + 2, z + 16, 1, 1, 2, '#f2efe6');
            iso.box(x + 5, y + 12, z + 16, 1, 1, 2, '#f2efe6');
        },

        // 19. KLİMA (Hava kanatçıkları, dijital derece göstergesi, soğuk hava esintisi)
        klima(iso, x, y, z, c, wallSide = 'left') {
            const body = c || '#eef3f5';
            const L = window.shadeHex(body, 0.85);
            const R = window.shadeHex(body, 0.72);
            const drawUnit = (u, v) => {
                if (v === 4 || u === 0 || u === 12) return R;
                if (v === 1 && u >= 1 && u <= 11) return '#3a4347'; // Üfleme kanadı
                if (v === 2 && u >= 2 && u <= 10) return '#cfd9de';
                if (v === 3 && u === 9) return '#5eff8f'; // LED
                if (v === 3 && u === 10) return '#30383b';
                return L;
            };
            if (wallSide === 'right') {
                iso.box(x, y, z + 8, 13, 4, 5, body, (lx, lz) => drawUnit(lx, lz), R);
            } else {
                iso.box(x, y, z + 8, 4, 13, 5, body, L, (ly, lz) => drawUnit(ly, lz));
            }
        },

        // 20. LAMBADER (Kademeli ayak, pirinç direk, sıcak ışık halkalı abajur)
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

        // 21. BİTKİ / SAKSI (Kenarlı saksı, koyu toprak ve gölgeli yapraklar)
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

        // 22. SEHPA (Alt raflı sehpa, üstte iki renkli kitap ve dumanlı kahve kupası)
        sehpa(iso, x, y, z, c) {
            const wood = c || '#9e6846';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.64);
            [[1, 1], [8, 1], [1, 8], [8, 8]].forEach(([ax, ay]) => iso.box(x + ax, y + ay, z, 2, 2, 5, null, L, R));
            iso.box(x + 1, y + 1, z + 2, 9, 9, 1, wood, L, R); // Alt raf
            iso.box(x, y, z + 5, 11, 11, 2, (lx, ly) => (lx === 0 || ly === 0) ? window.shadeHex(wood, 1.12) : wood, L, R);
            // Kitaplar & tabaklı fincan
            iso.box(x + 2, y + 2, z + 7, 4, 5, 2, '#3d708c', '#c95249', '#ebe4d5');
            iso.box(x + 6, y + 6, z + 7, 3, 3, 1, '#e3ebed', '#c6d0d4', '#b0bcc2');
            iso.box(x + 7, y + 7, z + 8, 2, 2, 2, (lx, ly) => (lx === 0 && ly === 0) ? '#4f301e' : '#ffffff', '#dce3e6', '#c4ccd1');
            const steam = iso.toScreen(x + 7, y + 7, z + 11);
            iso.setPixel(steam.px, steam.py, '#ffffff', 0.6);
            iso.setPixel(steam.px + 1, steam.py - 2, '#ffffff', 0.45);
        },

        // 23. ATARİ / ARCADE MAKİNESİ (Işıklı marquee, oyun ekranı, joystick & jeton kapısı)
        atari(iso, x, y, z, c) {
            const cab = c || '#495287';
            const hi = window.shadeHex(cab, 1.15);
            const L = window.shadeHex(cab, 0.78);
            const R = window.shadeHex(cab, 0.64);

            // Alt kabin + kırmızı jeton yuvaları
            iso.box(x, y, z, 8, 9, 13, cab, L, (ly, lz) => {
                if (ly >= 2 && ly <= 6 && lz >= 2 && lz <= 8) {
                    if (lz === 5 && (ly === 3 || ly === 5)) return '#ff4242';
                    return '#21242b';
                }
                return R;
            });
            // Kontrol tablası (joystick + kırmızı/sarı tuşlar)
            iso.box(x + 2, y + 1, z + 13, 7, 7, 1, (lx, ly) => {
                if (lx === 4 && ly === 2) return '#ff3b3b';
                if (lx === 4 && (ly === 4 || ly === 5)) return '#ffd93b';
                return '#262930';
            }, '#1a1c21', '#14161a');
            // Üst ekran + ışıklı marquee
            iso.box(x, y, z + 13, 5, 9, 11, hi, L, (ly, lz) => {
                if (lz >= 8 && lz <= 9 && ly >= 1 && ly <= 7) return (ly % 2 === 0) ? '#ffe047' : '#ff6b47';
                if (ly >= 1 && ly <= 7 && lz >= 2 && lz <= 6) {
                    if (lz === 4 && (ly === 3 || ly === 5)) return '#ff59b4'; // Uzaylı
                    if (lz === 2 && ly === 4) return '#ffffff'; // Gemi
                    return '#182436';
                }
                return L;
            });
        },

        // 24. KEDİ (Dikişli minder üzerinde tekir kedi + yanında mama kabı)
        kedi(iso, x, y, z, c) {
            const cushion = c || '#d9779b';
            const dark = window.shadeHex(cushion, 0.72);
            iso.box(x + 1, y + 1, z, 8, 8, 2, (lx, ly) => (lx === 0 || ly === 0 || lx === 7 || ly === 7) ? dark : cushion,
                window.shadeHex(cushion, 0.82), dark);
            iso.sprite(x + 5, y + 5, z + 2, [
                '.o...o.',
                '.opopo.',
                '.oWoWo.',
                '..ono..',
                '.ooddd.',
                'oooooo.'
            ], { o: '#e69147', d: '#b86827', p: '#f2b8c6', W: '#1c1c1c', n: '#ff7096' }, -3, -6);
            // Mama kabı
            iso.box(x + 9, y + 6, z, 3, 3, 1, (lx, ly) => (lx === 1 && ly === 1) ? '#734a2e' : '#58b4ba', '#428e94', '#337175');
        },

        // 25. RADYO / PİKAP (Plak raflı sehpa + siyah plaklı pikap ve kolu)
        radyo(iso, x, y, z, c) {
            const wood = '#8f5b3a';
            iso.box(x + 1, y + 1, z, 7, 7, 8, wood, '#70452b', (ly, lz) => {
                if (lz >= 1 && lz <= 5 && ly >= 1 && ly <= 5) {
                    return (ly % 2 === 0) ? '#d9534f' : '#2a2d33'; // Plaklar
                }
                return '#5e3922';
            });
            iso.box(x + 2, y + 2, z + 8, 5, 5, 3, (lx, ly) => {
                if (lx >= 1 && lx <= 3 && ly >= 1 && ly <= 3) return (lx === 2 && ly === 2) ? '#ff5555' : '#1b1d21';
                return c || '#d16b82';
            }, '#3d4147', '#6ec4c9');
        },

        // 26. FIRIN / OCAK (4 göz ocak, üstünde çorba tenceresi, ışıklı fırın camı)
        firin(iso, x, y, z, c) {
            const body = c || '#e8eef0';
            iso.box(x, y, z, 9, 10, 13, (lx, ly) => {
                return ((lx === 2 || lx === 6) && (ly === 2 || ly === 7)) ? '#22262b' : body;
            }, window.shadeHex(body, 0.84), (ly, lz) => {
                if (lz === 11 && ly % 2 === 1) return '#3a4047'; // Ocak düğmeleri
                if (lz === 9 && ly >= 2 && ly <= 7) return '#9aa4ab'; // Fırın kolu
                if (ly >= 2 && ly <= 7 && lz >= 2 && lz <= 7) {
                    return (lz <= 4 && ly >= 3 && ly <= 6) ? '#ffaa3b' : '#32383d'; // Fırın içi ışık
                }
                return window.shadeHex(body, 0.72);
            });
            // Üstte çelik tencere & kırmızı tava
            iso.box(x + 5, y + 6, z + 13, 3, 3, 2, '#b0b8bd', '#7a8287', '#62696e');
            iso.box(x + 2, y + 2, z + 13, 3, 3, 1, '#c94f4f', '#9e3838', '#7d2a2a');
        },

        // 27. LAVABO DOLABI (Rulo havlulu alt raf, seramik evye, altın musluk, sıvı sabun)
        lavabo(iso, x, y, z, c) {
            const wood = c || '#9e6846';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.64);
            iso.box(x, y, z, 8, 14, 12, wood, L, (ly, lz) => {
                if (ly === 0 || ly === 13 || lz === 11) return R;
                if (lz >= 3 && lz <= 5 && ly >= 2 && ly <= 11) {
                    if (ly === 6 || ly === 7) return '#321e14';
                    return (lz === 4) ? '#d9e3e8' : '#f2f6f7'; // Rulo havlular
                }
                if (lz === 2) return wood;
                if (lz <= 1 || (lz >= 6 && lz <= 10)) return (ly === 1 || ly === 12) ? R : '#321e14';
                return L;
            });
            iso.box(x + 2, y + 3, z + 12, 5, 8, 2, (lx, ly) => (lx >= 1 && lx <= 3 && ly >= 1 && ly <= 6) ? '#cadbe3' : '#f5f8fa', '#dce3e6', '#c6d0d4');
            iso.box(x + 1, y + 6, z + 14, 2, 2, 3, '#f5d27a', '#c49645', '#9e752e');
            iso.box(x + 2, y + 1, z + 12, 2, 2, 3, '#6da3bd', '#517f96', '#40667a'); // Sabunluk
        },

        // 28. SAAT (Rakam noktalı kadran + sarkaçlı ahşap gövde)
        saat(iso, x, y, z, c, wallSide = 'left') {
            const rim = c || '#8f5b3a';
            const drawFace = (u, v) => {
                if (u === 0 || u === 6 || v === 0 || v === 6) return rim;
                if (u === 3 && v >= 3 && v <= 5) return '#222222';
                if (v === 3 && u >= 3 && u <= 4) return '#222222';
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

        // 29. SANDIK (Altın şeritli, kilitli hazine sandığı)
        sandik(iso, x, y, z, c) {
            const wood = c || '#945d39';
            const L = window.shadeHex(wood, 0.78);
            const R = window.shadeHex(wood, 0.65);
            iso.box(x + 1, y + 1, z, 8, 11, 5, wood, L, (ly, lz) => {
                if (ly === 1 || ly === 9) return '#d6a947';
                return (lz === 4 && ly === 5) ? '#ffe052' : R;
            });
            iso.box(x + 1, y + 1, z + 5, 8, 11, 3,
                (lx, ly) => (ly === 1 || ly === 9 || lx === 0 || lx === 7) ? '#ebbf52' : window.shadeHex(wood, 1.08),
                L,
                (ly, lz) => (ly === 1 || ly === 9) ? '#c49635' : (ly === 5 && lz === 0 ? '#ffe052' : R)
            );
        },

        // 30. SEPET (Çapraz hasır örgü & katlı renkli havlular)
        sepet(iso, x, y, z, c) {
            const cloth = c || '#7aa8bf';
            const clothHi = window.shadeHex(cloth, 1.2);
            iso.box(x + 1, y + 1, z, 7, 7, 5, (lx, ly) => {
                if (lx >= 1 && lx <= 5 && ly >= 1 && ly <= 5) return (lx + ly) % 2 === 0 ? clothHi : cloth;
                return '#a66b47';
            }, (lx, lz) => ((lx + lz) % 2 === 0 ? '#8f5b3a' : '#73462a'),
               (ly, lz) => ((ly + lz) % 2 === 0 ? '#7d4d30' : '#5e3821'));
            iso.box(x + 2, y + 2, z + 5, 4, 4, 1, clothHi, cloth, cloth);
        },

        // 31. VANTİLATÖR (Ağır taban, kafes telleri içinde mavi/renkli pervane)
        vantilator(iso, x, y, z, c) {
            const blade = c || '#6ac0de';
            iso.box(x + 1, y + 1, z, 5, 5, 1, '#e3e8eb', '#bfc7cc', '#a4adb3');
            iso.box(x + 3, y + 3, z + 1, 1, 1, 11, '#d2d8dc', '#9aa2a6', '#858d91');
            iso.box(x + 2, y + 2, z + 12, 4, 5, 5, '#cfd6db', '#aeb6bd', (ly, lz) => {
                if (ly === 0 || ly === 4 || lz === 0 || lz === 4) return '#959fa6';
                if ((ly === 2 && lz === 2)) return '#e3e8eb';
                if ((ly + lz) % 2 === 0) return blade;
                return '#3e464d';
            });
        },

        // 32. SÜRPRİZ KUPA / KUTU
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
