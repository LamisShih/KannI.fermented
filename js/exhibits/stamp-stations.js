"use strict";
// 入口明信片架＋A、B、C、D 四區蓋章台：每區一色，四色疊齊才是完整圖案

const STAMP_ZONES = [
    { id: 'A', name: '昔食', color: THEME.brick, at: [5.6, 32.9], rot: Math.PI },
    { id: 'B', name: '製作', color: THEME.teal, at: [13.9, 28.9], rot: Math.PI * 0.75 },
    { id: 'C', name: '生活', color: THEME.orange, at: [27.2, 16.0], rot: Math.PI / 2 },
    { id: 'D', name: '選物', color: THEME.grey, at: [40.0, 14.6], rot: Math.PI }
];
let stamped = { A: false, B: false, C: false, D: false };
try {
    const saved = JSON.parse(localStorage.getItem('kanni-stamps') || 'null');
    if (saved) { hasVisitorPostcard = !!saved.card; Object.assign(stamped, saved.stamped); }
} catch (e) { /* 無法使用儲存空間時，只保留本次紀錄 */ }

// 單一色版：每一區只印自己的顏色
function drawStampLayer(ctx, id) {
    const color = STAMP_ZONES.find(z => z.id === id).color;
    ctx.save();
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    const oval = (x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill(); };
    if (id === 'A') {          // 磚紅：醬缸與紅磚地
        [[190, 270, 62, 72], [300, 285, 50, 56], [395, 262, 66, 78]].forEach(([x, y, rx, ry]) => { oval(x, y, rx, ry); ctx.fillRect(x - rx * 0.6, y - ry - 14, rx * 1.2, 22); });
        for (let i = 0; i < 9; i++) ctx.fillRect(40 + i * 59, 340 + (i % 2) * 3, 48, 12);
    } else if (id === 'B') {   // 藍綠：蔬菜葉與藤
        ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(40, 340); ctx.bezierCurveTo(60, 180, 160, 110, 290, 120); ctx.stroke();
        for (let i = 0; i < 14; i++) oval(50 + i * 18, 320 - Math.sin(i / 13 * Math.PI / 2) * 200, 24, 11, -0.9 + i * 0.12);
        [[250, 240], [340, 225]].forEach(([x, y]) => { for (let k = -2; k <= 2; k++) oval(x + k * 14, y - 8 + Math.abs(k) * 7, 13, 30, k * 0.35); });
    } else if (id === 'C') {   // 橙：太陽與柑果
        oval(512, 130, 34, 34);
        ctx.lineWidth = 8;
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(512 + Math.cos(a) * 44, 130 + Math.sin(a) * 44); ctx.lineTo(512 + Math.cos(a) * 62, 130 + Math.sin(a) * 62); ctx.stroke(); }
        [[120, 320, 24], [500, 325, 28], [460, 340, 18]].forEach(([x, y, r]) => oval(x, y, r, r));
    } else {                   // 灰：屋瓦、框線與展名
        ctx.lineWidth = 7; ctx.strokeRect(14, 14, 572, 372);
        ctx.beginPath(); ctx.moveTo(40, 150); ctx.quadraticCurveTo(130, 70, 220, 130); ctx.stroke();
        for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(62 + i * 16, 133 - Math.sin(i / 9 * Math.PI) * 29); ctx.lineTo(56 + i * 16, 162); ctx.stroke(); }
        ctx.font = `900 46px ${FONT_SERIF}`; ctx.textAlign = 'center'; ctx.fillText('時光發酵所', 300, 66);
        ctx.font = `600 18px ${FONT_SANS}`; ctx.fillText('HOUSE OF FERMENTED TIME', 300, 376);
    }
    ctx.restore();
}

function drawPostcard(ctx) {
    ctx.fillStyle = '#fffdf8'; ctx.fillRect(0, 0, 600, 400);
    ctx.globalCompositeOperation = 'multiply';
    STAMP_ZONES.forEach(z => { if (stamped[z.id]) drawStampLayer(ctx, z.id); });
    ctx.globalCompositeOperation = 'source-over';
}

const stampCount = () => Object.values(stamped).filter(Boolean).length;

function saveStamps() {
    try { localStorage.setItem('kanni-stamps', JSON.stringify({ card: hasVisitorPostcard, stamped })); } catch (e) { /* 忽略 */ }
    const btn = document.getElementById('postcard-btn');
    if (btn) btn.textContent = hasVisitorPostcard ? `明信片 ${stampCount()}/4` : '尚未領明信片';
}

