"use strict";

// 4.4 A1 米白主牆：二十四節氣與盛產蔬果・開門見酵互動壁龕牆（向展廳內側打開）
const a1CabinetDoors = [];
let a1AllOpen = false;

// 節氣食材名稱 → 立體造型
const A1_PRODUCE_KINDS = [
    ['高麗菜', 'cabbage'], ['結球甘藍', 'cabbage'], ['包心白菜', 'cabbage'], ['大芥菜', 'mustard'], ['芥', 'mustard'],
    ['筍', 'bamboo'], ['青梅', 'plum'], ['黃熟青梅', 'mango'], ['韭', 'mustard'], ['嫩薑', 'ginger'], ['老薑', 'ginger'],
    ['桑椹', 'mulberry'], ['春茶', 'mustard'], ['鳳梨', 'pineapple'], ['紅蔥頭', 'onion'], ['芒果', 'mango'],
    ['小黃瓜', 'gourd'], ['破布子', 'cordia'], ['黑豆', 'beans'], ['黃豆', 'cordia'], ['冬瓜', 'melon'], ['紅麴米', 'redrice'],
    ['龍眼', 'longan'], ['辣椒', 'chili'], ['朝天椒', 'chili'], ['文旦', 'pomelo'], ['百香果', 'passion'], ['蒜', 'garlic'],
    ['米麴', 'rice'], ['糯米', 'rice'], ['甜柿', 'persimmon'], ['洛神', 'flower'], ['芋頭', 'taro'], ['地瓜', 'potato'],
    ['白蘿蔔', 'radish'], ['紅蘿蔔', 'carrot'], ['蘿蔔乾', 'radish'], ['豆腐', 'tofu'], ['豬', 'pork'], ['高粱', 'redrice']
];

