"use strict";
// C4-2、C5、C6 圍出的廳：中式長圓餐桌，台灣與世界發酵料理

const FEAST = [
    ['老菜脯雞湯', '台灣', 'soup', 0xc99a4a], ['酸菜白肉鍋', '台灣', 'soup', 0xd9d08a], ['蔭油滷肉', '台灣', 'meat', 0x5a2410],
    ['樹子蒸魚', '台灣', 'fish', 0xc9b27a], ['臭豆腐', '台灣', 'tofu', 0xc99a45], ['豆腐乳空心菜', '台灣', 'greens', 0x4f7a2e],
    ['紅糟肉', '台灣', 'meat', 0x9d2f2a], ['鳳梨豆醬苦瓜', '台灣', 'bitter', 0xb9cf8a], ['辛奇', '韓國', 'chili', 0xc0392b],
    ['味噌湯', '日本', 'soup', 0xc98f46], ['納豆飯', '日本', 'beans', 0xb07a35], ['天貝', '印尼', 'tofu', 0xd9b978],
    ['德國酸菜香腸', '德國', 'sausage', 0xa85a3a], ['乳酪盤', '法國', 'cheese', 0xf3e3a0], ['酸麵包', '美國', 'bread', 0xb9772f],
    ['蔬菜優格', '土耳其', 'soup', 0xfbfaf5]
];

function feastDish(i) {
    const [, , kind, color] = FEAST[i];
    const d = new THREE.Group();
    const porcelain = mat(0xf7f4ee, 0.25), rim = mat(i % 2 ? THEME.teal : THEME.brick, 0.3);
    const food = mat(color, 0.35);
    if (kind === 'soup') {
        part(d, cyl(0.17, 0.11, 0.1, 32), porcelain, 0, 0.05, 0);
        part(d, cyl(0.155, 0.155, 0.008, 32), food, 0, 0.102, 0);
        for (let k = 0; k < 5; k++) part(d, ball(0.035), mat(k % 2 ? 0x5c8a3a : 0xf1dcc7, 0.4), Math.cos(k * 1.3) * 0.08, 0.108, Math.sin(k * 1.3) * 0.08).scale.y = 0.5;
    } else {
        part(d, cyl(0.19, 0.13, 0.03, 32), porcelain, 0, 0.015, 0);
        if (kind === 'meat' || kind === 'tofu') for (let k = 0; k < 5; k++) part(d, new THREE.BoxGeometry(0.08, 0.055, 0.07), food, Math.cos(k * 1.26) * 0.075, 0.062, Math.sin(k * 1.26) * 0.075).rotation.y = k;
        else if (kind === 'fish') { part(d, ball(0.055), food, -0.01, 0.065, 0).scale.set(2.3, 0.55, 0.9); part(d, new THREE.ConeGeometry(0.045, 0.08, 3), food, 0.15, 0.055, 0).rotation.z = Math.PI / 2; }
        else if (kind === 'sausage') [-0.05, 0.05].forEach(z => part(d, cyl(0.028, 0.028, 0.22), food, 0, 0.065, z).rotation.z = Math.PI / 2);
        else if (kind === 'cheese') [0, 1, 2].forEach(k => part(d, new THREE.CylinderGeometry(0.07, 0.07, 0.045, 3), food, Math.cos(k * 2.1) * 0.07, 0.055, Math.sin(k * 2.1) * 0.07));
        else if (kind === 'bread') part(d, ball(0.11), food, 0, 0.08, 0).scale.set(1.25, 0.65, 1);
        else for (let k = 0; k < 14; k++) part(d, ball(0.033), food, Math.cos(k * 2.4) * 0.028 * Math.sqrt(k), 0.05 + (k % 3) * 0.012, Math.sin(k * 2.4) * 0.028 * Math.sqrt(k)).scale.set(1.3, 0.6, 1);
    }
    part(d, new THREE.TorusGeometry(kind === 'soup' ? 0.168 : 0.182, 0.008, 6, 32), rim, 0, kind === 'soup' ? 0.1 : 0.03, 0).rotation.x = Math.PI / 2;
    return d;
}