window.openPostcard = function () {
    const modal = document.createElement('div');
    modal.className = 'kn-modal';
    modal.innerHTML = `<div class="kn-box"><h3>集章明信片　${stampCount()} / 4</h3><canvas width="600" height="400"></canvas>
        <p>${stampCount() === 4 ? '四色到齊，圖案完成了！' : '到 A、B、C、D 四個展間蓋章，每區一個顏色。'}</p>
        <button data-a="close">收起明信片</button> <button data-a="reset">重新領一張</button></div>`;
    document.body.appendChild(modal);
    const canvas = modal.querySelector('canvas');
    if (canvas) drawPostcard(canvas.getContext('2d'));
    modal.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (a === 'reset') { stamped = { A: false, B: false, C: false, D: false }; saveStamps(); }
        if (a || e.target === modal) modal.remove();
    };
};

window.takeEntrancePostcard = function () {
    hasVisitorPostcard = true;
    saveStamps();
    showExhibitInfo('已領取集章明信片', '入口', '到 A、B、C、D 四個展間的蓋章台，一區蓋一色，四色疊齊就是完整的圖。');
};

window.stampZone = function (id) {
    const zone = STAMP_ZONES.find(z => z.id === id);
    if (!zone) return;
    if (!hasVisitorPostcard) {
        showExhibitInfo('還沒有明信片', `${id} 區蓋章台`, '請先回入口的明信片架領一張，再來蓋章。');
        return;
    }
    stamped[id] = true;
    saveStamps();
    showExhibitInfo(`蓋好了：${zone.name}章`, `${id} 區蓋章台`, stampCount() === 4 ? '四色到齊！打開右上角的明信片看看完整圖案。' : `已完成 ${stampCount()} / 4。`);
    window.openPostcard();
};
window.stampAtAB11 = function () { window.stampZone('A'); };

window.takeA71Postcard = window.takeEntrancePostcard;

(function buildStampStations() {
    const make = (at, rot, color, faceDraw, info) => {
        const g = new THREE.Group();
        const [x, z] = toWorld(at);
        g.position.set(x, 0, z);
        g.rotation.y = rot;
        part(g, new THREE.BoxGeometry(0.7, 0.9, 0.46), mat(color, 0.6), 0, 0.45, 0);
        part(g, new THREE.BoxGeometry(0.76, 0.04, 0.52), mat(0xc89a5e, 0.8), 0, 0.92, 0);
        const sign = flatPanel(0.66, 0.5, 396, 300, faceDraw);
        sign.position.set(0, 1.45, -0.2);
        g.add(sign);
        part(g, new THREE.BoxGeometry(0.04, 0.6, 0.02), mat(0x55321c), 0, 1.15, -0.22);
        registerInteractive(g, info.title, info.zone, info.desc, info.click);
        addObstacle(x, z, 0.8, 0.8);
        return g;
    };

    STAMP_ZONES.forEach(z => {
        const g = make(z.at, z.rot, z.color, ctx => {
            ctx.fillStyle = '#fef6f1'; ctx.fillRect(0, 0, 396, 300);
            ctx.fillStyle = z.color; ctx.textAlign = 'center';
            ctx.font = `900 120px ${FONT_SERIF}`; ctx.fillText(z.id, 198, 140);
            ctx.font = `700 44px ${FONT_SERIF}`; ctx.fillText(`${z.name}・蓋章台`, 198, 230);
        }, { title: `${z.id} 區蓋章台`, zone: z.name, desc: '把明信片放在台上，蓋下這一區的顏色。', click: () => window.stampZone(z.id) });
        // 印台與木柄章
        part(g, cyl(0.09, 0.09, 0.03, 24), mat(z.color, 0.4), -0.18, 0.955, 0.05);
        part(g, cyl(0.075, 0.075, 0.05, 24), mat(0x6e4324, 0.6), 0.14, 0.965, 0.04);
        part(g, cyl(0.025, 0.04, 0.12), mat(0x9a6438, 0.6), 0.14, 1.05, 0.04);
        part(g, ball(0.045), mat(0x9a6438, 0.6), 0.14, 1.12, 0.04);
    });

    const rack = make([10.0, 32.4], 0, THEME.peach, ctx => {
        ctx.fillStyle = THEME.ink; ctx.fillRect(0, 0, 396, 300);
        ctx.fillStyle = '#fef6f1'; ctx.textAlign = 'center';
        ctx.font = `700 54px ${FONT_SERIF}`; ctx.fillText('集章明信片', 198, 140);
        ctx.font = `400 30px ${FONT_SANS}`; ctx.fillText('入口領取・四區蓋章', 198, 210);
    }, { title: '入口明信片架', zone: '入口', desc: '領一張明信片，帶著它走完四個展間。', click: () => window.takeEntrancePostcard() });
    for (let i = 0; i < 4; i++) part(rack, new THREE.BoxGeometry(0.3, 0.008, 0.2), mat(0xfffdf8, 0.8), -0.14 + i * 0.09, 0.95 + i * 0.008, 0.02).rotation.y = i * 0.12 - 0.2;
})();

(function buildPostcardButton() {
    const btn = document.createElement('button');
    btn.id = 'postcard-btn';
    btn.onclick = () => window.openPostcard();
    document.body.appendChild(btn);
    saveStamps();
})();
