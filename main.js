window.Rooms = {};

function shadeHex(hex, factor) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = Math.max(0, Math.min(255, Math.round(((num >> 16) & 255) * factor)));
    const g = Math.max(0, Math.min(255, Math.round(((num >> 8) & 255) * factor)));
    const b = Math.max(0, Math.min(255, Math.round((num & 255) * factor)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
window.shadeHex = shadeHex;

function liftHex(hex, amount) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amount));
    const b = Math.max(0, Math.min(255, (num & 255) + amount));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function getWallPalette(wallColor) {
    if (!wallColor) {
        return {
            top: '#9fc1cf',
            rim: '#b1cedb',
            leftOuter: '#7c9fad',
            leftMain: '#80a3b0',
            leftCorner: '#6e909e',
            rightMain: '#7496a3',
            rightCorner: '#668794',
            rightOuter: '#668794',
            catiLeftMain: '#7ea2b0',
            catiLeftCorner: '#668794',
            catiLeftEdge: '#688a96',
            catiRightMain: '#7093a1',
            catiRightCorner: '#5c7c8a',
            catiRightEdge: '#5a7a87'
        };
    }

    const clean = wallColor.replace('#', '');
    const num = parseInt(clean, 16);
    const avg = (((num >> 16) & 255) + ((num >> 8) & 255) + (num & 255)) / 3;
    const isVeryDark = avg < 45;

    return {
        top: isVeryDark ? liftHex(wallColor, 26) : shadeHex(wallColor, 1.14),
        rim: isVeryDark ? liftHex(wallColor, 38) : shadeHex(wallColor, 1.24),
        leftOuter: shadeHex(wallColor, 0.94),
        leftMain: wallColor,
        leftCorner: shadeHex(wallColor, 0.84),
        rightMain: shadeHex(wallColor, 0.90),
        rightCorner: shadeHex(wallColor, 0.78),
        rightOuter: shadeHex(wallColor, 0.78),
        catiLeftMain: wallColor,
        catiLeftCorner: shadeHex(wallColor, 0.82),
        catiLeftEdge: shadeHex(wallColor, 0.85),
        catiRightMain: shadeHex(wallColor, 0.90),
        catiRightCorner: shadeHex(wallColor, 0.75),
        catiRightEdge: shadeHex(wallColor, 0.75)
    };
}
window.getWallPalette = getWallPalette;