(function buildLongTable() {
    const [tx, tz] = toWorld([34.7, 21.6]);
    const g = new THREE.Group();
    g.position.set(tx, 0, tz);
    const rose = mat(0x6e3320, 0.35), roseDark = mat(0x4a2014, 0.5);
    const HL = 1.35, R = 0.95;   // 直線段半長、兩端半徑

    // 長圓桌面
    part(g, new THREE.BoxGeometry(R * 2, 0.07, HL * 2), rose, 0, 0.76, 0);
    [-HL, HL].forEach(z => part(g, cyl(R, R, 0.069, 48), rose, 0, 0.76, z));
    [-HL, HL].forEach(z => { part(g, cyl(0.17, 0.3, 0.72, 16), roseDark, 0, 0.36, z); });
    part(g, new THREE.BoxGeometry(0.5, 0.008, HL * 2.4), mat(THEME.brick, 0.9), 0, 0.8, 0);

    FEAST.forEach((f, i) => {
        // 中央一列 6 道、外圈 10 道
        let x, z;
        if (i < 6) { x = 0; z = -1.55 + i * 0.62; }
        else { const k = i - 6; x = k % 2 ? 0.45 : -0.45; z = -1.4 + Math.floor(k / 2) * 0.7; }
        const d = feastDish(i);
        d.position.set(x, 0.805, z);
        g.add(d);
        const tag = flatPanel(0.3, 0.09, 300, 90, ctx => {
            ctx.fillStyle = '#fef6f1'; ctx.fillRect(0, 0, 300, 90);
            ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
            ctx.font = `700 34px ${FONT_SERIF}`; ctx.fillText(f[0], 150, 40, 290);
            ctx.fillStyle = THEME.brick; ctx.font = `500 26px ${FONT_SANS}`; ctx.fillText(f[1], 150, 76);
        });
        tag.rotation.x = -Math.PI / 2;
        tag.position.set(x, 0.815, z + 0.24);
        g.add(tag);
        d.traverse(ch => {
            if (ch.isMesh) {
                ch.userData.exhibitInfo = { title: f[0], zone: `發酵料理｜${f[1]}`, desc: `${f[1]}的發酵滋味，和整桌料理一起上菜。` };
                interactiveMeshes.push(ch);
            }
        });
    });

    // 座位：餐椅與碗筷
    const seats = [];
    [-1.2, -0.4, 0.4, 1.2].forEach(z => seats.push([R + 0.34, z, -Math.PI / 2], [-R - 0.34, z, Math.PI / 2]));
    seats.push([0, HL + R + 0.3, Math.PI], [0, -HL - R - 0.3, 0]);
    seats.forEach(([x, z, rot]) => {
        const chair = new THREE.Group();   // 椅子正面朝 +z
        part(chair, new THREE.BoxGeometry(0.44, 0.05, 0.42), rose, 0, 0.46, 0);
        [-0.18, 0.18].forEach(dx => [-0.17, 0.17].forEach(dz => part(chair, new THREE.BoxGeometry(0.045, 0.44, 0.045), roseDark, dx, 0.22, dz)));
        [-0.18, 0.18].forEach(dx => part(chair, new THREE.BoxGeometry(0.045, 0.55, 0.045), roseDark, dx, 0.74, -0.18));
        part(chair, new THREE.BoxGeometry(0.44, 0.08, 0.045), rose, 0, 0.99, -0.18);
        part(chair, new THREE.BoxGeometry(0.11, 0.45, 0.025), rose, 0, 0.73, -0.18);
        chair.position.set(x, 0, z);
        chair.rotation.y = rot;
        g.add(chair);

        const set = new THREE.Group();
        part(set, cyl(0.065, 0.035, 0.055, 24), mat(0xf7f4ee, 0.25), 0, 0.03, 0);
        part(set, new THREE.TorusGeometry(0.064, 0.005, 6, 24), mat(THEME.teal, 0.3), 0, 0.056, 0).rotation.x = Math.PI / 2;
        [0.1, 0.125].forEach(dx => part(set, cyl(0.005, 0.004, 0.23), roseDark, dx, 0.008, 0).rotation.x = Math.PI / 2);
        part(set, cyl(0.028, 0.022, 0.06), mat(THEME.brick, 0.3), -0.11, 0.03, -0.03);
        set.position.set(x - Math.sin(rot) * -0.55, 0.8, z + Math.cos(rot) * 0.55);
        set.rotation.y = rot + Math.PI;
        g.add(set);
    });

    scene.add(g);
    addObstacle(tx, tz, (R + 0.55) * 2, (HL + R + 0.5) * 2);
})();
