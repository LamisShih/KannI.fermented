"use strict";
// B4、B5-2、B6-2：早期發酵食做法（老照片＋紀錄片＋說明牌），展櫃陳列畫面中出現的物件

const MAKING_WALLS = [
    { code: 'B4', title: '黑豆蔭油', p1: 'B_BR', p2: 'B_INNER_STEP', side: -1, width: 3.5,
      steps: ['洗豆日曬', '大灶蒸豆', '拌麴上篩', '下缸曝曬'], items: ['note', 'beans', 'salt', 'sieve', 'ladle'],
      story: '黑豆蒸熟後拌入麴菌，再與粗鹽一起下缸，在埕前曝曬數月，才能濾出琥珀色的蔭油。' },
    { code: 'B5-2', title: '豆腐乳', p1: 'B_INNER_STEP', p2: 'WALL_5470_BOT', side: -1, width: 1.45, along: 0.39,
      steps: ['切坯晾乾', '蒸過殺菌', '長出菌絲', '入甕陳釀'], items: ['note', 'tofu', 'redrice', 'chopsticks'],
      story: '豆腐坯晾乾後養出白色菌絲，裹上鹽與米麴入甕，靜置數月化為綿密的豆腐乳。' },
    { code: 'B6-2', title: '客家酸菜', p1: 'WALL_5470_BOT', p2: 'WALL_5470_TOP', side: -1, width: 4.8,
      steps: ['芥菜日曬', '揉鹽出水', '層層踩踏', '壓石封甕'], items: ['note', 'mustard', 'salt', 'stone', 'garlic', 'board', 'ladle'],
      story: '冬至前後芥菜盛產，曬軟後一層菜一層鹽，踩實壓石，隔絕空氣，讓乳酸菌接手。' }
];
const makingFilms = [];

// 展櫃物件
function makingObject(kind) {
    const g = new THREE.Group();
    if (kind === 'note') {
        const page = flatPanel(0.34, 0.25, 340, 250, ctx => {
            ctx.fillStyle = '#efe2c6'; ctx.fillRect(0, 0, 340, 250);
            ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(170, 0); ctx.lineTo(170, 250); ctx.stroke();
            ctx.fillStyle = '#4a3420'; ctx.font = `26px ${FONT_SERIF}`;
            ['阿嬤手記', '鹽一斤', '豆五斤', '曬足日頭', '封甕百日'].forEach((t, i) => verticalText(ctx, t, i < 3 ? 320 - i * 50 : 140 - (i - 3) * 55, 40, 32));
        });
        page.rotation.x = -Math.PI / 2;
        page.position.y = 0.012;
        g.add(page);
    } else if (kind === 'salt' || kind === 'redrice' || kind === 'beans') {
        part(g, cyl(0.13, 0.09, 0.09, 24), mat(0x8a5a3c, 0.5), 0, 0.045, 0);
        if (kind === 'salt') part(g, new THREE.ConeGeometry(0.11, 0.07, 20), mat(0xf7f6f0, 0.9), 0, 0.12, 0);
        else { const p = createProduce(kind); p.position.y = 0.07; g.add(p); }
    } else if (kind === 'sieve') {
        part(g, cyl(0.2, 0.19, 0.035, 32), mat(0xb4844a, 0.9), 0, 0.02, 0);
        const p = createProduce('rice'); p.position.y = 0.01; p.scale.set(1.6, 0.6, 1.6); g.add(p);
    } else if (kind === 'ladle') {
        part(g, ball(0.07), mat(0x8a6236, 0.7), -0.1, 0.05, 0).scale.y = 0.6;
        part(g, cyl(0.014, 0.014, 0.3), mat(0x8a6236, 0.7), 0.08, 0.06, 0).rotation.z = Math.PI / 2;
    } else if (kind === 'chopsticks') {
        [-0.02, 0.02].forEach(z => part(g, cyl(0.007, 0.005, 0.32), mat(0x6b4226, 0.6), 0, 0.012, z).rotation.z = Math.PI / 2);
    } else if (kind === 'stone') {
        part(g, new THREE.DodecahedronGeometry(0.13, 1), mat(0x8a8f92, 0.95), 0, 0.08, 0).scale.y = 0.65;
    } else if (kind === 'board') {
        part(g, new THREE.BoxGeometry(0.4, 0.035, 0.24), mat(0x9a6e42, 0.8), 0, 0.018, 0);
        part(g, new THREE.BoxGeometry(0.19, 0.012, 0.09), mat(0xc4c9cc, 0.25, { metalness: 0.8 }), 0.04, 0.05, 0);
    } else {
        const p = createProduce(kind); p.position.y = 0.09; g.add(p);
    }
    return g;
}

