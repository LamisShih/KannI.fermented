"use strict";
// B3：白色展牆上的立體培養皿（上排看菌落、下排摸菌絲）
const B3_MICROBES = [
    { name: "米麴菌", sci: "Aspergillus oryzae", food: "醬油・味噌・鹽麴", color: "#db8e57", base: "#fcd0b7", desc: "分解豆穀的蛋白質與澱粉，帶來甘醇鮮味。觸感蓬鬆如細雪。",
      temp: "30～35°C", ph: "約 5～6", eat: "蒸熟的米、麥、黃豆（澱粉與蛋白質）", air: "需要空氣，喜歡潮濕" },
    { name: "植物乳桿菌", sci: "Lactobacillus plantarum", food: "泡菜・酸白菜", color: "#fde7db", base: "#70cfd9", desc: "產生乳酸抑制雜菌，帶來爽脆酸香。觸感微潤滑順。",
      temp: "30～37°C", ph: "約 5.5～6.5，很耐酸", eat: "蔬菜裡的醣分", air: "少氧也能活，耐鹽" },
    { name: "釀酒酵母菌", sci: "Saccharomyces cerevisiae", food: "酒釀・小米酒・老麵", color: "#fde4d6", base: "#db905a", desc: "把糖轉為酒香與氣泡。觸感綿密細緻。",
      temp: "25～30°C", ph: "約 4～6", eat: "葡萄糖、蔗糖、麥芽糖", air: "有氧時繁殖，缺氧時產酒精" },
    { name: "巴氏醋酸菌", sci: "Acetobacter pasteurianus", food: "果醋・康普茶", color: "#fcd4be", base: "#aa5f45", desc: "把酒精轉為柔和的有機酸。菌膜觸感 Q 彈柔韌。",
      temp: "28～30°C", ph: "約 4～6", eat: "酒精（乙醇）", air: "一定要有空氣" },
    { name: "雅致放射毛黴", sci: "Actinomucor elegans", food: "豆腐乳", color: "#ffffff", base: "#dfb298", desc: "在豆腐坯上長出雪白長菌絲。觸感如天鵝絨。",
      temp: "25～28°C", ph: "約 5.5～6.5", eat: "豆腐裡的蛋白質與油脂", air: "需要空氣與高濕度" }
];

const b3Dishes = [];

function drawB3Colony(d) {
    const ctx = d.ctx, m = d.m;
    ctx.fillStyle = m.base;
    ctx.fillRect(0, 0, 512, 512);
    d.seeds.forEach(([x, y, r, k]) => {
        const rr = r * d.growth;
        ctx.strokeStyle = m.color;
        ctx.lineWidth = 2;
        for (let i = 0; i < 46; i++) {
            const a = i * 0.137 * Math.PI * 2 + k;
            const len = rr * (0.7 + ((i * 7) % 10) / 20);
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.quadraticCurveTo(x + Math.cos(a + 0.4) * len * 0.6, y + Math.sin(a + 0.4) * len * 0.6, x + Math.cos(a) * len, y + Math.sin(a) * len);
            ctx.stroke();
        }
        ctx.fillStyle = m.color;
        ctx.beginPath(); ctx.arc(x, y, rr * 0.35, 0, Math.PI * 2); ctx.fill();
    });
    d.tex.needsUpdate = true;
}

function spawnB3Mycelium(uv, microbeIdx = null) {
    const d = b3Dishes[microbeIdx !== null ? microbeIdx : Math.floor(Math.random() * b3Dishes.length)];
    if (!d) return;
    d.growth = 0.12;
}

window.testB3Mycelium = function () {
    const idx = Math.floor(Math.random() * B3_MICROBES.length);
    const m = B3_MICROBES[idx];
    spawnB3Mycelium(null, idx);
    focusWallView('B3');
    showExhibitInfo(`${m.name}｜${m.food}`, "B 區｜發酵食製作工藝", `${m.sci}。${m.desc}`);
};