class IsoCanvas {
    constructor(canvas, cx = 80, cy = 84) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.w = canvas.width;
        this.h = canvas.height;
        this.cx = cx;
        this.cy = cy;
        this.imgData = this.ctx.createImageData(this.w, this.h);
        this.data = this.imgData.data;
        this.hitMap = new Int16Array(this.w * this.h).fill(-1);
        this.currentHitId = -1;
    }

    hexToRgb(hex) {
        const clean = hex.replace('#', '');
        const num = parseInt(clean, 16);
        return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
    }

    setPixel(px, py, hex, alpha = 1) {
        if (!hex) return;
        const ix = Math.round(px);
        const iy = Math.round(py);
        if (ix < 0 || ix >= this.w || iy < 0 || iy >= this.h) return;

        const [r, g, b] = Array.isArray(hex) ? hex : this.hexToRgb(hex);
        const pIdx = iy * this.w + ix;
        const idx = pIdx * 4;

        if (this.currentHitId >= 0) {
            this.hitMap[pIdx] = this.currentHitId;
        }

        if (alpha >= 1) {
            this.data[idx] = r;
            this.data[idx + 1] = g;
            this.data[idx + 2] = b;
            this.data[idx + 3] = 255;
        } else {
            const inv = 1 - alpha;
            const bgA = this.data[idx + 3] / 255;
            if (bgA === 0) {
                this.data[idx] = r;
                this.data[idx + 1] = g;
                this.data[idx + 2] = b;
                this.data[idx + 3] = Math.round(alpha * 255);
            } else {
                this.data[idx] = Math.round(this.data[idx] * inv + r * alpha);
                this.data[idx + 1] = Math.round(this.data[idx + 1] * inv + g * alpha);
                this.data[idx + 2] = Math.round(this.data[idx + 2] * inv + b * alpha);
                this.data[idx + 3] = 255;
            }
        }
    }

    toScreen(x, y, z) {
        return {
            px: this.cx + (x - y),
            py: this.cy + Math.floor((x + y) / 2) - z
        };
    }

    box(x, y, z, dx, dy, dz, topFn, leftFn, rightFn, alpha = 1) {
        const x1 = x + dx - 1;
        const y1 = y + dy - 1;
        const z1 = z + dz - 1;

        const getCol = (fn, a, b, px, py) => (typeof fn === 'function' ? fn(a, b, px, py) : fn);

        if (leftFn) {
            for (let lx = 0; lx < dx; lx++) {
                const vx = x + lx;
                const px = this.cx + vx - y1;
                const basePy = this.cy + Math.floor((vx + y1) / 2);
                for (let lz = 0; lz < dz; lz++) {
                    const py = basePy - (z + lz);
                    const c = getCol(leftFn, lx, lz, px, py);
                    if (c) this.setPixel(px, py, c, alpha);
                }
            }
        }

        if (rightFn) {
            for (let ly = 0; ly < dy; ly++) {
                const vy = y + ly;
                const px = this.cx + x1 - vy;
                const basePy = this.cy + Math.floor((x1 + vy) / 2);
                for (let lz = 0; lz < dz; lz++) {
                    const py = basePy - (z + lz);
                    const c = getCol(rightFn, ly, lz, px, py);
                    if (c) this.setPixel(px, py, c, alpha);
                }
            }
        }

        if (topFn) {
            for (let lx = 0; lx < dx; lx++) {
                for (let ly = 0; ly < dy; ly++) {
                    const vx = x + lx;
                    const vy = y + ly;
                    const px = this.cx + vx - vy;
                    const py = this.cy + Math.floor((vx + vy) / 2) - z1;
                    const c = getCol(topFn, lx, ly, px, py);
                    if (c) this.setPixel(px, py, c, alpha);
                }
            }
        }
    }

    sprite(x, y, z, lines, palette, offsetX = 0, offsetY = 0) {
        const { px, py } = this.toScreen(x, y, z);
        for (let r = 0; r < lines.length; r++) {
            const row = lines[r];
            for (let c = 0; c < row.length; c++) {
                const ch = row[c];
                if (ch !== '.' && palette[ch]) {
                    this.setPixel(px + offsetX + c, py + offsetY + r, palette[ch]);
                }
            }
        }
    }

    line2D(x0, y0, x1, y1, color, alpha = 1) {
        let ix0 = Math.round(x0), iy0 = Math.round(y0);
        const ix1 = Math.round(x1), iy1 = Math.round(y1);
        const dx = Math.abs(ix1 - ix0);
        const dy = Math.abs(iy1 - iy0);
        const sx = ix0 < ix1 ? 1 : -1;
        const sy = iy0 < iy1 ? 1 : -1;
        let err = dx - dy;

        while (true) {
            this.setPixel(ix0, iy0, color, alpha);
            if (ix0 === ix1 && iy0 === iy1) break;
            const e2 = 2 * err;
            if (e2 > -dy) { err -= dy; ix0 += sx; }
            if (e2 < dx) { err += dx; iy0 += sy; }
        }
    }

    glow(x, y, z, radius, color, maxAlpha = 0.35) {
        const { px, py } = this.toScreen(x, y, z);
        for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d <= radius) {
                    const a = maxAlpha * (1 - d / radius);
                    this.setPixel(px + dx, py + dy, color, a);
                }
            }
        }
    }

    drawWoodFloor(size = 64) {
        this.box(0, 0, -4, size, size, 4, null, '#4d3528', '#3c271d');
        this.box(0, 0, 0, size, size, 1, (lx, ly) => {
            if (lx === size - 1 || ly === size - 1) return '#5c4030';
            const plankIdx = Math.floor(ly / 5);
            const isSeam = (ly % 5 === 0) || ((lx + plankIdx * 9) % 18 === 0);
            if (isSeam) return '#75533e';
            const shade = (plankIdx % 3 === 0) ? '#916a4f' : ((plankIdx % 3 === 1) ? '#9b7255' : '#896348');
            return ((lx + ly * 3) % 11 === 0) ? '#845e45' : shade;
        });
    }

    getWindowPixel(u, v, w, h, arched = true) {
        if (u < 0 || u >= w || v < 0 || v >= h) return null;

        if (arched) {
            const archStart = h - Math.floor(w / 2) - 1;
            if (v > archStart) {
                const rx = (w - 1) / 2;
                const nx = (u - rx) / rx;
                const ny = (v - archStart) / (h - 1 - archStart);
                if (nx * nx + ny * ny > 1.08) return null;
                if (nx * nx + ny * ny > 0.78) return '#d8e2e6';
            }
        }

        if (u === 0 || u === w - 1 || v === 0 || (!arched && v === h - 1)) return '#d8e2e6';
        const midX = Math.floor(w / 2);
        const midY = Math.floor(h / 2);
        if (u === midX || v === midY) return '#e5edf0';

        const tree1 = Math.max(0, 7 - Math.abs(u - Math.floor(w * 0.35)) * 1.4);
        const tree2 = Math.max(0, 6 - Math.abs(u - Math.floor(w * 0.7)) * 1.4);
        if (v < tree1 || v < tree2) return ((u + v) % 3 === 0) ? '#557d5a' : '#658f69';
        if (v > h * 0.58 && v < h * 0.75 && u > 2 && u < w - 3 && ((u + v) % 4 !== 0)) return '#eef5f7';
        return v > h * 0.5 ? '#8eb8cc' : '#a8cedf';
    }

    drawPlant(x, y, z, small = false, potColor = '#96583e') {
        const potHi = shadeHex(potColor, 1.18);
        if (small) {
            this.sprite(x, y, z, [
                '.gGg.',
                'gGGgG',
                '.ggg.',
                '.ppp.',
                '.pPp.'
            ], { g: '#4b7a47', G: '#689e5e', p: potColor, P: potHi }, -2, -5);
        } else {
            this.sprite(x, y, z, [
                '..gG.Gg..',
                '.gGGGgGg.',
                'gGGgGGgGg',
                '.gggGggg.',
                '..ppppp..',
                '..pPPPp..',
                '...ppp...'
            ], { g: '#4b7a47', G: '#689e5e', p: potColor, P: potHi }, -4, -7);
        }
    }

    applyHighlight(targetIdx, hexColor) {
        if (targetIdx < 0 || !hexColor) return;
        const [hr, hg, hb] = this.hexToRgb(hexColor);
        const w = this.w;
        const h = this.h;
        const outlinePixels = [];

        for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
                const p = y * w + x;
                if (this.hitMap[p] === targetIdx) {
                    const idx = p * 4;
                    this.data[idx] = Math.round(this.data[idx] * 0.8 + hr * 0.2);
                    this.data[idx + 1] = Math.round(this.data[idx + 1] * 0.8 + hg * 0.2);
                    this.data[idx + 2] = Math.round(this.data[idx + 2] * 0.8 + hb * 0.2);
                } else {
                    if (this.hitMap[p - 1] === targetIdx ||
                        this.hitMap[p + 1] === targetIdx ||
                        this.hitMap[p - w] === targetIdx ||
                        this.hitMap[p + w] === targetIdx) {
                        outlinePixels.push(p);
                    }
                }
            }
        }

        for (let i = 0; i < outlinePixels.length; i++) {
            const idx = outlinePixels[i] * 4;
            this.data[idx] = hr;
            this.data[idx + 1] = hg;
            this.data[idx + 2] = hb;
            this.data[idx + 3] = 255;
        }
    }

    flush() {
        this.canvas._hitMap = this.hitMap;
        this.canvas._isoCx = this.cx;
        this.canvas._isoCy = this.cy;

        const hl = this.canvas._highlightOpts;
        if (hl && hl.idx >= 0 && hl.color) {
            this.applyHighlight(hl.idx, hl.color);
        }

        this.ctx.putImageData(this.imgData, 0, 0);
    }
}

