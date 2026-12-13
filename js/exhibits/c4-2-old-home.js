"use strict";
// C4-2：台灣早期室內（磨石子地、木格窗、菜櫥、大同電鍋、藤椅、熱水瓶）

(function buildC4_2_OldHome() {
    const g = new THREE.Group();
    const wood = mat(0x7a4a2a, 0.65), woodDark = mat(0x55321c, 0.7);
    // 牆面：上方米白、下方綠色油漆腰牆
    const wallpaper = flatPanel(4.8, 3.3, 960, 660, ctx => {
        ctx.fillStyle = '#f2e6cf'; ctx.fillRect(0, 0, 960, 660);
        ctx.fillStyle = THEME.teal; ctx.fillRect(0, 440, 960, 220);
        ctx.fillStyle = THEME.brick; ctx.fillRect(0, 432, 960, 14);
        ctx.translate(-150, 0);
        // 日曆與掛鐘
        ctx.fillStyle = '#fff'; ctx.fillRect(740, 90, 120, 170);
        ctx.fillStyle = '#c0282a'; ctx.fillRect(740, 90, 120, 44);
        ctx.textAlign = 'center'; ctx.font = `900 76px ${FONT_SERIF}`; ctx.fillText('廿二', 800, 215, 110);
        ctx.fillStyle = '#55321c'; ctx.beginPath(); ctx.arc(960, 130, 56, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(960, 130, 44, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#222'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(960, 96); ctx.lineTo(960, 130); ctx.lineTo(986, 142); ctx.stroke();
    });
    wallpaper.position.set(0.42, 1.65, 0.005);
    g.add(wallpaper);
    // 磨石子地板
    const floor = flatPanel(4.8, 1.5, 960, 300, ctx => {
        ctx.fillStyle = '#b9b4a8'; ctx.fillRect(0, 0, 1140, 300);
        for (let i = 0; i < 2600; i++) { ctx.fillStyle = ['#6f797b', '#e8e2d4', '#a6573b', '#4d5456'][i % 4]; ctx.fillRect((i * 97) % 1140, (i * 61 + i % 13 * 7) % 300, 4, 3); }
    });
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0.42, 0.012, 0.76);
    g.add(floor);
    // 木格窗與鐵窗花
    part(g, new THREE.BoxGeometry(1.5, 1.15, 0.05), woodDark, 0, 2.05, 0.03);
    part(g, new THREE.PlaneGeometry(1.36, 1.01), mat(0xbfe0e2, 0.2), 0, 2.05, 0.058);
    for (let i = -2; i <= 2; i++) part(g, new THREE.BoxGeometry(0.025, 1.05, 0.025), wood, i * 0.27, 2.05, 0.07);
    [-0.2, 0.2].forEach(y => part(g, new THREE.BoxGeometry(1.4, 0.025, 0.025), wood, 0, 2.05 + y, 0.075));
    for (let i = -2; i <= 1; i++) part(g, new THREE.TorusGeometry(0.11, 0.009, 6, 24), mat(0x2f3638, 0.5), i * 0.27 + 0.135, 2.05, 0.1);

    // 菜櫥（紗門碗櫃）
    const cx = -1.4;
    part(g, new THREE.BoxGeometry(1.1, 1.75, 0.45), wood, cx, 0.98, 0.25);
    [-0.25, 0.25].forEach(dx => {
        part(g, new THREE.BoxGeometry(0.44, 0.7, 0.02), mat(0x8c9698, 0.8, { transparent: true, opacity: 0.85 }), cx + dx, 1.4, 0.485);
        part(g, new THREE.BoxGeometry(0.44, 0.5, 0.02), woodDark, cx + dx, 0.55, 0.485);
        part(g, ball(0.02), mat(0xc9a24e, 0.3, { metalness: 0.8 }), cx + dx * 0.3, 1.05, 0.5);
    });
    [-0.3, 0, 0.3].forEach((dx, i) => { const j = createFermentationJar(0.11, 0.24, i !== 1); j.position.set(cx + dx, 1.87, 0.25); g.add(j); });

    // 矮桌、大同電鍋、熱水瓶
    part(g, new THREE.BoxGeometry(1.25, 0.06, 0.55), wood, 1.95, 0.72, 0.32);
    [1.4, 2.5].forEach(x => [0.1, 0.54].forEach(z => part(g, new THREE.BoxGeometry(0.06, 0.7, 0.06), woodDark, x, 0.35, z)));
    part(g, cyl(0.19, 0.17, 0.26, 32), mat(0x5f8f6a, 0.35), 1.65, 0.88, 0.32);
    part(g, ball(0.19), mat(0xc4c9cc, 0.25, { metalness: 0.8 }), 1.65, 1.01, 0.32).scale.y = 0.3;
    part(g, ball(0.025), woodDark, 1.65, 1.08, 0.32);
    part(g, cyl(0.09, 0.1, 0.34, 24), mat(THEME.brick, 0.3), 2.3, 0.92, 0.3);
    part(g, cyl(0.04, 0.085, 0.07), mat(0xc4c9cc, 0.3, { metalness: 0.7 }), 2.3, 1.125, 0.3);
    // 藤椅
    const rattan = mat(0xc89a5e, 0.85);
    part(g, cyl(0.28, 0.26, 0.07, 24), rattan, 0.55, 0.45, 0.62);
    part(g, new THREE.CylinderGeometry(0.29, 0.29, 0.55, 24, 1, true, Math.PI * 0.6, Math.PI * 0.8), mat(0xc89a5e, 0.85, { side: THREE.DoubleSide }), 0.55, 0.75, 0.62);
    [-0.18, 0.18].forEach(dx => [-0.18, 0.18].forEach(dz => part(g, cyl(0.022, 0.022, 0.43), rattan, 0.55 + dx, 0.215, 0.62 + dz)));
    // 吊燈
    part(g, cyl(0.006, 0.006, 0.8), woodDark, -0.6, 3.25, 0.7);
    part(g, new THREE.ConeGeometry(0.24, 0.16, 32, 1, true), mat(THEME.teal, 0.4, { side: THREE.DoubleSide }), -0.6, 2.8, 0.7);
    part(g, ball(0.06), new THREE.MeshBasicMaterial({ color: 0xffe2a8 }), -0.6, 2.76, 0.7);

    mountGroupOnWall(g, rawNodes.C_6000_TOP, rawNodes.C_6000_BOT, -1, 0, 0.02);
    registerInteractive(g, '阿嬤的灶下', 'C 區｜早期台灣室內',
        '磨石子地、木格窗、菜櫥與大同電鍋。醬缸和醃菜，曾是每個家庭餐桌旁的日常風景。');
})();
