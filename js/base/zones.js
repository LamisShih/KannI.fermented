"use strict";
// 分區色彩：地坪色塊、牆面上下色帶、展台底座（A 磚紅、B 藍綠、C 橙、D 灰）
(function buildZoneColors() {
    const ZONE = { A: THEME.brick, B: THEME.teal, C: THEME.orange, D: THEME.grey };
    const flat = (color, opacity = 1) => new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.85, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 });

    // 地坪色塊：[x1, y1, x2, y2]（平面圖座標）
    [['A', 0.2, 21.4, 12.6, 34.2], ['B', 12.9, 15.0, 25.7, 30.0], ['C', 26.0, 8.4, 38.5, 26.0], ['D', 38.9, 2.5, 51.5, 15.5]]
        .forEach(([z, x1, y1, x2, y2]) => {
            const [wx, wz] = toWorld([(x1 + x2) / 2, (y1 + y2) / 2]);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(x2 - x1, y2 - y1), flat(ZONE[z], 0.3));
            m.rotation.x = -Math.PI / 2;
            m.position.set(wx, 0.004, wz);
            scene.add(m);
        });

    // 牆面色帶：踢腳與頂線
    wallSegments.forEach(([p1, p2, , wallId]) => {
        const [x1, z1] = toWorld(p1), [x2, z2] = toWorld(p2);
        const len = Math.hypot(x2 - x1, z2 - z1);
        const letter = wallId.startsWith('AB') ? 'A' : wallId[0];
        [[0.11, 0.22], [WALL_HEIGHT - 0.11, 0.22]].forEach(([y, h]) => {
            const band = new THREE.Mesh(new THREE.BoxGeometry(len + 0.15, h, WALL_THICKNESS + 0.03),
                flat(letter === 'A' && y < 1 ? THEME.grey : ZONE[letter]));
            band.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
            band.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
            scene.add(band);
            if (wallId === 'B5' || wallId === 'B6') {
                // C 區那一面的色帶用橙色
                const face = new THREE.Mesh(new THREE.BoxGeometry(len, h, 0.012), flat(ZONE.C));
                const nx = -(z2 - z1) / len, nz = (x2 - x1) / len, off = WALL_THICKNESS / 2 + 0.018;
                face.position.set((x1 + x2) / 2 + nx * off, y, (z1 + z2) / 2 + nz * off);
                face.rotation.y = band.rotation.y;
                scene.add(face);
            }
        });
    });
})();

// 在指定展品腳下放一座圓形色台（r 半徑，單位公尺）
function addZonePlatform(x, z, r, color) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.05, 56),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.6 }));
    m.position.set(x, 0.028, z);
    m.receiveShadow = true;
    scene.add(m);
}

// 中島與體感區的色台
addZonePlatform(...toWorld([19.8, 22.8]), 2.1, THEME.teal);
addZonePlatform(...toWorld([6.34, 23.2]), 1.5, THEME.orange);