window.IsoCanvas = IsoCanvas;

/* =========================================================
   2. DUVAR RENGİ SİSTEMİ (items.js'TEN BAĞIMSIZ)
   ========================================================= */
const WALL_PRESETS = [
    { label: 'Varsayilan', hex: null },
    { label: 'Beyaz', hex: '#d7e1e6' },
    { label: 'Krem', hex: '#d6cbb8' },
    { label: 'Gri', hex: '#8e979e' },
    { label: 'Antrasit', hex: '#4a525c' },
    { label: 'Siyah', hex: '#282c33' },
    { label: 'Acik Mavi', hex: '#80b5cf' },
    { label: 'Mavi', hex: '#5587ab' },
    { label: 'Lacivert', hex: '#39527a' },
    { label: 'Turkuaz', hex: '#58a8ad' },
    { label: 'Mint', hex: '#7eb89b' },
    { label: 'Yesil', hex: '#5b8f64' },
    { label: 'Sari', hex: '#cfb257' },
    { label: 'Turuncu', hex: '#cc8252' },
    { label: 'Kirmizi', hex: '#ad5050' },
    { label: 'Pembe', hex: '#c77d99' },
    { label: 'Lila', hex: '#a487bd' },
    { label: 'Mor', hex: '#7c5d99' }
];

const WALL_COLOR_KEYWORDS = {
    'varsayilan': null, 'normal': null, 'orijinal': null, 'sifirla': null, 'reset': null,
    'beyaz': '#d7e1e6', 'white': '#d7e1e6',
    'krem': '#d6cbb8', 'bej': '#d6cbb8', 'cream': '#d6cbb8',
    'gri': '#8e979e', 'gray': '#8e979e', 'grey': '#8e979e',
    'antrasit': '#4a525c', 'koyu gri': '#4a525c',
    'siyah': '#282c33', 'black': '#282c33',
    'acik mavi': '#80b5cf', 'bebek mavisi': '#80b5cf',
    'mavi': '#5587ab', 'blue': '#5587ab',
    'lacivert': '#39527a', 'koyu mavi': '#39527a', 'navy': '#39527a',
    'turkuaz': '#58a8ad', 'cyan': '#58a8ad',
    'mint': '#7eb89b', 'acik yesil': '#7eb89b',
    'yesil': '#5b8f64', 'green': '#5b8f64', 'koyu yesil': '#416948',
    'sari': '#cfb257', 'yellow': '#cfb257',
    'turuncu': '#cc8252', 'orange': '#cc8252', 'somon': '#cc8252',
    'kirmizi': '#ad5050', 'red': '#ad5050', 'bordo': '#7d3743',
    'pembe': '#c77d99', 'pink': '#c77d99', 'acik pembe': '#deb0c1',
    'lila': '#a487bd',
    'mor': '#7c5d99', 'purple': '#7c5d99',
    'kahve': '#8c654d', 'kahverengi': '#8c654d'
};

function normTrLocal(str) {
    return str.toLocaleLowerCase('tr-TR')
        .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
        .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c').trim();
}

function parseWallColorText(raw) {
    const norm = normTrLocal(raw);
    const hexMatch = norm.match(/#[0-9a-f]{6}/);
    if (hexMatch) return { valid: true, hex: hexMatch[0] };

    const keys = Object.keys(WALL_COLOR_KEYWORDS).sort((a, b) => b.length - a.length);
    for (const k of keys) {
        if (norm === k || norm.includes(k)) {
            return { valid: true, hex: WALL_COLOR_KEYWORDS[k] };
        }
    }
    return { valid: false, hex: null };
}

function renderWallColorControls() {
    const container = document.getElementById('wall-color-swatches');
    const customInp = document.getElementById('wall-color-custom');
    if (!container) return;

    const currentHex = currentRoom ? (appData.wallColors[currentRoom] || null) : null;
    if (customInp) customInp.value = currentHex || '#80a3b0';

    container.innerHTML = '';
    WALL_PRESETS.forEach(p => {
        const btn = document.createElement('button');
        const isActive = (currentHex === p.hex) || (currentHex && p.hex && currentHex.toLowerCase() === p.hex.toLowerCase());
        btn.className = `wall-swatch ${p.hex ? '' : 'reset-swatch'} ${isActive ? 'active' : ''}`;
        btn.title = p.label;
        if (p.hex) {
            btn.style.background = p.hex;
        } else {
            btn.innerText = 'VRS';
        }
        btn.onclick = () => {
            if (currentRoom) setRoomWallColor(currentRoom, p.hex);
        };
        container.appendChild(btn);
    });
}

function setRoomWallColor(room, hex) {
    if (!room || !appData.wallColors) return;
    appData.wallColors[room] = hex || null;
    saveData();
    renderWallColorControls();
    if (currentRoom === room) renderActiveRoom();
    renderSelectionScreen();
}

function testWallColorCommand() {
    const inp = document.getElementById('wall-test-input');
    if (!inp) return;
    const raw = inp.value.trim();
    if (!raw) return;

    let targetRoom = currentRoom || 'salon';
    let colorPart = raw;

    const norm = normTrLocal(raw);
    if (norm.startsWith('!salon ') || norm.startsWith('salon ')) {
        targetRoom = 'salon';
        colorPart = raw.replace(/^!?salon\s+/i, '');
    } else if (norm.startsWith('!banyo ') || norm.startsWith('banyo ')) {
        targetRoom = 'banyo';
        colorPart = raw.replace(/^!?banyo\s+/i, '');
    } else if (norm.startsWith('!cati ') || norm.startsWith('!çatı ') || norm.startsWith('cati ') || norm.startsWith('çatı ')) {
        targetRoom = 'çatı';
        colorPart = raw.replace(/^!?(cati|çatı)\s+/i, '');
    }

    colorPart = colorPart.replace(/^!?(duvarrengi|duvarrenk|duvar)\s*/i, '').trim();
    const res = parseWallColorText(colorPart);
    if (res.valid) {
        setRoomWallColor(targetRoom, res.hex);
        document.getElementById('chat-status').innerText = `DUVAR GUNCELLENDI [${targetRoom.toUpperCase()}]`;
    }
    inp.value = '';
}

/* =========================================================
   3. OYUN, KICK CHAT, TEST KATALOĞU, TAŞIMA/KİLİT & ZOOM
   ========================================================= */
const PUSHER_KEY = "32cbd69e4b950bf97679"; 
const CHAT_ID = "34080603"; 

const clickSoundUrl = "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat-clicker-click-sound.ogg";
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let audioBuffer = null;

fetch(clickSoundUrl)
    .then(response => response.arrayBuffer())
    .then(arrayBuffer => audioCtx.decodeAudioData(arrayBuffer))
    .then(decodedAudio => { audioBuffer = decodedAudio; })
    .catch(() => {});

function playTick() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (!audioBuffer) return;
    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);
    source.playbackRate.value = 1.5 + Math.random() * 0.2; 
    source.start(0);
}

