(function () {
    function drawAtticWallsAndBeams(iso, pal) {
        const wallH = (dist) => (dist <= 26 ? 50 : 50 - Math.floor((dist - 26) * 26 / 37));

        
        for (let ly = 0; ly < 64; ly++) {
            const maxZ = wallH(ly);
            for (let lz = 0; lz < maxZ; lz++) {
                const { px, py } = iso.toScreen(3, ly, lz);
                let col = (ly < 4) ? pal.catiLeftCorner : pal.catiLeftMain;

                if (ly >= 12 && ly <= 21 && lz >= 22 && lz <= 37) {
                    const w = iso.getWindowPixel(ly - 12, lz - 22, 10, 16, true);
                    if (w) col = w;
                }
                if (ly >= 35 && ly <= 44 && lz >= 15 && lz <= 29) {
                    const w = iso.getWindowPixel(ly - 35, lz - 15, 10, 15, true);
                    if (w) col = w;
                }
                iso.setPixel(px, py, col);
            }

            for (let lx = 0; lx < 4; lx++) {
                const { px, py } = iso.toScreen(lx, ly, maxZ - 1);
                iso.setPixel(px, py, '#9b6341');
                if (ly > 26) {
                    const p2 = iso.toScreen(lx, ly, maxZ - 2);
                    iso.setPixel(p2.px, p2.py, '#825032');
                }
            }
        }
        iso.box(0, 63, 0, 4, 1, wallH(63), null, pal.catiLeftEdge, null);

        // 2. Arka Sağ Eğimli Duvar + 2 Kemerli Pencere
        for (let lx = 4; lx < 64; lx++) {
            const maxZ = wallH(lx);
            for (let lz = 0; lz < maxZ; lz++) {
                const { px, py } = iso.toScreen(lx, 3, lz);
                let col = (lx < 6) ? pal.catiRightCorner : pal.catiRightMain;

                if (lx >= 12 && lx <= 21 && lz >= 22 && lz <= 37) {
                    const w = iso.getWindowPixel(lx - 12, lz - 22, 10, 16, true);
                    if (w) col = w;
                }
                if (lx >= 35 && lx <= 44 && lz >= 15 && lz <= 29) {
                    const w = iso.getWindowPixel(lx - 35, lz - 15, 10, 15, true);
                    if (w) col = w;
                }
                iso.setPixel(px, py, col);
            }

            for (let ly = 0; ly < 4; ly++) {
                const { px, py } = iso.toScreen(lx, ly, maxZ - 1);
                iso.setPixel(px, py, '#9b6341');
                if (lx > 26) {
                    const p2 = iso.toScreen(lx, ly, maxZ - 2);
                    iso.setPixel(p2.px, p2.py, '#73452a');
                }
            }
        }
        iso.box(63, 0, 0, 1, 4, wallH(63), null, null, pal.catiRightEdge);

        // 3. Köşe Ahşap Direği ve Çatı Kirişleri
        iso.box(2, 2, 0, 4, 4, 51, '#9b6341', '#7d4f33', '#663f26');
        iso.box(0, 0, 48, 4, 27, 4, '#a66b47', '#825032', '#6b4027');
        iso.box(0, 0, 48, 27, 4, 4, '#a66b47', '#825032', '#6b4027');
        iso.box(0, 23, 48, 17, 4, 4, '#a66b47', '#825032', '#6b4027');
        iso.box(23, 0, 48, 4, 17, 4, '#a66b47', '#825032', '#6b4027');
    }

    window.Rooms['çatı'] = {
        id: 'çatı',
        name: 'CATI',
        wallSlots: [
            { x: 4, y: 23, z: 18, wallSide: 'left' },
            { x: 4, y: 47, z: 10, wallSide: 'left' },
            { x: 23, y: 4, z: 18, wallSide: 'right' },
            { x: 47, y: 4, z: 10, wallSide: 'right' }
        ],
        showcaseItems: [
            { type: 'yatak', x: 14, y: 10, z: 0 },
            { type: 'gitar', x: 29, y: 12, z: 0 },
            { type: 'pc', x: 37, y: 10, z: 0 },
            { type: 'hali', x: 20, y: 27, z: 1 },
            { type: 'kitaplik', x: 5, y: 36, z: 0 },
            { type: 'tekli_koltuk', x: 46, y: 30, z: 0 },
            { type: 'sepet', x: 28, y: 54, z: 0 },
            { type: 'cerceve', x: 4, y: 47, z: 10, wallSide: 'left' },
            { type: 'cerceve', x: 47, y: 4, z: 10, wallSide: 'right' }
        ],
        render(canvas, items = [], wallColor = null) {
            const iso = new window.IsoCanvas(canvas, 80, 86);
            const pal = window.getWallPalette(wallColor);

            // 1. Ahşap Zemin
            iso.drawWoodFloor(64);

            // 2. Eğimli Çatı Duvarları, Pencereler ve Kirişler
            drawAtticWallsAndBeams(iso, pal);

            // 3. Dinamik Eşyalar
            window.renderRoomItems(iso, items);

            iso.flush();
        }
    };

    window.Rooms.cati = window.Rooms['çatı'];
})();
