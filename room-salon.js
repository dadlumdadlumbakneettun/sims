
(function () {
    window.Rooms.salon = {
        id: 'salon',
        name: 'SALON',
        wallSlots: [
            { x: 4, y: 12, z: 18, wallSide: 'left' },
            { x: 4, y: 26, z: 18, wallSide: 'left' },
            { x: 4, y: 46, z: 18, wallSide: 'left' },
            { x: 10, y: 4, z: 18, wallSide: 'right' },
            { x: 20, y: 4, z: 18, wallSide: 'right' }
        ],
        showcaseItems: [
            { type: 'kitaplik', x: 5, y: 10, z: 0 },
            { type: 'tv', x: 5, y: 23, z: 0 },
            { type: 'kitaplik', x: 5, y: 39, z: 0 },
            { type: 'hali', x: 18, y: 20, z: 1 },
            { type: 'sehpa', x: 27, y: 28, z: 1 },
            { type: 'koltuk', x: 39, y: 23, z: 0 },
            { type: 'bitki', x: 35, y: 52, z: 0 },
            { type: 'lamba', x: 54, y: 10, z: 0 }
        ],
        render(canvas, items = [], wallColor = null) {
            const iso = new window.IsoCanvas(canvas, 80, 84);
            const pal = window.getWallPalette(wallColor);

            // 1. Ahşap Zemin
            iso.drawWoodFloor(64);

            // 2. Arka Sol Duvar
            iso.box(0, 0, 0, 4, 64, 50, pal.top, pal.leftOuter, (ly, lz) => {
                if (lz === 49) return pal.rim;
                return (ly < 4) ? pal.leftCorner : pal.leftMain;
            });

            // 3. Arka Sağ Duvar + Kemerli Pencere
            iso.box(4, 0, 0, 60, 4, 50, pal.top, (lx, lz) => {
                if (lz === 49) return pal.rim;
                if (lx >= 30 && lx <= 45 && lz >= 15 && lz <= 39) {
                    const winPx = iso.getWindowPixel(lx - 30, lz - 15, 16, 25, true);
                    if (winPx) return winPx;
                }
                if (lx >= 29 && lx <= 46 && lz === 14) return '#e3ebee';
                if (lx < 6) return pal.rightCorner;
                return pal.rightMain;
            }, pal.rightOuter);

            // 4. Dinamik Eşyalar
            window.renderRoomItems(iso, items);

            iso.flush();
        }
    };
})();