let appData = {
    salon: [], banyo: [], çatı: [],
    winners: [],
    placed: { salon: [], banyo: [], çatı: [] },
    wallColors: { salon: null, banyo: null, çatı: null }
};

let currentRoom = null;
let isSpinning = false;
let selectedTestColor = '';

let roomMode = 'move';
let hoveredItemIdx = -1;
let draggingItemIdx = -1;
let dragOffsetX = 0;
let dragOffsetY = 0;

let roomZoom = 1;
let panX = 0;
let panY = 0;
let isPanning = false;
let panStartX = 0;
let panStartY = 0;

const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius = 108;
let currentAngle = 0; 
let lastTick = 0;

function renderSelectionScreen() {
    if (window.Rooms.salon) {
        const items = appData.placed.salon.length > 0 ? appData.placed.salon : window.Rooms.salon.showcaseItems;
        window.Rooms.salon.render(document.getElementById('canvas-salon'), items, appData.wallColors.salon);
    }
    if (window.Rooms.banyo) {
        const items = appData.placed.banyo.length > 0 ? appData.placed.banyo : window.Rooms.banyo.showcaseItems;
        window.Rooms.banyo.render(document.getElementById('canvas-banyo'), items, appData.wallColors.banyo);
    }
    if (window.Rooms['çatı']) {
        const items = appData.placed['çatı'].length > 0 ? appData.placed['çatı'] : window.Rooms['çatı'].showcaseItems;
        window.Rooms['çatı'].render(document.getElementById('canvas-cati'), items, appData.wallColors['çatı']);
    }
}

function renderActiveRoom() {
    if (!currentRoom || !window.Rooms[currentRoom]) return;
    const roomCanvas = document.getElementById('activeRoomCanvas');
    const placedItems = appData.placed[currentRoom] || [];
    const wallColor = appData.wallColors[currentRoom] || null;

    const activeIdx = draggingItemIdx >= 0 ? draggingItemIdx : hoveredItemIdx;
    if (roomMode === 'move' && activeIdx >= 0) {
        roomCanvas._highlightOpts = { idx: activeIdx, color: '#00ff88' };
    } else if (roomMode === 'delete' && activeIdx >= 0) {
        roomCanvas._highlightOpts = { idx: activeIdx, color: '#ff3344' };
    } else {
        roomCanvas._highlightOpts = null;
    }

    window.Rooms[currentRoom].render(roomCanvas, placedItems, wallColor);

    document.getElementById('active-room-name').innerText = window.Rooms[currentRoom].name;
    document.getElementById('placed-count').innerText = placedItems.length;
}

/* --- MOD YÖNETİMİ --- */
function toggleRoomMode(mode) {
    setRoomMode(roomMode === mode ? 'move' : mode);
}

function setRoomMode(mode) {
    roomMode = mode;
    hoveredItemIdx = -1;
    draggingItemIdx = -1;

    const btnLock = document.getElementById('btn-mode-lock');
    const btnDel = document.getElementById('btn-mode-delete');
    const roomCanvas = document.getElementById('activeRoomCanvas');
    const hintBar = document.getElementById('mode-hint-bar');

    btnLock.classList.toggle('lock-active', mode === 'lock');
    btnDel.classList.toggle('delete-active', mode === 'delete');

    roomCanvas.classList.remove('mode-move', 'mode-lock', 'mode-delete', 'dragging');
    hintBar.className = '';

    if (mode === 'lock') {
        roomCanvas.classList.add('mode-lock');
        hintBar.className = 'show-lock';
        hintBar.innerText = 'ODA KILITLI | TEKERLEK: YAKINLASTIR';
    } else if (mode === 'delete') {
        roomCanvas.classList.add('mode-delete');
        hintBar.className = 'show-delete';
        hintBar.innerText = 'SILME MODU: SILMEK ISTEDIGIN ESYAYA TIKLA';
    } else {
        roomCanvas.classList.add('mode-move');
        hintBar.innerText = 'SURUKLE: ESYA TASI | TEKERLEK: YAKINLASTIR';
    }

    renderActiveRoom();
}

/* --- YAKINLAŞTIRMA & KAMERA KAYDIRMA --- */
function applyRoomTransform() {
    const stage = document.getElementById('active-room-stage');
    const zoomBtn = document.getElementById('btn-zoom-reset');
    if (stage) {
        stage.style.transform = `translate(${panX}px, ${panY}px) scale(${roomZoom})`;
    }
    if (zoomBtn) {
        zoomBtn.innerText = `${roomZoom.toFixed(1)}x`;
    }
}

function resetRoomZoom() {
    roomZoom = 1;
    panX = 0;
    panY = 0;
    applyRoomTransform();
}

function getCanvasPixelCoords(e, roomCanvas) {
    const rect = roomCanvas.getBoundingClientRect();
    const px = Math.floor((e.clientX - rect.left) * (roomCanvas.width / rect.width));
    const py = Math.floor((e.clientY - rect.top) * (roomCanvas.height / rect.height));
    return { px, py };
}

