"use strict";
// C3-L-1：台灣古早味街屋。西半是柑仔店，東半是有電視與裁縫車的客廳

(function buildC3_OldStreet() {
    const wood = mat(0x8a5a32, 0.7), dark = mat(0x452a18, 0.6), iron = mat(0x1f2223, 0.45, { metalness: 0.5 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xe8f6f7, transparent: true, opacity: 0.32, roughness: 0.05, depthWrite: false });
    const mount = (g, along) => mountGroupOnWall(g, rawNodes.C_MID_L, rawNodes.C_MID_DOOR_L, 1, along, 0.02);
    const obstacle = (g, w, d) => addObstacle(g.position.x, g.position.z + d / 2, w, d);

    // ---- 柑仔店 ----
    const shop = new THREE.Group();
    const back = flatPanel(3.6, 3.0, 960, 800, ctx => {
        ctx.fillStyle = '#c9a46c'; ctx.fillRect(0, 0, 960, 800);
        ctx.fillStyle = 'rgba(80,45,20,0.25)';
        for (let x = 0; x < 960; x += 64) ctx.fillRect(x, 0, 4, 800);
        ctx.fillStyle = '#7d2f22'; ctx.fillRect(250, 30, 460, 130);
        ctx.fillStyle = '#f8e7c0'; ctx.textAlign = 'center';
        ctx.font = `900 82px ${FONT_SERIF}`; ctx.fillText('柑 仔 店', 480, 124);
        [['醬油', 80], ['米酒', 880]].forEach(([t, x]) => {
            ctx.fillStyle = '#f8e7c0'; ctx.fillRect(x - 45, 40, 90, 150);
            ctx.fillStyle = '#7d2f22'; ctx.font = `700 54px ${FONT_SERIF}`; verticalText(ctx, t, x, 100, 62);
        });
    });
    back.position.set(0, 1.5, 0.005);
    shop.add(back);
    [1.05, 1.55, 2.05].forEach(y => part(shop, new THREE.BoxGeometry(3.5, 0.045, 0.3), wood, 0, y, 0.16));
    [-1.75, -0.6, 0.6, 1.75].forEach(x => part(shop, new THREE.BoxGeometry(0.05, 2.2, 0.3), dark, x, 1.1, 0.16));
    for (let i = 0; i < 8; i++) {   // 糖果玻璃罐
        const x = -1.5 + i * 0.43;
        part(shop, cyl(0.12, 0.12, 0.27, 24), glass, x, 1.21, 0.18);
        part(shop, cyl(0.085, 0.085, 0.04, 20), mat(0xb8382c, 0.4), x, 1.37, 0.18);
        for (let k = 0; k < 14; k++) part(shop, ball(0.035), mat([0xd9632a, 0xe8c25a, 0x02aabb, 0xc0392b][(i + k) % 4], 0.3), x + Math.cos(k * 2.4) * 0.06, 1.11 + (k % 5) * 0.035, 0.18 + Math.sin(k * 2.4) * 0.06);
    }
    for (let i = 0; i < 12; i++) {   // 醬油與酒瓶
        const x = -1.55 + i * 0.28, c = [0x2b140a, 0x3f6b3a, 0x8a4a18][i % 3];
        part(shop, cyl(0.055, 0.055, 0.24, 16), mat(c, 0.2), x, 1.69, 0.18);
        part(shop, cyl(0.02, 0.035, 0.12), mat(c, 0.2), x, 1.87, 0.18);
        part(shop, cyl(0.057, 0.057, 0.08, 16), mat(0xf1dcc7, 0.8), x, 1.68, 0.18);
    }
    [-1.3, -0.75, 0.1, 0.9, 1.4].forEach((x, i) => { const j = createFermentationJar(0.13, 0.28, i % 2 === 0); j.position.set(x, 2.08, 0.17); shop.add(j); });
    // 櫃台、算盤、米袋
    part(shop, new THREE.BoxGeometry(1.7, 0.72, 0.34), dark, -0.4, 0.36, 0.42);
    part(shop, new THREE.BoxGeometry(1.8, 0.05, 0.4), wood, -0.4, 0.745, 0.42);
    part(shop, new THREE.BoxGeometry(0.42, 0.03, 0.18), dark, -0.7, 0.79, 0.42);
    for (let i = 0; i < 9; i++) [0, 1, 2].forEach(k => part(shop, ball(0.014), mat(0xc9a24e, 0.4), -0.88 + i * 0.045, 0.815, 0.37 + k * 0.045));
    [0.85, 1.35].forEach(x => {
        part(shop, cyl(0.19, 0.23, 0.5, 18), mat(0xd8c49a, 1), x, 0.25, 0.42);
        part(shop, ball(0.17), mat(0xf7f1e0, 1), x, 0.5, 0.42).scale.y = 0.35;
    });
    mount(shop, -2.1);
    registerInteractive(shop, '巷口柑仔店', 'C 區｜古早味街景', '糖果罐、醬油瓶、米袋與算盤。從前的醬油和米酒，常是拿著瓶子到柑仔店打回家。');
    obstacle(shop, 3.6, 0.65);

    // ---- 客廳 ----
    const room = new THREE.Group();
    const wallpaper = flatPanel(2.8, 3.0, 840, 900, ctx => {
        ctx.fillStyle = '#e9d9b8'; ctx.fillRect(0, 0, 840, 900);
        for (let y = 600; y < 900; y += 75) for (let x = 0; x < 840; x += 75) {   // 花磚腰牆
            ctx.fillStyle = '#f4ead2'; ctx.fillRect(x, y, 73, 73);
            ctx.fillStyle = ((x + y) / 75) % 2 ? '#3f7a5c' : '#a6573b';
            [0, 1, 2, 3].forEach(k => { ctx.beginPath(); ctx.ellipse(x + 37 + Math.cos(k * Math.PI / 2) * 17, y + 37 + Math.sin(k * Math.PI / 2) * 17, 17, 9, k * Math.PI / 2, 0, Math.PI * 2); ctx.fill(); });
        }
        ctx.fillStyle = '#b02a20'; ctx.fillRect(250, 40, 340, 90);
        ctx.fillStyle = '#f7d774'; ctx.textAlign = 'center';
        ctx.font = `900 56px ${FONT_SERIF}`; ctx.fillText('五穀豐登', 420, 106);
        [[80, 200], [640, 170], [660, 340]].forEach(([x, y]) => {   // 老照片相框
            ctx.fillStyle = '#55321c'; ctx.fillRect(x, y, 130, 110);
            ctx.fillStyle = '#cbb48c'; ctx.fillRect(x + 10, y + 10, 110, 90);
            ctx.fillStyle = '#5c432a'; [40, 90].forEach(dx => { ctx.beginPath(); ctx.arc(x + dx, y + 45, 16, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x + dx - 20, y + 62, 40, 38); });
        });
    });
    wallpaper.position.set(0, 1.5, 0.005);
    room.add(wallpaper);
    // 映像管電視
    part(room, new THREE.BoxGeometry(0.95, 0.5, 0.42), wood, -0.65, 0.45, 0.24);
    [-1.07, -0.23].forEach(x => [0.08, 0.4].forEach(z => part(room, cyl(0.025, 0.015, 0.2), dark, x, 0.1, z)));
    part(room, new THREE.BoxGeometry(0.72, 0.52, 0.36), dark, -0.65, 0.97, 0.24);
    part(room, new THREE.PlaneGeometry(0.46, 0.38), mat(0x9fb5b6, 0.15), -0.73, 0.98, 0.425);
    [1.07, 0.94].forEach(y => part(room, cyl(0.032, 0.032, 0.02, 16), mat(0xc9a24e, 0.3, { metalness: 0.8 }), -0.38, y, 0.43).rotation.x = Math.PI / 2);
    [-0.5, 0.5].forEach(a => part(room, cyl(0.006, 0.006, 0.38), iron, -0.65 + a * 0.2, 1.4, 0.24).rotation.z = -a);
    // 裁縫車
    part(room, new THREE.BoxGeometry(0.85, 0.05, 0.42), wood, 0.65, 0.76, 0.26);
    [0.3, 1.0].forEach(x => part(room, new THREE.BoxGeometry(0.04, 0.74, 0.36), iron, x, 0.37, 0.26));
    part(room, new THREE.TorusGeometry(0.2, 0.014, 8, 32), iron, 0.65, 0.34, 0.26);
    part(room, new THREE.BoxGeometry(0.4, 0.025, 0.25), iron, 0.65, 0.08, 0.3);
    part(room, new THREE.BoxGeometry(0.1, 0.2, 0.11), iron, 0.86, 0.885, 0.24);
    part(room, new THREE.BoxGeometry(0.42, 0.09, 0.1), iron, 0.68, 1.02, 0.24);
    part(room, new THREE.BoxGeometry(0.07, 0.17, 0.09), iron, 0.49, 0.92, 0.24);
    part(room, cyl(0.07, 0.07, 0.04, 20), mat(0xc9a24e, 0.3, { metalness: 0.8 }), 0.94, 0.97, 0.24).rotation.z = Math.PI / 2;
    // 圓板凳與收音機
    part(room, cyl(0.17, 0.17, 0.045, 24), mat(0xb8382c, 0.5), 0.1, 0.45, 0.45);
    [-0.09, 0.09].forEach(dx => [-0.09, 0.09].forEach(dz => part(room, cyl(0.018, 0.018, 0.43), dark, 0.1 + dx, 0.215, 0.45 + dz)));
    part(room, new THREE.BoxGeometry(0.55, 0.035, 0.22), wood, 0.65, 1.65, 0.12);
    part(room, new THREE.BoxGeometry(0.4, 0.22, 0.15), dark, 0.65, 1.78, 0.13);
    part(room, new THREE.BoxGeometry(0.2, 0.14, 0.01), mat(0xd8c49a, 1), 0.57, 1.78, 0.212);
    mount(room, 2.7);
    registerInteractive(room, '古早客廳', 'C 區｜古早味街景', '黑白電視、裁縫車、收音機和花磚腰牆。飯後一家人圍著電視，廚房裡的醬缸還在慢慢熟成。');
    obstacle(room, 2.8, 0.6);
})();
