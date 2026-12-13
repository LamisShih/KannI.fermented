"use strict";
// 測驗台（DM 架旁）＋A、B、C、D 四區蓋章台：每區印一層，四層疊齊才是完整圖案（圖案在 stamp-art.js）

const STAMP_ZONES = [
    { id: 'A', name: '昔食', color: THEME.brick, at: [0.76, 33.74], rot: Math.PI * 0.75 },
    { id: 'B', name: '製作', color: THEME.teal, at: [17.19, 26.33], rot: -Math.PI / 4 },   // AB1-1 門窗右側
    { id: 'C', name: '生活', color: THEME.orange, at: [30.57, 20.55], rot: Math.PI / 2 },
    { id: 'D', name: '選物', color: THEME.grey, at: [40.0, 14.6], rot: Math.PI }
];
let stamped = { A: false, B: false, C: false, D: false };
try {
    const saved = JSON.parse(localStorage.getItem('kanni-stamps') || 'null');
    if (saved) { hasVisitorPostcard = !!saved.card; Object.assign(stamped, saved.stamped); }
} catch (e) { /* 無法使用儲存空間時，只保留本次紀錄 */ }

// 四層圖案先載入好
const stampImages = {};
Object.keys(STAMP_ART).forEach(id => { const img = new Image(); img.src = STAMP_ART[id]; stampImages[id] = img; });

function drawPostcard(ctx) {
    const { width: w, height: h } = ctx.canvas;
    ctx.fillStyle = '#fffdf8'; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'multiply';
    STAMP_ZONES.forEach(z => {
        const img = stampImages[z.id];
        if (!stamped[z.id]) return;
        if (img.complete && img.naturalWidth) ctx.drawImage(img, 0, 0, w, h);
        else img.addEventListener('load', () => drawPostcard(ctx), { once: true });
    });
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
    modal.innerHTML = `<div class="kn-box"><h3>集章明信片　${stampCount()} / 4</h3><canvas width="1200" height="849"></canvas>
        <p>${stampCount() === 4 ? '四層到齊，圖案完成了！' : '到 A、B、C、D 四個展間蓋章，每區印出一層。'}</p>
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
    showExhibitInfo('已領取集章明信片', 'A7-1 DM 架', '到 A、B、C、D 四個展間的蓋章台，一區蓋一層，四層疊齊就是完整的圖。');
};

window.stampZone = function (id) {
    const zone = STAMP_ZONES.find(z => z.id === id);
    if (!zone) return;
    if (!hasVisitorPostcard) {
        showExhibitInfo('還沒有明信片', `${id} 區蓋章台`, '請先到 A7-1 的 DM 架領一張，再來蓋章。');
        return;
    }
    stamped[id] = true;
    saveStamps();
    showExhibitInfo(`蓋好了：${zone.name}章`, `${id} 區蓋章台`, stampCount() === 4 ? '四層到齊！打開右上角的明信片看看完整圖案。' : `已完成 ${stampCount()} / 4。`);
    window.openPostcard();
};
window.stampAtAB11 = function () { window.stampZone('A'); };

window.takeA71Postcard = () => { window.takeEntrancePostcard(); };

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
        }, { title: `${z.id} 區蓋章台`, zone: z.name, desc: '把明信片放在台上，蓋下這一區的圖層。', click: () => window.stampZone(z.id) });
        // 印台與木柄章
        part(g, cyl(0.09, 0.09, 0.03, 24), mat(z.color, 0.4), -0.18, 0.955, 0.05);
        part(g, cyl(0.075, 0.075, 0.05, 24), mat(0x6e4324, 0.6), 0.14, 0.965, 0.04);
        part(g, cyl(0.025, 0.04, 0.12), mat(0x9a6438, 0.6), 0.14, 1.05, 0.04);
        part(g, ball(0.045), mat(0x9a6438, 0.6), 0.14, 1.12, 0.04);
    });

    // 行前遊戲測驗台：放在 A7-1 DM 架旁
    const quiz = make([12.22, 31.05], -Math.PI / 2, THEME.teal, ctx => {
        ctx.fillStyle = THEME.ink; ctx.fillRect(0, 0, 396, 300);
        ctx.fillStyle = '#fef6f1'; ctx.textAlign = 'center';
        ctx.font = `700 52px ${FONT_SERIF}`; ctx.fillText('開始遊戲測驗', 198, 130);
        ctx.font = `400 30px ${FONT_SANS}`; ctx.fillText('你是發酵菌還是腐敗菌？', 198, 205);
    }, { title: '遊戲測驗台', zone: 'A 區', desc: '回答 5 題取得身份，之後的互動遊戲都用這個身份進行。', click: () => window.openIdentityQuiz() });
    // 手機造型的測驗裝置
    part(quiz, new THREE.BoxGeometry(0.2, 0.36, 0.03), mat(0x1f2425, 0.4), 0, 1.09, 0.06).rotation.x = -0.35;
    part(quiz, new THREE.PlaneGeometry(0.17, 0.3), new THREE.MeshBasicMaterial({ color: 0x02aabb }), 0, 1.096, 0.08).rotation.x = -0.35;
})();

(function buildPostcardButton() {
    const btn = document.createElement('button');
    btn.id = 'postcard-btn';
    btn.onclick = () => window.openPostcard();
    document.body.appendChild(btn);
    saveStamps();
})();