function getHitIndexAt(roomCanvas, px, py) {
    const hitMap = roomCanvas._hitMap;
    if (!hitMap) return -1;
    const w = roomCanvas.width;
    const h = roomCanvas.height;

    if (px >= 0 && px < w && py >= 0 && py < h) {
        const direct = hitMap[py * w + px];
        if (direct >= 0) return direct;
    }

    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            const nx = px + dx;
            const ny = py + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                const idx = hitMap[ny * w + nx];
                if (idx >= 0) return idx;
            }
        }
    }
    return -1;
}

function screenToIsoFloor(roomCanvas, px, py, z = 0) {
    const cx = roomCanvas._isoCx ?? 80;
    const cy = roomCanvas._isoCy ?? 84;
    const dx = px - cx;
    const dy = py - cy + z;
    return {
        gx: Math.round(dy + dx * 0.5),
        gy: Math.round(dy - dx * 0.5)
    };
}

function setupRoomInteraction() {
    const viewport = document.getElementById('active-room-viewport');
    const roomCanvas = document.getElementById('activeRoomCanvas');

    viewport.addEventListener('wheel', (e) => {
        if (!currentRoom) return;
        e.preventDefault();

        const vpRect = viewport.getBoundingClientRect();
        const mx = e.clientX - (vpRect.left + vpRect.width / 2);
        const my = e.clientY - (vpRect.top + vpRect.height / 2);

        const oldZoom = roomZoom;
        const factor = e.deltaY < 0 ? 1.12 : (1 / 1.12);
        const newZoom = Math.max(0.6, Math.min(3.5, oldZoom * factor));

        if (newZoom !== oldZoom) {
            const ratio = newZoom / oldZoom;
            panX = mx - (mx - panX) * ratio;
            panY = my - (my - panY) * ratio;

            const maxPan = 320 * newZoom;
            panX = Math.max(-maxPan, Math.min(maxPan, panX));
            panY = Math.max(-maxPan, Math.min(maxPan, panY));

            roomZoom = newZoom;
            applyRoomTransform();
        }
    }, { passive: false });

    viewport.addEventListener('contextmenu', (e) => e.preventDefault());

    viewport.addEventListener('dblclick', (e) => {
        if (!currentRoom) return;
        const { px, py } = getCanvasPixelCoords(e, roomCanvas);
        if (getHitIndexAt(roomCanvas, px, py) < 0) {
            resetRoomZoom();
        }
    });

    viewport.addEventListener('mousedown', (e) => {
        if (!currentRoom) return;

        if (e.button === 1 || e.button === 2) {
            e.preventDefault();
            isPanning = true;
            panStartX = e.clientX;
            panStartY = e.clientY;
            return;
        }

        if (e.button !== 0) return;

        const { px, py } = getCanvasPixelCoords(e, roomCanvas);
        const hitIdx = getHitIndexAt(roomCanvas, px, py);

        if (roomMode === 'delete' && hitIdx >= 0) {
            appData.placed[currentRoom].splice(hitIdx, 1);
            hoveredItemIdx = -1;
            saveData();
            renderActiveRoom();
            return;
        }

        if (roomMode === 'move' && hitIdx >= 0) {
            draggingItemIdx = hitIdx;
            roomCanvas.classList.add('dragging');
            const item = appData.placed[currentRoom][hitIdx];
            const cat = window.FurnitureCatalog.getCategory(item.type);

            if (cat !== 'wall') {
                const { gx, gy } = screenToIsoFloor(roomCanvas, px, py, item.z || 0);
                dragOffsetX = item.x - gx;
                dragOffsetY = item.y - gy;
            }
            renderActiveRoom();
            return;
        }

        isPanning = true;
        panStartX = e.clientX;
        panStartY = e.clientY;
    });

    roomCanvas.addEventListener('mousemove', (e) => {
        if (!currentRoom || roomMode === 'lock' || draggingItemIdx >= 0 || isPanning) return;
        const { px, py } = getCanvasPixelCoords(e, roomCanvas);
        const hitIdx = getHitIndexAt(roomCanvas, px, py);
        if (hitIdx !== hoveredItemIdx) {
            hoveredItemIdx = hitIdx;
            renderActiveRoom();
        }
    });

    roomCanvas.addEventListener('mouseleave', () => {
        if (draggingItemIdx < 0 && hoveredItemIdx !== -1) {
            hoveredItemIdx = -1;
            renderActiveRoom();
        }
    });

    window.addEventListener('mousemove', (e) => {
        if (isPanning && draggingItemIdx < 0) {
            panX += e.clientX - panStartX;
            panY += e.clientY - panStartY;
            const maxPan = 320 * roomZoom;
            panX = Math.max(-maxPan, Math.min(maxPan, panX));
            panY = Math.max(-maxPan, Math.min(maxPan, panY));
            panStartX = e.clientX;
            panStartY = e.clientY;
            applyRoomTransform();
            return;
        }

        if (draggingItemIdx < 0 || !currentRoom || roomMode !== 'move') return;
        const item = appData.placed[currentRoom][draggingItemIdx];
        if (!item) return;

        const { px, py } = getCanvasPixelCoords(e, roomCanvas);
        const cat = window.FurnitureCatalog.getCategory(item.type);
        const cx = roomCanvas._isoCx ?? 80;
        const cy = roomCanvas._isoCy ?? 84;

        if (cat === 'wall') {
            const getMaxZ = (dist) => {
                if (currentRoom === 'çatı') {
                    return dist <= 26 ? 34 : Math.max(6, 34 - Math.floor((dist - 26) * 24 / 37));
                }
                return 32;
            };

            if (px <= cx) {
                item.wallSide = 'left';
                item.x = 4;
                const rawY = cx + 4 - px - 5;
                item.y = Math.max(5, Math.min(50, rawY));
                const rawZ = cy + Math.floor((4 + item.y) / 2) - py - 6;
                item.z = Math.max(4, Math.min(getMaxZ(item.y), rawZ));
            } else {
                item.wallSide = 'right';
                item.y = 4;
                const rawX = px - cx + 4 - 5;
                item.x = Math.max(5, Math.min(50, rawX));
                const rawZ = cy + Math.floor((item.x + 4) / 2) - py - 6;
                item.z = Math.max(4, Math.min(getMaxZ(item.x), rawZ));
            }
        } else {
            const { gx, gy } = screenToIsoFloor(roomCanvas, px, py, item.z || 0);
            const maxPos = cat === 'rug' ? 39 : 53;
            item.x = Math.max(4, Math.min(maxPos, gx + dragOffsetX));
            item.y = Math.max(4, Math.min(maxPos, gy + dragOffsetY));
            item.slotIdx = null;
        }

        renderActiveRoom();
    });

    window.addEventListener('mouseup', () => {
        if (isPanning) isPanning = false;
        if (draggingItemIdx >= 0) {
            draggingItemIdx = -1;
            roomCanvas.classList.remove('dragging');
            saveData();
            renderActiveRoom();
        }
    });
}