(function buildA1_SolarCabinet() {
    const wallGroup = new THREE.Group();
    const cols = 12, rows = 2, doorW = 0.84, doorH = 0.5, gapX = 0.16, gapY = 0.1, depth = 0.3;   // 2 排 × 12 格
    const boardW = cols * (doorW + gapX) + gapX;
    const startX = -((cols - 1) * (doorW + gapX)) / 2, startY = 1.6;   // 上排中心 1.6m、下排 1.0m，站著就能操作
    const bottom = startY - doorH / 2 - (rows - 1) * (doorH + gapY) - gapY, boardH = startY + doorH / 2 + gapY - bottom;
    const boardMat = mat(0xd5d8d9, 0.8);
    const seasonColor = { spring: THEME.teal, summer: THEME.orange, autumn: THEME.brick, winter: THEME.grey };

    // 櫃體由隔板組成，讓壁龕有真正的深度
    part(wallGroup, new THREE.BoxGeometry(boardW, boardH, 0.02), boardMat, 0, bottom + boardH / 2, 0.01);
    for (let c = 0; c <= cols; c++) part(wallGroup, new THREE.BoxGeometry(gapX, boardH, depth), boardMat, startX - (doorW + gapX) / 2 + c * (doorW + gapX), bottom + boardH / 2, depth / 2);
    for (let r = 0; r <= rows; r++) {
        const y = startY + (doorH + gapY) / 2 - r * (doorH + gapY);
        part(wallGroup, new THREE.BoxGeometry(boardW, gapY, depth - 0.004), boardMat, 0, y, depth / 2);
    }
    part(wallGroup, new THREE.BoxGeometry(boardW, bottom, depth - 0.06), mat(0x6e4324, 0.7), 0, bottom / 2, (depth - 0.06) / 2);   // 食櫥底座
    const title = flatPanel(3.2, 0.3, 1024, 96, ctx => {
        ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
        ctx.font = `700 54px ${FONT_SERIF}`;
        ctx.fillText('節 氣 食 櫥 ｜ 二 十 四 節 氣', 512, 66);
    }, { transparent: true });
    title.position.set(0, 2.2, 0.03);
    wallGroup.add(title);

    SOLAR_TERMS_24.forEach((item, idx) => {
        const col = idx % cols, row = Math.floor(idx / cols);
        const cell = new THREE.Group();
        cell.position.set(startX + col * (doorW + gapX), startY - row * (doorH + gapY), 0);

        // 壁龕內：當季食材與一甕熟成的發酵食
        part(cell, new THREE.PlaneGeometry(doorW, doorH), mat(seasonColor[item.season], 0.9), 0, 0, 0.025);
        const kinds = [];
        item.produce.split(/[・、]/).forEach(name => {
            const hit = A1_PRODUCE_KINDS.filter(([k]) => name.includes(k)).sort((x, y) => y[0].length - x[0].length)[0];
            if (hit) kinds.push(hit[1]);
        });
        kinds.slice(0, 2).forEach((kind, i) => {
            const p = createProduce(kind);
            p.position.set(i ? 0.02 : -0.22, -0.13, i ? 0.2 : 0.14);
            cell.add(p);
        });
        const jar = createFermentationJar(0.09, 0.19, true);
        jar.position.set(0.25, -doorH / 2 + 0.01, 0.15);
        cell.add(jar);
        const tag = flatPanel(0.76, 0.11, 512, 76, ctx => {
            ctx.fillStyle = THEME.paper; ctx.fillRect(0, 0, 512, 76);
            ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
            ctx.font = `600 36px ${FONT_SERIF}`;
            ctx.fillText(item.ferment, 256, 50, 490);
        });
        tag.position.set(0, 0.17, 0.04);
        cell.add(tag);

        // 白色小門：左側鉸鏈，右側圓形指扣孔
        const pivot = new THREE.Group();
        pivot.position.set(-doorW / 2, 0, depth);
        const face = canvasTexture(500, 300, ctx => {
            ctx.fillStyle = '#feeee4'; ctx.fillRect(0, 0, 500, 300);
            ctx.fillStyle = THEME.ink;
            ctx.font = `700 92px ${FONT_SERIF}`;
            ctx.fillText(item.term, 36, 116);
            ctx.fillStyle = seasonColor[item.season];
            ctx.fillRect(38, 142, 60, 7);
            ctx.fillStyle = THEME.ink;
            ctx.font = `500 34px ${FONT_SANS}`;
            ctx.fillText(item.date, 38, 196);
            ctx.font = `400 30px ${FONT_SANS}`;
            ctx.fillText(item.produce, 38, 256, 420);
            ctx.fillStyle = '#292c2d';
            ctx.beginPath(); ctx.arc(452, 150, 20, 0, Math.PI * 2); ctx.fill();
        });
        const edge = mat(0xfcdcca, 0.7);
        const door = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.01, doorH - 0.01, 0.025),
            [edge, edge, edge, edge, mat(0xffffff, 0.7, { map: face }), edge]);
        door.position.set(doorW / 2, 0, 0);
        door.castShadow = true;
        pivot.add(door);
        cell.add(pivot);

        const record = { pivot, angle: 0, target: 0, isOpen: false, item };
        a1CabinetDoors.push(record);
        const toggle = () => {
            record.isOpen = !record.isOpen;
            record.target = record.isOpen ? -Math.PI * 0.62 : 0;
        };
        cell.traverse(ch => {
            if (ch.isMesh) {
                ch.userData.exhibitInfo = {
                    title: `${item.term}（${item.date}）・${item.ferment}`,
                    zone: "A 區｜節氣食櫥",
                    desc: `當季盛產${item.produce}。${item.desc}`,
                    onClickCallback: toggle
                };
                interactiveMeshes.push(ch);
            }
        });
        wallGroup.add(cell);
    });

    mountGroupOnWall(wallGroup, rawNodes.A_BL, rawNodes.A_TL, 1, 0.45, 0.02);   // 往內移，讓出 A1／A3 角落給蓋章台
    scene.add(wallGroup);
})();

window.testToggleA1Doors = function () {
    a1AllOpen = !a1AllOpen;
    a1CabinetDoors.forEach((d, i) => {
        d.isOpen = a1AllOpen;
        d.target = a1AllOpen ? -Math.PI * 0.62 : 0;
    });
    const badge = document.getElementById('a1-door-badge');
    if (badge) badge.textContent = a1AllOpen ? '已全開' : '已關上';
    focusWallView('A1');
    showExhibitInfo("節氣食櫥", "A 區｜入口＆節氣", "二十四個節氣，二十四種盛產與它們的保存滋味。");
};


// ---- 每一格畫面的動畫 ----
onFrame((dt, timeSec) => {
// 1. A1 節氣小門平滑開合
a1CabinetDoors.forEach(d => {
    d.angle += (d.target - d.angle) * 0.15;
    d.pivot.rotation.y = d.angle;
});
});
