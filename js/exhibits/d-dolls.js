"use strict";
// D 區娃娃：直接販售牆、拍照展示島、盲盒販售區、動線箭頭（照片資料在 d-doll-art.js）

const DOLL_SALE = [
    ['EX1', '釀造小師傅', 480], ['EX2', '米麴菌寶寶', 420], ['EX3', '香菇兄弟（2 入）', 560], ['EX4', '氣泡水母菌', 450], ['EX5', '米粒寶寶', 390],
    ['EX6', '乳酸菌雙胞胎', 620], ['EX7', '酵母麵包師', 480], ['EX8', '釀造四寶組', 680], ['EX9', '豆腐乳爺爺', 450], ['EX11', '酸菜兄弟', 580],
    ['EX15', '麻糬菌球堆', 650], ['EX17', '白菜↔泡菜翻面娃娃', 520], ['EX24', '釀造瓶三兄弟', 690]
];
const BLIND_SERIES = [['cabbage', '高麗菜'], ['pineapple', '鳳梨'], ['shallot', '紅蔥'], ['onion', '洋蔥'], ['carrot', '紅蘿蔔'], ['tofu', '豆腐']];
const BLIND_SECRET = ['EX16', '隱藏版・孢子吊飾'];
const BLIND_PRICE = 320;

const dollTextures = {};
function makeDoll(id, maxW, maxH) {
    const art = DOLL_ART[id];
    let w = maxW, h = w / art.ar;
    if (h > maxH) { h = maxH; w = h * art.ar; }
    if (!dollTextures[id]) dollTextures[id] = new THREE.TextureLoader().load(art.src);
    const geo = new THREE.PlaneGeometry(w, h, art.nx, art.ny);
    const pos = geo.attributes && geo.attributes.position;
    const depth = Math.min(w, h) * 0.26;
    if (pos && pos.setZ) for (let i = 0; i < pos.count; i++) pos.setZ(i, Number(art.z[i]) / 9 * depth);
    const skin = color => new THREE.MeshBasicMaterial({ map: dollTextures[id], color, alphaTest: 0.5, side: THREE.DoubleSide });
    const g = new THREE.Group();
    const front = new THREE.Mesh(geo, skin(0xffffff));
    const back = new THREE.Mesh(geo, skin(0xd9d0c8));
    front.position.y = back.position.y = h / 2;
    back.scale.z = -1;
    g.add(front, back);
    return g;
}

function dollClickable(obj, title, zone, desc, click) {
    obj.traverse(m => {
        if (m.isMesh) {
            m.userData.exhibitInfo = { title, zone, desc, onClickCallback: click };
            interactiveMeshes.push(m);
        }
    });
}

function priceTag(w, name, price) {
    return flatPanel(w, 0.13, 520, Math.round(520 * 0.13 / w), (ctx, cw, ch) => {
        ctx.fillStyle = '#fef6f1'; ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
        ctx.font = `700 ${Math.round(ch * 0.46)}px ${FONT_SANS}`; ctx.fillText(name, cw / 2, ch * 0.48, cw - 16);
        ctx.fillStyle = THEME.brick; ctx.font = `600 ${Math.round(ch * 0.36)}px ${FONT_SANS}`; ctx.fillText(`NT$ ${price}`, cw / 2, ch * 0.9);
    });
}

// ---- 盲盒抽抽樂 ----
const blindOwned = new Set();
// 結帳後依購買盒數一盒一盒拆
window.openBlindBoxes = function (count) {
    const secret = Math.random() < 1 / 12;
    const [id, name] = secret ? BLIND_SECRET : BLIND_SERIES[Math.floor(Math.random() * BLIND_SERIES.length)];
    blindOwned.add(id);
    const left = count - 1;
    const modal = openModal(`<small>發酵菜園盲盒</small><h3>拆盒中…</h3><div class="kn-blind shake">？</div>`);
    const box = modal.querySelector('.kn-box');
    setTimeout(() => {
        if (!box) return;
        box.innerHTML = `<small>${secret ? '恭喜抽中隱藏版！' : '你抽到了'}</small><h3>${name}</h3><img class="kn-doll" alt="${name}" src="${DOLL_ART[id].src}">
            <p>已收集 ${blindOwned.size} / 7 款（含隱藏版）</p><button data-a="next">${left ? `拆下一盒（還有 ${left} 盒）` : '收起'}</button>`;
    }, 900);
    modal.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (a !== 'next') return;
        modal.remove();
        if (left) window.openBlindBoxes(left);
    };
};