/* --- SOL ALT: TÜM EŞYALAR TEST KATALOĞU --- */
function renderTestCatalog() {
    if (!window.ITEM_MATCHERS || !window.TEST_COLORS) return;

    const colorBar = document.getElementById('color-picker-bar');
    colorBar.innerHTML = '';
    window.TEST_COLORS.forEach(c => {
        const isActive = selectedTestColor === c.name;
        const btn = document.createElement('button');
        btn.className = `color-swatch ${c.hex ? '' : 'auto-swatch'} ${isActive ? 'active' : ''}`;
        btn.title = c.label;
        if (c.hex) {
            btn.style.background = c.hex;
        } else {
            btn.innerText = 'OTO';
        }
        btn.onclick = () => {
            selectedTestColor = c.name;
            renderTestCatalog();
        };
        colorBar.appendChild(btn);
    });

    const listEl = document.getElementById('all-items-catalog');
    document.getElementById('catalog-count').innerText = window.ITEM_MATCHERS.length;
    listEl.innerHTML = '';

    window.ITEM_MATCHERS.forEach(item => {
        const row = document.createElement('div');
        row.className = 'catalog-row';

        const placeBtn = document.createElement('button');
        placeBtn.className = 'catalog-place-btn';
        placeBtn.innerText = item.label;
        placeBtn.title = 'Direkt Odaya Koy (Test)';
        placeBtn.onclick = () => testPlaceItem(item.cmd);

        const wheelBtn = document.createElement('button');
        wheelBtn.className = 'catalog-wheel-btn';
        wheelBtn.innerText = '+CARK';
        wheelBtn.title = 'Carka Ekle';
        wheelBtn.onclick = () => testAddToWheel(item.cmd);

        row.appendChild(placeBtn);
        row.appendChild(wheelBtn);
        listEl.appendChild(row);
    });
}

function testPlaceItem(cmd) {
    if (!currentRoom) return;
    const text = selectedTestColor ? `${selectedTestColor} ${cmd}` : cmd;
    placeWinningItemIntoRoom(currentRoom, text);
    saveData();
    renderActiveRoom();
}

function testAddToWheel(cmd) {
    if (!currentRoom) return;
    const text = selectedTestColor ? `${selectedTestColor} ${cmd}` : cmd;
    addEntryToRoom(currentRoom, text, 'TEST', null);
}

function testRandomItem() {
    if (!currentRoom || !window.ITEM_MATCHERS || !window.TEST_COLORS) return;
    const randItem = window.ITEM_MATCHERS[Math.floor(Math.random() * window.ITEM_MATCHERS.length)];
    const randCol = window.TEST_COLORS[Math.floor(Math.random() * window.TEST_COLORS.length)];
    const text = randCol.name ? `${randCol.name} ${randItem.cmd}` : randItem.cmd;
    placeWinningItemIntoRoom(currentRoom, text);
    saveData();
    renderActiveRoom();
}

window.onload = () => {
    loadData();
    renderSelectionScreen();
    renderTestCatalog();
    renderWallColorControls();
    setupRoomInteraction();
    connectKick();
};

function loadData() { 
    const saved = localStorage.getItem('kickRoomData_PixelFinalV3') || localStorage.getItem('kickRoomData_PixelFinalV2'); 
    if (saved) {
        const parsed = JSON.parse(saved);
        appData.salon = parsed.salon || [];
        appData.banyo = parsed.banyo || [];
        appData['çatı'] = parsed['çatı'] || [];
        appData.winners = parsed.winners || [];
        appData.placed = parsed.placed || { salon: [], banyo: [], çatı: [] };
        appData.wallColors = parsed.wallColors || { salon: null, banyo: null, çatı: null };

        ['salon', 'banyo', 'çatı'].forEach(r => {
            appData[r] = appData[r].map(item => {
                if (typeof item === 'string') return { text: item, color: `hsl(${Math.random() * 360},75%,55%)`, won: false };
                if (!item.hasOwnProperty('won')) item.won = false;
                return item;
            });
            if (!appData.placed[r]) appData.placed[r] = [];
            if (!appData.wallColors.hasOwnProperty(r)) appData.wallColors[r] = null;
        });
    }
}

function saveData() {
    localStorage.setItem('kickRoomData_PixelFinalV3', JSON.stringify(appData));
}

function connectKick() {
    const status = document.getElementById('chat-status');
    try {
        const pusher = new Pusher(PUSHER_KEY, { cluster: 'us2' });
        const channel = pusher.subscribe('chatrooms.' + CHAT_ID + '.v2');
        status.innerText = "KICK BAGLANDI [OK]";
        channel.bind('App\\Events\\ChatMessageEvent', (d) => {
            const data = typeof d === 'string' ? JSON.parse(d) : d;
            if (data.sender && data.content) handleMessage(data);
        });
    } catch (e) {
        status.innerText = "BAGLANTI HATASI [ERR]";
    }
}

