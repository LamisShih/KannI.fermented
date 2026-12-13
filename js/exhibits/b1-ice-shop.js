"use strict";
// B1：古早味冰果室（磨石子牆、手搖刨冰機、醃梅醃鳳梨罐、圓桌板凳、送貨鐵馬）

(function buildB1_IceShop() {
    const g = new THREE.Group();
    const wood = mat(0x9a6a3c, 0.7), iron = mat(0x23282a, 0.45, { metalness: 0.5 });
    const mint = mat(0x7fc4b4, 0.55), red = mat(0xb8382c, 0.45), chrome = mat(0xc9d0d3, 0.25, { metalness: 0.8 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xe8f6f7, transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false });

    // 牆面：綠色磁磚腰牆、手寫價目、招牌（local +x 朝北）
    const wall = flatPanel(6.0, 3.0, 1920, 960, ctx => {
        ctx.fillStyle = '#efe4cc'; ctx.fillRect(0, 0, 1920, 960);
        for (let y = 640; y < 960; y += 64) for (let x = 0; x < 1920; x += 64) { ctx.fillStyle = (x / 64 + y / 64) % 2 ? '#8fcabb' : '#e8f1e6'; ctx.fillRect(x + 2, y + 2, 60, 60); }
        ctx.fillStyle = '#1f6f68'; ctx.fillRect(0, 624, 1920, 16);
        ctx.fillStyle = '#b8382c'; ctx.fillRect(610, 40, 700, 150);
        ctx.strokeStyle = '#f8e7c0'; ctx.lineWidth = 8; ctx.strokeRect(624, 54, 672, 122);
        ctx.fillStyle = '#f8e7c0'; ctx.textAlign = 'center';
        ctx.font = `900 92px ${FONT_SERIF}`; ctx.fillText('清涼冰果室', 960, 150);
        ['四果冰', '鳳梨冰', '梅子湯', '米苔目', '冬瓜茶'].forEach((t, i) => {
            const x = 150 + i * 105;
            ctx.fillStyle = i % 2 ? '#fbc8ab' : '#fdf6e6'; ctx.fillRect(x, 230, 80, 300);
            ctx.fillStyle = '#7d2f22'; ctx.font = `700 52px ${FONT_SERIF}`; verticalText(ctx, t, x + 40, 300, 68);
        });
        // 右半面：手繪西瓜冰海報與老掛鐘
        ctx.fillStyle = '#fdf6e6'; ctx.fillRect(1340, 230, 270, 340);
        ctx.fillStyle = '#2f8f5b'; ctx.beginPath(); ctx.arc(1475, 330, 110, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#e0483a'; ctx.beginPath(); ctx.arc(1475, 330, 88, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#23282a'; [-45, 0, 45].forEach(dx => { ctx.beginPath(); ctx.arc(1475 + dx, 362, 7, 0, Math.PI * 2); ctx.fill(); });
        ctx.fillStyle = '#7d2f22'; ctx.font = `900 62px ${FONT_SERIF}`; ctx.fillText('西瓜上市', 1475, 535);
        ctx.fillStyle = '#6b4226'; ctx.beginPath(); ctx.arc(1750, 320, 92, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(1712, 390, 76, 150);
        ctx.fillStyle = '#fdf6e6'; ctx.beginPath(); ctx.arc(1750, 320, 72, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#23282a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1750, 268); ctx.lineTo(1750, 320); ctx.lineTo(1788, 338); ctx.stroke();
        ctx.fillStyle = '#e8b84a'; ctx.beginPath(); ctx.arc(1750, 495, 22, 0, Math.PI * 2); ctx.fill();
    });
    wall.position.set(0, 1.5, 0.005);
    g.add(wall);

    // 磁磚吧台與刨冰機
    part(g, new THREE.BoxGeometry(2.2, 0.85, 0.42), mint, 0.9, 0.425, 0.25);
    part(g, new THREE.BoxGeometry(2.3, 0.05, 0.5), mat(0xd8d2c4, 0.6), 0.9, 0.875, 0.25);
    part(g, new THREE.BoxGeometry(0.34, 0.06, 0.3), red, 0.25, 0.93, 0.25);
    [-0.13, 0.13].forEach(dx => part(g, new THREE.BoxGeometry(0.05, 0.5, 0.08), red, 0.25 + dx, 1.19, 0.2));
    part(g, new THREE.BoxGeometry(0.34, 0.1, 0.16), red, 0.25, 1.47, 0.22);
    part(g, new THREE.BoxGeometry(0.15, 0.14, 0.15), glass, 0.25, 1.2, 0.26);
    part(g, new THREE.TorusGeometry(0.14, 0.014, 8, 28), iron, 0.46, 1.47, 0.24).rotation.y = Math.PI / 2;
    part(g, new THREE.ConeGeometry(0.11, 0.14, 20), mat(0xffffff, 0.9), 0.25, 1.02, 0.28);
    [0.75, 1.15, 1.55, 1.9].forEach((x, i) => {   // 醃漬罐
        const c = [0x8a9a4a, 0xf2b134, 0xb0322c, 0x7a5226][i];
        part(g, cyl(0.14, 0.14, 0.34, 24), glass, x, 1.07, 0.24);
        part(g, cyl(0.12, 0.12, 0.22, 20), mat(c, 0.3, { transparent: true, opacity: 0.85 }), x, 1.015, 0.24);
        part(g, cyl(0.1, 0.1, 0.05, 20), red, x, 1.265, 0.24);
    });

    // 圓桌與板凳
    part(g, cyl(0.3, 0.3, 0.04, 32), mat(0xf4efe2, 0.4), -1.25, 0.72, 0.42);
    part(g, cyl(0.025, 0.025, 0.7), chrome, -1.25, 0.36, 0.42);
    part(g, cyl(0.18, 0.2, 0.03, 24), iron, -1.25, 0.015, 0.42);
    part(g, cyl(0.09, 0.06, 0.07, 20), glass, -1.33, 0.775, 0.42);
    part(g, ball(0.075), mat(0xf7f4ee, 0.9), -1.33, 0.82, 0.42);
    part(g, ball(0.03), mat(0xf2b134, 0.5), -1.31, 0.9, 0.44);
    [-1.72, -0.78].forEach(x => {
        part(g, cyl(0.14, 0.14, 0.04, 24), red, x, 0.45, 0.4);
        [-0.07, 0.07].forEach(dx => [-0.07, 0.07].forEach(dz => part(g, cyl(0.014, 0.014, 0.43), chrome, x + dx, 0.215, 0.4 + dz)));
    });

    // 送貨鐵馬（後座載木箱與醬油瓶）
    [-2.75, -2.0].forEach(x => {
        part(g, new THREE.TorusGeometry(0.27, 0.022, 8, 36), iron, x, 0.3, 0.16);
        for (let k = 0; k < 4; k++) part(g, new THREE.BoxGeometry(0.52, 0.006, 0.006), chrome, x, 0.3, 0.16).rotation.z = k * Math.PI / 4;
    });
    const bar = (x1, y1, x2, y2) => { part(g, cyl(0.016, 0.016, Math.hypot(x2 - x1, y2 - y1)), iron, (x1 + x2) / 2, (y1 + y2) / 2, 0.16).rotation.z = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2; };
    bar(-2.75, 0.3, -2.45, 0.66); bar(-2.45, 0.66, -2.12, 0.66); bar(-2.12, 0.66, -2.36, 0.3); bar(-2.36, 0.3, -2.75, 0.3); bar(-2.36, 0.3, -2.45, 0.66); bar(-2.0, 0.3, -2.14, 0.86);
    part(g, new THREE.BoxGeometry(0.17, 0.04, 0.08), mat(0x5b3a22, 0.7), -2.47, 0.71, 0.16);
    part(g, new THREE.BoxGeometry(0.04, 0.025, 0.3), iron, -2.14, 0.87, 0.16);
    part(g, new THREE.BoxGeometry(0.4, 0.2, 0.28), wood, -2.77, 0.7, 0.16);
    [-0.12, 0, 0.12].forEach(dx => {
        part(g, cyl(0.04, 0.04, 0.2, 14), mat(0x2b140a, 0.2), -2.77 + dx, 0.89, 0.16);
        part(g, cyl(0.016, 0.026, 0.09), mat(0x2b140a, 0.2), -2.77 + dx, 1.03, 0.16);
    });

    mountGroupOnWall(g, rawNodes.A_TR, rawNodes.B_TL, 1, 0, 0.02);
    registerInteractive(g, '清涼冰果室', 'B 區｜古早味街景',
        '手搖刨冰機、醃梅與醃鳳梨罐、圓桌板凳和送貨鐵馬。盛產的果物用鹽和糖漬起來，就是夏天冰品的配料。');
    addObstacle(g.position.x + 0.3, g.position.z, 0.65, 6.0);
})();