(function buildB3_MicrobeWall() {
    const g = new THREE.Group();
    part(g, new THREE.BoxGeometry(14.2, 2.9, 0.06), mat(0xfef2eb, 0.45), 0, 1.6, 0.03);
    const heading = flatPanel(5, 0.3, 1600, 96, ctx => {
        ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
        ctx.font = `700 56px ${FONT_SERIF}`;
        ctx.fillText('看不見的職人 ｜ 台灣常見發酵菌', 800, 68);
    }, { transparent: true });
    heading.position.set(0, 2.82, 0.07);
    g.add(heading);

    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide });
    const dummy = new THREE.Object3D();

    B3_MICROBES.forEach((m, idx) => {
        const dish = new THREE.Group();
        const x = -5.5 + idx * 2.75 - 0.75;
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        const tex = new THREE.CanvasTexture(c);
        const seeds = [[250, 260, 170, 0], [140, 150, 95, 1], [370, 160, 80, 2], [360, 380, 100, 3]];
        const record = { ctx: c.getContext('2d'), tex, m, seeds, growth: 1 };
        b3Dishes.push(record);
        drawB3Colony(record);

        part(dish, new THREE.CircleGeometry(0.46, 48), mat(0xffffff, 0.8, { map: tex }), 0, 1.82, 0.085);
        part(dish, new THREE.CylinderGeometry(0.5, 0.5, 0.11, 48, 1, true), glass, 0, 1.82, 0.115).rotation.x = Math.PI / 2;
        part(dish, new THREE.TorusGeometry(0.5, 0.012, 8, 48), mat(0xc0eaee, 0.15, { metalness: 0.4 }), 0, 1.82, 0.17);

        const label = flatPanel(1.5, 0.34, 600, 136, ctx => {
            ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
            ctx.font = `700 46px ${FONT_SANS}`; ctx.fillText(m.name, 300, 46);
            ctx.font = `italic 28px ${FONT_SANS}`; ctx.fillText(m.sci, 300, 88);
            ctx.fillStyle = THEME.brick; ctx.font = `500 30px ${FONT_SANS}`; ctx.fillText(m.food, 300, 128);
        }, { transparent: true });
        label.position.set(0, 2.48, 0.07);
        dish.add(label);

        // 觸摸皿：一根根立起的菌絲
        part(dish, new THREE.CircleGeometry(0.36, 40), mat(m.base, 0.95), 0, 0.82, 0.085);
        part(dish, new THREE.TorusGeometry(0.38, 0.02, 8, 40), mat(0xc0eaee, 0.2, { metalness: 0.4 }), 0, 0.82, 0.09);
        const hairs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.003, 0.006, 0.07 + idx * 0.008, 4), mat(m.color, 1), 420);
        for (let i = 0; i < 420; i++) {
            const a = i * 2.4, r = 0.34 * Math.sqrt(i / 420);
            dummy.position.set(Math.cos(a) * r, 0.82 + Math.sin(a) * r, 0.12);
            dummy.rotation.set(Math.PI / 2 + Math.sin(i * 7) * 0.5, 0, Math.cos(i * 5) * 0.5);
            dummy.updateMatrix();
            hairs.setMatrixAt(i, dummy.matrix);
        }
        dish.add(hairs);
        dish.position.x = x;

        // 菌物介紹卡
        const card = flatPanel(1.45, 1.75, 580, 700, (ctx, w, h) => {
            ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = THEME.teal; ctx.fillRect(0, 0, w, 96);
            ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
            ctx.font = `700 46px ${FONT_SERIF}`; ctx.fillText(`認識${m.name}`, w / 2, 64, w - 30);
            ctx.textAlign = 'left';
            [['喜歡的溫度', m.temp], ['喜歡的酸鹼值', `pH ${m.ph}`], ['喜歡的食物', m.eat], ['生活習性', m.air]].forEach(([label, value], i) => {
                const y = 150 + i * 138;
                ctx.fillStyle = THEME.brick; ctx.font = `700 30px ${FONT_SANS}`; ctx.fillText(label, 36, y);
                ctx.fillStyle = THEME.ink; ctx.font = `500 36px ${FONT_SANS}`; wrapText(ctx, value, 36, y + 46, w - 72, 44);
            });
        });
        card.position.set(x + 1.3, 1.45, 0.075);
        card.userData.exhibitInfo = {
            title: `認識${m.name}`, zone: "B 區｜發酵食製作工藝",
            desc: `溫度 ${m.temp}；pH ${m.ph}；食物：${m.eat}；${m.air}。`
        };
        interactiveMeshes.push(card);
        g.add(card);
        dish.traverse(ch => {
            if (ch.isMesh) {
                ch.userData.exhibitInfo = {
                    title: `${m.name}｜${m.food}`, zone: "B 區｜發酵食製作工藝",
                    desc: `${m.sci}。${m.desc}`, onClickCallback: () => spawnB3Mycelium(null, idx)
                };
                interactiveMeshes.push(ch);
            }
        });
        g.add(dish);
    });

    mountGroupOnWall(g, rawNodes.B_BL, rawNodes.B_BR, -1, -0.55, 0.02);
    scene.add(g);
})();

// ---- 每一格畫面的動畫 ----
onFrame((dt) => {
    b3Dishes.forEach(d => {
        if (d.growth < 1) { d.growth = Math.min(1, d.growth + dt * 0.5); drawB3Colony(d); }
    });
});