function addEntryToRoom(room, rawItem, username, userColor) {
    const parsed = window.parseItemCommand(rawItem);
    const cleanNewItem = rawItem.toUpperCase();
    const exists = appData[room].some(entry => entry.text.split(' (')[0].toUpperCase() === cleanNewItem);
    if (exists) return;

    const finalEntry = {
        text: `${rawItem} (${username})`,
        color: parsed.color || userColor || `hsl(${Math.floor(Math.random() * 360)}, 75%, 55%)`,
        won: false
    };
    appData[room].push(finalEntry);
    saveData();
    if (currentRoom === room) updateUI();
}

function handleMessage(data) {
    let msg = data.content.trim();
    if (!msg.startsWith('!')) return;

    const parts = msg.split(' ');
    const cmd = normTrLocal(parts[0].replace('!', ''));
    const rawItem = parts.slice(1).join(' ').trim();
    const username = data.sender.username;
    const userColor = data.sender.identity?.color || `hsl(${Math.floor(Math.random() * 360)}, 75%, 55%)`;

    if (!rawItem) return;

    // 1. Genel Duvar Rengi Komutu: !duvar [renk] / !duvarrenk [renk] / !duvarrengi [renk]
    if (cmd === 'duvar' || cmd === 'duvarrenk' || cmd === 'duvarrengi') {
        const res = parseWallColorText(rawItem);
        if (res.valid) {
            const targetRoom = currentRoom || 'salon';
            setRoomWallColor(targetRoom, res.hex);
            document.getElementById('chat-status').innerText = `DUVAR: ${rawItem.toUpperCase()} (${username})`;
        }
        return;
    }

    let room = null;
    if (cmd === 'salon') room = 'salon';
    else if (cmd === 'banyo') room = 'banyo';
    else if (cmd === 'cati') room = 'çatı';

    if (room) {
        // 2. Odaya Özel Duvar Rengi Komutu: !salon duvar [renk]
        const normBody = normTrLocal(rawItem);
        if (/^(duvar|duvarrenk|duvarrengi)\s+/.test(normBody)) {
            const colorQuery = normBody.replace(/^(duvar|duvarrenk|duvarrengi)\s+/, '');
            const res = parseWallColorText(colorQuery);
            if (res.valid) {
                setRoomWallColor(room, res.hex);
                document.getElementById('chat-status').innerText = `${room.toUpperCase()} DUVAR: ${colorQuery.toUpperCase()} (${username})`;
            }
            return;
        }

        // 3. Normal Eşya Çark Katılımı
        addEntryToRoom(room, rawItem, username, userColor);
    }
}

function manualAdd() {
    if (!currentRoom) return;
    const inp = document.getElementById('manual-item-input');
    const val = inp.value.trim();
    if (!val) return;
    addEntryToRoom(currentRoom, val, 'TEST', null);
    inp.value = '';
}

function placeWinningItemIntoRoom(room, winnerText) {
    const parsed = window.parseItemCommand(winnerText);
    const placed = appData.placed[room];
    const cat = window.FurnitureCatalog.getCategory(parsed.type);

    let slot = null;
    if (cat === 'rug') {
        const usedRugs = placed.filter(i => window.FurnitureCatalog.getCategory(i.type) === 'rug').length;
        slot = window.ROOM_SLOTS.rug[usedRugs % window.ROOM_SLOTS.rug.length];
    } else if (cat === 'wall') {
        const roomWallSlots = (window.Rooms[room] && window.Rooms[room].wallSlots) || [...window.ROOM_SLOTS.wallLeft, ...window.ROOM_SLOTS.wallRight];
        const usedWalls = placed.filter(i => window.FurnitureCatalog.getCategory(i.type) === 'wall').length;
        slot = roomWallSlots[usedWalls % roomWallSlots.length];
    } else {
        const floorPlaced = placed.filter(i => window.FurnitureCatalog.getCategory(i.type) === 'floor');
        const isFree = (idx) => !floorPlaced.some(p => p.slotIdx === idx);
        const preferred = window.FurnitureCatalog.getPreferredSlots(parsed.type);

        let chosenIdx = preferred.find(idx => isFree(idx));
        if (chosenIdx === undefined) {
            const overflow = floorPlaced.length % window.ROOM_SLOTS.floor.length;
            const base = window.ROOM_SLOTS.floor[overflow];
            slot = {
                x: Math.min(52, base.x + ((floorPlaced.length * 3) % 7)),
                y: Math.min(52, base.y + ((floorPlaced.length * 2) % 7)),
                z: 0,
                slotIdx: overflow
            };
        } else {
            slot = { ...window.ROOM_SLOTS.floor[chosenIdx], slotIdx: chosenIdx };
        }
    }

    placed.push({
        type: parsed.type,
        color: parsed.color,
        x: slot.x,
        y: slot.y,
        z: slot.z || 0,
        wallSide: slot.wallSide,
        slotIdx: slot.slotIdx
    });
}

function undoLastPlaced() {
    if (!currentRoom) return;
    if (appData.placed[currentRoom].length > 0) {
        appData.placed[currentRoom].pop();
        hoveredItemIdx = -1;
        draggingItemIdx = -1;
        saveData();
        renderActiveRoom();
    }
}

function clearActiveRoom() {
    if (!currentRoom) return;
    appData.placed[currentRoom] = [];
    hoveredItemIdx = -1;
    draggingItemIdx = -1;
    saveData();
    renderActiveRoom();
}

function openRoom(room) {
    currentRoom = room;
    document.getElementById('room-selection-screen').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('room-selection-screen').style.display = 'none';
        document.getElementById('wheel-screen').style.display = 'flex';
        resetRoomZoom();
        setRoomMode('move');
        renderWallColorControls();
        updateUI();
        renderActiveRoom();
    }, 400);
}

function goBack() {
    currentRoom = null;
    setRoomMode('move');
    resetRoomZoom();
    document.getElementById('wheel-screen').style.display = 'none';
    document.getElementById('room-selection-screen').style.display = 'flex';
    document.getElementById('winner-modal').classList.remove('active');
    renderSelectionScreen();
    setTimeout(() => document.getElementById('room-selection-screen').style.opacity = '1', 10);
}