(function buildDollShop() {
    const wood = mat(0xc89a6a, 0.7), woodDark = mat(0x6e4324, 0.7);
    const place = (g, plan, rotY = 0) => { const [x, z] = toWorld(plan); g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g); };
    const block = (plan, w, d) => { const [x, z] = toWorld(plan); addObstacle(x, z, w, d); };

    // 1. 直接販售牆（北牆右段）：5 欄 × 3 層
    const wall = new THREE.Group();
    part(wall, new THREE.BoxGeometry(5.8, 2.4, 0.04), mat(0xfbe3d4, 0.9), 0, 1.45, 0.02);
    [0.5, 1.13, 1.76].forEach(y => part(wall, new THREE.BoxGeometry(5.8, 0.045, 0.46), wood, 0, y, 0.25));
    [-2.92, 2.92].forEach(x => part(wall, new THREE.BoxGeometry(0.05, 2.65, 0.46), woodDark, x, 1.325, 0.25));
    part(wall, new THREE.BoxGeometry(5.8, 0.46, 0.44), woodDark, 0, 0.24, 0.24);
    const sign = flatPanel(3.4, 0.4, 1020, 120, ctx => {
        ctx.fillStyle = THEME.brick; ctx.fillRect(0, 0, 1020, 120);
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
        ctx.font = `700 60px ${FONT_SERIF}`; ctx.fillText('發酵夥伴｜娃娃直接販售', 510, 82);
    });
    sign.position.set(0, 2.9, 0.06);
    wall.add(sign);
    DOLL_SALE.forEach(([id, name, price], i) => {
        const x = -2.3 + (i % 5) * 1.15, y = [1.785, 1.155, 0.525][Math.floor(i / 5)];
        const doll = makeDoll(id, 0.86, 0.46);
        doll.position.set(x, y, 0.27);
        dollClickable(doll, name, 'D 區｜娃娃直接販售', `NT$ ${price}。點一下放進購物車。`, () => window.addToCart(name, price));
        wall.add(doll);
        const tag = priceTag(0.62, name, price);
        tag.position.set(x, y - 0.09, 0.49);
        wall.add(tag);
    });
    // 剩下兩格放提袋
    [[1.15, 0.525], [2.3, 0.525]].forEach(([x, y]) => {
        part(wall, new THREE.BoxGeometry(0.42, 0.34, 0.2), mat(THEME.peach, 0.8), x, y + 0.17, 0.27);
        part(wall, new THREE.TorusGeometry(0.1, 0.012, 8, 24), woodDark, x, y + 0.36, 0.27);
    });
    place(wall, [47.9, 2.66]);
    block([47.9, 2.75], 5.9, 0.6);

    // 2. 拍照展示島：放大版娃娃
    const island = new THREE.Group();
    part(island, cyl(0.85, 0.9, 0.5, 40), wood, 0, 0.25, 0);
    part(island, cyl(0.45, 0.5, 0.3, 32), mat(THEME.peach, 0.8), 0, 0.65, 0);
    [['EX2', 0], ['EX5', 1], ['EX9', 2], ['EX7', 3]].forEach(([id, k]) => {
        const a = k * Math.PI / 2;
        const doll = makeDoll(id, 0.55, 0.55);
        doll.position.set(Math.sin(a) * 0.62, 0.5, Math.cos(a) * 0.62);
        doll.rotation.y = a;
        const info = DOLL_SALE.find(d => d[0] === id);
        dollClickable(doll, info[1], 'D 區｜拍照展示島', `NT$ ${info[2]}。點一下放進購物車。`, () => window.addToCart(info[1], info[2]));
        island.add(doll);
    });
    const top = makeDoll('EX1', 0.6, 0.66);
    top.position.set(0, 0.8, 0);
    dollClickable(top, '釀造小師傅', 'D 區｜拍照展示島', '店長推薦，點一下放進購物車。', () => window.addToCart('釀造小師傅', 480));
    island.add(top);
    place(island, [46.6, 7.3]);
    block([46.6, 7.3], 1.8, 1.8);

    // 3. 盲盒販售區（東牆）：上層展示款式，下層整排盲盒。原點在牆面，正面朝 +z
    const blind = new THREE.Group();
    part(blind, new THREE.BoxGeometry(3.5, 2.55, 0.04), mat(THEME.teal, 0.8), 0, 1.33, 0.02);
    [0.55, 0.93, 1.55].forEach(y => part(blind, new THREE.BoxGeometry(3.5, 0.04, 0.42), wood, 0, y, 0.23));
    part(blind, new THREE.BoxGeometry(3.5, 0.52, 0.4), woodDark, 0, 0.27, 0.22);
    const poster = flatPanel(3.3, 0.45, 1320, 180, ctx => {
        ctx.fillStyle = '#fef6f1'; ctx.fillRect(0, 0, 1320, 180);
        ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
        ctx.font = `900 68px ${FONT_SERIF}`; ctx.fillText('發酵菜園 盲盒', 660, 84);
        ctx.fillStyle = THEME.brick; ctx.font = `600 38px ${FONT_SANS}`; ctx.fillText(`全 6 款＋隱藏版　每盒 NT$ ${BLIND_PRICE}　點盒子放進購物車，結帳後拆`, 660, 145);
    });
    poster.position.set(0, 2.3, 0.06);
    blind.add(poster);
    const draw = () => window.addToCart('發酵菜園盲盒', BLIND_PRICE, 'blind');
    BLIND_SERIES.forEach(([id, name], i) => {
        const x = -1.45 + i * 0.49;
        const doll = makeDoll(id, 0.4, 0.42);
        doll.position.set(x, 1.57, 0.23);
        dollClickable(doll, `盲盒款式：${name}`, 'D 區｜盲盒販售', `點下面的盒子放進購物車，每盒 NT$ ${BLIND_PRICE}。`);
        blind.add(doll);
    });
    const boxArt = canvasTexture(200, 240, ctx => {
        ctx.fillStyle = THEME.peach; ctx.fillRect(0, 0, 200, 240);
        ctx.fillStyle = THEME.brick; ctx.fillRect(0, 0, 200, 46);
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
        ctx.font = `700 28px ${FONT_SERIF}`; ctx.fillText('發酵菜園', 100, 34);
        ctx.fillStyle = THEME.teal; ctx.font = `900 130px ${FONT_SERIF}`; ctx.fillText('？', 100, 185);
    });
    [0.57, 0.95].forEach((y, row) => {
        for (let i = 0; i < 9; i++) {
            const face = new THREE.MeshBasicMaterial({ map: boxArt });
            const side = mat(row ? THEME.orange : THEME.brick, 0.6);
            const box = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.32, 0.22), [side, side, side, side, face, side]);
            box.position.set(-1.52 + i * 0.38, y + 0.16, 0.27);
            dollClickable(box, '發酵菜園盲盒', 'D 區｜盲盒販售', `NT$ ${BLIND_PRICE}，結帳後拆開才知道是哪一款。`, draw);
            blind.add(box);
        }
    });
    place(blind, [51.5, 10.0], -Math.PI / 2);
    block([51.25, 10.0], 0.55, 3.6);

    // 盲盒抽抽機（島狀）
    const machine = new THREE.Group();
    [-0.42, 0.42].forEach((x, i) => {
        part(machine, new THREE.BoxGeometry(0.72, 0.8, 0.62), mat(i ? THEME.orange : THEME.teal, 0.5), x, 0.4, 0);
        part(machine, new THREE.BoxGeometry(0.68, 0.62, 0.58), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false }), x, 1.11, 0);
        part(machine, new THREE.BoxGeometry(0.72, 0.16, 0.62), mat(THEME.brick, 0.5), x, 1.5, 0);
        for (let k = 0; k < 14; k++) part(machine, ball(0.08), mat([THEME.peach, THEME.teal, THEME.orange, 0xf7f1ec][k % 4], 0.35), x + ((k % 4) - 1.5) * 0.14, 0.89 + Math.floor(k / 4) * 0.11, ((k * 7) % 3 - 1) * 0.15);
        [-0.32, 0.32].forEach(z => part(machine, cyl(0.07, 0.07, 0.05, 20), mat(0xc9a24e, 0.3, { metalness: 0.8 }), x, 0.55, z).rotation.x = Math.PI / 2);
    });
    dollClickable(machine, '盲盒抽抽機', 'D 區｜盲盒販售', `拿一盒放進購物車，NT$ ${BLIND_PRICE}。`, draw);
    place(machine, [46.6, 11.0]);
    block([46.6, 11.0], 1.65, 0.75);

    // 4. 地面動線箭頭：西側入口 → 背牆 → 娃娃牆 → 盲盒 → 結帳 → 南側出口
    const route = [[39.6, 12.4], [40.3, 12.0], [40.3, 4.4], [49.3, 4.4], [49.3, 11.2], [47.9, 12.4], [47.9, 14.0], [44.6, 15.3]];
    const arrow = canvasTexture(128, 128, ctx => {
        ctx.fillStyle = THEME.teal;
        ctx.beginPath(); ctx.moveTo(64, 14); ctx.lineTo(110, 72); ctx.lineTo(82, 72); ctx.lineTo(82, 114); ctx.lineTo(46, 114); ctx.lineTo(46, 72); ctx.lineTo(18, 72); ctx.fill();
    });
    for (let s = 0; s < route.length - 1; s++) {
        const [a, b] = [toWorld(route[s]), toWorld(route[s + 1])];
        const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
        const n = Math.max(1, Math.floor(len / 1.3));
        for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n;
            const holder = new THREE.Group();
            holder.position.set(a[0] + dx * t, 0.022, a[1] + dz * t);
            holder.rotation.y = Math.atan2(-dx, -dz);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshBasicMaterial({ map: arrow, transparent: true, depthWrite: false }));
            m.rotation.x = -Math.PI / 2;
            holder.add(m);
            scene.add(holder);
        }
    }
})();
