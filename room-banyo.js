(function () {
    function drawTileFloor(iso, size = 64) {
        iso.box(0, 0, -4, size, size, 4, null, '#4d3528', '#3c271d');
        iso.box(0, 0, 0, size, size, 1, (lx, ly) => {
            if (lx === size - 1 || ly === size - 1) return '#5c7c87';
            const isGrout = (lx % 8 === 0) || (ly % 8 === 0);
            if (isGrout) return '#6b8e99';
            const tileParity = (Math.floor(lx / 8) + Math.floor(ly / 8)) % 2;
            return tileParity === 0 ? '#9cc1cc' : '#93b9c4';
        });
    }

    window.Rooms.banyo = {
        id: 'banyo',
        name: 'BANYO',
        wallSlots: [
            { x: 4, y: 12, z: 18, wallSide: 'left' },
            { x: 4, y: 34, z: 18, wallSide: 'left' },
            { x: 4, y: 48, z: 18, wallSide: 'left' },
            { x: 34, y: 4, z: 18, wallSide: 'right' },
            { x: 48, y: 4, z: 18, wallSide: 'right' }
        ],
        showcaseItems: [
            { type: 'klozet', x: 5, y: 15, z: 0 },
            { type: 'lavabo', x: 5, y: 32, z: 0 },
            { type: 'ayna', x: 4, y: 34, z: 20, wallSide: 'left' },
            { type: 'kuvet', x: 26, y: 7, z: 0 },
            { type: 'hali', x: 24, y: 26, z: 1 }
        ],
        render(canvas, items = [], wallColor = null) {
            const iso = new window.IsoCanvas(canvas, 80, 84);
            const pal = window.getWallPalette(wallColor);

            // 1. Fayans Zemin
            drawTileFloor(iso, 64);

            // 2. Arka Sol Duvar
            iso.box(0, 0, 0, 4, 64, 46, pal.top, pal.leftOuter, (ly, lz) => {
                if (lz === 45) return pal.rim;
                return (ly < 4) ? pal.leftCorner : pal.leftMain;
            });

            // 3. Arka Sağ Duvar + Küçük Pencere
            iso.box(4, 0, 0, 60, 4, 46, pal.top, (lx, lz) => {
                if (lz === 45) return pal.rim;
                if (lx >= 14 && lx <= 24 && lz >= 22 && lz <= 35) {
                    const winPx = iso.getWindowPixel(lx - 14, lz - 22, 11, 14, false);
                    if (winPx) return winPx;
                }
                if (lx >= 13 && lx <= 25 && lz === 21) return '#e3ebee';
                if (lx < 6) return pal.rightCorner;
                return pal.rightMain;
            }, pal.rightOuter);

            // 4. Dinamik Eşyalar
            window.renderRoomItems(iso, items);

            iso.flush();
        }
    };
})();