function closeModal() {
    document.getElementById('winner-modal').classList.remove('active');
}

function updateUI() {
    if (!currentRoom) return;
    const list = appData[currentRoom];
    const leftEl = document.getElementById('wheel-items-list');
    const activeCount = list.filter(i => !i.won).length;
    document.getElementById('list-count').innerText = activeCount;
    
    leftEl.innerHTML = "";
    list.forEach((itemObj, i) => {
        let styleStr = "";
        let classStr = "list-item";
        if (itemObj.won) classStr += " won-entry";
        else {
            classStr += " active-entry";
            styleStr = `border-left: 8px solid ${itemObj.color};`;
        }

        leftEl.innerHTML += `
            <div class="${classStr}" style="${styleStr}">
                <span style="color: ${itemObj.won ? '#555' : '#fff'};">${i + 1}. ${itemObj.text}</span>
                <button class="del-btn" onclick="deleteItem('${currentRoom}', ${i})">X</button>
            </div>
        `;
    });

    const rightEl = document.getElementById('winner-list-ui');
    rightEl.innerHTML = "";
    appData.winners.forEach((w, i) => {
        rightEl.innerHTML += `
            <div class="list-item" style="color:#ff66ff; border-left: 6px solid #ff00ff;">
                <span>${w}</span>
                <button class="del-btn" onclick="deleteWinner(${i})">X</button>
            </div>
        `;
    });
    drawWheel();
}

function deleteItem(room, idx) {
    if (isSpinning) return;
    appData[room].splice(idx, 1);
    saveData();
    updateUI();
}

function deleteWinner(idx) {
    appData.winners.splice(idx, 1);
    saveData();
    updateUI();
}

function drawWheel() {
    const activeItems = appData[currentRoom].filter(i => !i.won);
    const len = activeItems.length;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 16, 0, 2 * Math.PI);
    ctx.fillStyle = "#181a24";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#ffd700";
    ctx.stroke();

    const tickStep = Math.floor(currentAngle * 6);
    for (let p = 0; p < 16; p++) {
        const a = (p * Math.PI * 2) / 16;
        const px = centerX + Math.cos(a) * (radius + 9);
        const py = centerY + Math.sin(a) * (radius + 9);
        const lit = isSpinning ? ((p + tickStep) % 2 === 0) : (p % 2 === 0);
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, 2 * Math.PI);
        ctx.fillStyle = lit ? "#00ff88" : "#ff33cc";
        ctx.fill();
    }

    if (len === 0) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.fillStyle = "#10121a";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#0f0";
        ctx.font = "9px 'Press Start 2P'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("ESYA BEKLENIYOR", centerX, centerY);
        return;
    }

    const sliceAngle = (2 * Math.PI) / len;

    for (let i = 0; i < len; i++) {
        const item = activeItems[i];
        const start = currentAngle + (i * sliceAngle);
        const end = start + sliceAngle;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, start, end);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();

        ctx.lineWidth = 2;
        ctx.strokeStyle = "#0d0d12";
        ctx.stroke();
    }

    for (let i = 0; i < len; i++) {
        const item = activeItems[i];
        const start = currentAngle + (i * sliceAngle);

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(start + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#000";
        ctx.font = "7px 'Press Start 2P'";

        let displayText = item.text.split(' (')[0];
        if (displayText.length > 14) displayText = displayText.slice(0, 13) + ".";

        ctx.shadowColor = "rgba(255,255,255,0.85)";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        ctx.fillText(displayText, radius - 10, 3);
        ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX, centerY, 17, 0, 2 * Math.PI);
    ctx.fillStyle = "#ffd700";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#000";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX, centerY, 9, 0, 2 * Math.PI);
    ctx.fillStyle = "#181a24";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX - 2, centerY - 2, 2.5, 0, 2 * Math.PI);
    ctx.fillStyle = "#00ff88";
    ctx.fill();
}

function spinWheel() {
    const activeItems = appData[currentRoom].filter(i => !i.won);
    if (activeItems.length === 0 || isSpinning) return;
    
    isSpinning = true;
    document.getElementById('spin-btn').disabled = true;
    closeModal();

    let velocity = Math.random() * 0.4 + 0.4;
    let friction = 0.985;

    function animate() {
        if (!isSpinning) return;
        velocity *= friction;
        currentAngle += velocity;
        
        const len = activeItems.length;
        const sliceAngle = (2 * Math.PI) / len;
        const normAngle = currentAngle % (2 * Math.PI);
        const index = Math.floor(((2 * Math.PI - normAngle) % (2 * Math.PI)) / sliceAngle);
        
        if (index !== lastTick) {
            playTick();
            lastTick = index;
        }

        drawWheel();

        if (velocity < 0.001) {
            isSpinning = false;
            finishSpin(activeItems);
        } else {
            requestAnimationFrame(animate);
        }
    }
    animate();
}

function finishSpin(activeItems) {
    const len = activeItems.length;
    const sliceAngle = (2 * Math.PI) / len;
    const pointerAngle = 1.5 * Math.PI;
    const normalizedCurrent = currentAngle % (2 * Math.PI);
    let checkAngle = (pointerAngle - normalizedCurrent);
    while (checkAngle < 0) checkAngle += 2 * Math.PI;
    
    const winningIndex = Math.floor(checkAngle / sliceAngle) % len;
    const winnerObj = activeItems[winningIndex];

    document.getElementById('winner-text').innerText = winnerObj.text;
    document.getElementById('winner-modal').classList.add('active');

    const realIndex = appData[currentRoom].findIndex(item => item.text === winnerObj.text);
    if (realIndex !== -1) {
        appData[currentRoom][realIndex].won = true;
    }

    placeWinningItemIntoRoom(currentRoom, winnerObj.text);

    appData.winners.unshift(`${currentRoom.toUpperCase()}: ${winnerObj.text}`);
    saveData();
    updateUI();
    renderActiveRoom();

    document.getElementById('spin-btn').disabled = false;
}