function makingPlaque(w, title, text) {
    return flatPanel(w, 0.34, 800, Math.round(800 * 0.34 / w), (ctx, cw, ch) => {
        ctx.fillStyle = '#fef6f1'; ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = THEME.brick; ctx.fillRect(0, 0, 14, ch);
        ctx.fillStyle = THEME.ink;
        const fs = Math.round(ch * 0.19);
        ctx.font = `700 ${Math.round(fs * 1.2)}px ${FONT_SERIF}`; ctx.fillText(title, 36, fs * 1.6);
        ctx.font = `400 ${Math.round(fs * 0.8)}px ${FONT_SANS}`; wrapText(ctx, text, 36, fs * 2.8, cw - 60, fs * 1.05);
    });
}

(function buildMakingWalls() {
    MAKING_WALLS.forEach(spec => {
        const g = new THREE.Group();
        const narrow = spec.width < 2.5;
        const info = { title: `${spec.title}的做法`, zone: 'B 區｜發酵食製作', desc: spec.story };
        const slots = narrow ? [-0.37, 0.37] : [-0.34, 0, 0.34].map(v => v * spec.width);
        const fw = Math.min(narrow ? 0.85 : 1.05, spec.width / (narrow ? 2.2 : 3.4));

        const heading = flatPanel(Math.min(spec.width, 2.6), 0.3, 900, 104, ctx => {
            ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
            ctx.font = `700 64px ${FONT_SERIF}`; ctx.fillText(`${spec.title}｜早年的做法`, 450, 76, 880);
        }, { transparent: true });
        heading.position.set(0, 3.15, 0.02);
        g.add(heading);

        const frame = (x, texture, emissive) => {
            part(g, new THREE.BoxGeometry(fw + 0.08, fw * 0.75 + 0.08, 0.05), mat(emissive ? 0x1f2425 : 0x6b4226, 0.6), x, 2.45, 0.025);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(fw, fw * 0.75), new THREE.MeshBasicMaterial({ map: texture }));
            m.position.set(x, 2.45, 0.056);
            g.add(m);
        };
        const caption = (x, title, text) => {
            const p = makingPlaque(fw + 0.08, title, text);
            p.position.set(x, 1.72, 0.02);
            g.add(p);
        };

        // 老照片
        const photoSlots = narrow ? [slots[0]] : [slots[0], slots[2]];
        photoSlots.forEach((x, i) => {
            const step = i ? 3 : 0;
            frame(x, canvasTexture(480, 360, ctx => drawMakingScene(ctx, 480, 360, step)));
            caption(x, `老照片｜${spec.steps[step]}`, `${spec.title}製作的第 ${step + 1} 步。`);
        });
        // 紀錄片
        const canvas = document.createElement('canvas');
        canvas.width = 480; canvas.height = 360;
        const tex = new THREE.CanvasTexture(canvas);
        const film = { ctx: canvas.getContext('2d'), tex, spec, t: makingFilms.length * 1.3, last: -1, pos: toWorld(rawNodes[spec.p1]) };
        makingFilms.push(film);
        const fx = slots[1];
        frame(fx, tex, true);
        caption(fx, `紀錄片｜${spec.title}`, spec.story);

        // 展櫃：木座＋玻璃罩
        const w = spec.width;
        part(g, new THREE.BoxGeometry(w, 0.8, 0.55), mat(THEME.teal, 0.6), 0, 0.4, 0.3);
        part(g, new THREE.BoxGeometry(w - 0.06, 0.04, 0.5), mat(0xf1e6d4, 0.9), 0, 0.82, 0.3);
        spec.items.forEach((kind, i) => {
            const o = makingObject(kind);
            o.position.set(((i + 0.5) / spec.items.length - 0.5) * (w - 0.15), 0.84, 0.3 + (i % 2 ? 0.08 : -0.04));
            g.add(o);
        });
        part(g, new THREE.BoxGeometry(w - 0.02, 0.38, 0.54), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.1, roughness: 0.03, depthWrite: false }), 0, 1.03, 0.3);

        mountGroupOnWall(g, rawNodes[spec.p1], rawNodes[spec.p2], spec.side, spec.along || 0, 0.02);
        registerInteractive(g, info.title, info.zone, info.desc);
    });
})();

// ---- 紀錄片播放 ----
onFrame((dt) => {
    makingFilms.forEach(f => {
        f.t += dt;
        const tick = Math.floor(f.t * 6);
        if (tick === f.last) return;
        f.last = tick;
        const step = Math.floor(f.t / 3.5) % 4;
        const ctx = f.ctx;
        drawMakingScene(ctx, 480, 360, step, Math.sin(f.t * 3));
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 3; i++) { const x = (tick * 97 + i * 173) % 480; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 3, 360); ctx.stroke(); }
        ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 312, 480, 48);
        ctx.fillStyle = '#fef6f1'; ctx.textAlign = 'center';
        ctx.font = `500 26px ${FONT_SANS}`; ctx.fillText(`${step + 1}　${f.spec.steps[step]}`, 240, 345);
        f.tex.needsUpdate = true;
    });
});
