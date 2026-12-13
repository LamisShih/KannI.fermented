"use strict";

// C1 互動數位繪畫牆（彩繪專屬益菌 → 丟入對戰）
const c1WallCanvas = document.createElement('canvas');
c1WallCanvas.width = 960;
c1WallCanvas.height = 680;
const c1WallTex = new THREE.CanvasTexture(c1WallCanvas);
let c1BrushColor = '#02aabb';
let isC1Drawing = false;

function syncC1WallPreview() {
    const pad = document.getElementById('c1-draw-pad');
    const ctx = c1WallCanvas.getContext('2d');
    ctx.fillStyle = '#4b2911';
    ctx.fillRect(0, 0, 960, 680);
    ctx.strokeStyle = '#02aabb';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 944, 664);

    ctx.fillStyle = '#02aabb';
    ctx.fillRect(24, 24, 912, 76);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(player.faction ? `畫一隻${factionInfo().name}` : '畫一隻你的菌', 480, 72);

    if (pad) {
        ctx.drawImage(pad, 130, 125, 700, 470);
        ctx.strokeStyle = '#5dc8d3';
        ctx.lineWidth = 4;
        ctx.strokeRect(130, 125, 700, 470);
    }

    ctx.fillStyle = '#fbccb1';
    ctx.font = 'bold 24px "Noto Sans TC", sans-serif';
    ctx.fillText('畫好了就丟入對戰', 480, 642);
    c1WallTex.needsUpdate = true;
}

// 兩個陣營的長相不同：發酵菌圓潤笑臉，腐敗菌尖刺皺眉
function drawFactionGerm(ctx, faction, cx, cy, r) {
    const spoil = faction === 'spoil';
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = r * 0.12;
    ctx.strokeStyle = spoil ? '#e06a3c' : '#02aabb';
    ctx.fillStyle = spoil ? '#8e3b63' : '#9be3e8';
    ctx.beginPath();
    if (spoil) {
        for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, d = i % 2 ? r * 0.82 : r * 1.28; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * d, Math.sin(a) * d); }
        ctx.closePath();
    } else ctx.ellipse(0, 0, r * 1.15, r, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    if (!spoil) [-0.45, 0, 0.45].forEach(k => { ctx.beginPath(); ctx.moveTo(-r * 1.12, k * r); ctx.quadraticCurveTo(-r * 1.5, k * r - r * 0.25, -r * 1.75, k * r + r * 0.05); ctx.stroke(); });
    ctx.fillStyle = spoil ? '#ffd45c' : '#1f3b40';
    [-0.34, 0.34].forEach(k => { ctx.beginPath(); ctx.arc(k * r, -r * 0.12, r * 0.13, 0, Math.PI * 2); ctx.fill(); });
    ctx.strokeStyle = spoil ? '#ffd45c' : '#1f3b40';
    ctx.lineWidth = r * 0.09;
    if (spoil) {
        [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(k * r * 0.55, -r * 0.48); ctx.lineTo(k * r * 0.15, -r * 0.3); ctx.stroke(); });
        ctx.beginPath(); ctx.moveTo(-r * 0.36, r * 0.42); [-0.18, 0, 0.18, 0.36].forEach((k, i) => ctx.lineTo(k * r, r * (i % 2 ? 0.42 : 0.25))); ctx.stroke();
    } else {
        ctx.beginPath(); ctx.arc(0, r * 0.08, r * 0.34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.fillStyle = '#ff9d8a'; [-0.62, 0.62].forEach(k => { ctx.beginPath(); ctx.arc(k * r, r * 0.18, r * 0.13, 0, Math.PI * 2); ctx.fill(); });
    }
    ctx.restore();
}
// 身份掃描畫面用的頭像
window.factionAvatar = function (faction) {
    const c = document.createElement('canvas');
    c.width = c.height = 240;
    drawFactionGerm(c.getContext('2d'), faction, faction === 'spoil' ? 120 : 140, 120, 68);
    return c.toDataURL('image/png');
};

let c1PadDirty = false, c1PadFaction = null, c1Erasing = false;

window.presetC1MicrobeSample = function () {
    const pad = document.getElementById('c1-draw-pad');
    if (!pad) return;
    const ctx = pad.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, pad.width, pad.height);
    c1PadFaction = player.faction || 'ferment';
    c1PadDirty = false;
    drawFactionGerm(ctx, c1PadFaction, c1PadFaction === 'spoil' ? 190 : 210, 160, 78);
    syncC1WallPreview();
};

window.clearC1DrawPad = function () {
    const pad = document.getElementById('c1-draw-pad');
    if (!pad) return;
    const ctx = pad.getContext('2d');
    ctx.clearRect(0, 0, pad.width, pad.height);
    c1PadDirty = false;
    syncC1WallPreview();
};

const C1_COLORS = ['#02aabb', '#9be3e8', '#2f6fdd', '#7b4fd0', '#e0559a', '#e0483a', '#8e3b63', '#d27430', '#f2b134', '#ffe566',
    '#7ac043', '#2f8f5b', '#a6573b', '#6b4226', '#fbc8ab', '#ffffff', '#9aa3a6', '#1f2425'];

function refreshC1Tools() {
    document.querySelectorAll('#c1-color-palette button').forEach(b => b.classList.toggle('on', !c1Erasing && b.dataset.c === c1BrushColor));
    const e = document.getElementById('c1-eraser');
    if (e) { e.classList.toggle('on', c1Erasing); e.textContent = c1Erasing ? '🧽 橡皮擦（使用中）' : '🧽 橡皮擦'; }
}
window.setC1BrushColor = function (hex) {
    c1BrushColor = hex;
    c1Erasing = false;
    refreshC1Tools();
};
window.toggleC1Eraser = function () {
    c1Erasing = !c1Erasing;
    refreshC1Tools();
};

(function buildC1Palette() {
    const box = document.getElementById('c1-color-palette');
    if (!box) return;
    box.innerHTML = C1_COLORS.map(c => `<button type="button" data-c="${c}" class="c1-swatch" style="background:${c}" onclick="setC1BrushColor('${c}')"></button>`).join('')
        + '<label class="c1-swatch c1-custom" title="自選顏色"><input type="color" value="#02aabb" oninput="setC1BrushColor(this.value)"></label>';
    refreshC1Tools();
})();

window.openC1SketchModal = function () {
    focusWallView('C1');
    c1Erasing = false;   // 每次打開都從色筆開始
    refreshC1Tools();
    // 還沒自己畫過，或換了陣營，就換成該陣營的範本
    if (!c1PadDirty || c1PadFaction !== player.faction) window.presetC1MicrobeSample();
    const modal = document.getElementById('c1-sketch-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.closeC1SketchModal = function () {
    const modal = document.getElementById('c1-sketch-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
};

window.launchC1MicrobeToC2 = function () {
    const pad = document.getElementById('c1-draw-pad');
    const nameInput = document.getElementById('c1-microbe-name');
    const microbeName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : `我的${factionInfo().name}`;
    awardStat('luck', 1 + Math.floor(Math.random() * 100), 'C1 畫菌');
    let img = null;
    if (pad) {
        img = new Image();
        img.src = pad.toDataURL('image/png');
    }
    closeC1SketchModal();
    c2Deploy(microbeName, img);
};

(function initC1DrawPadEvents() {
    const pad = document.getElementById('c1-draw-pad');
    if (!pad) return;
    const ctx = pad.getContext('2d');

    function getPos(e) {
        const rect = pad.getBoundingClientRect();
        return {
            x: ((e.clientX - rect.left) / rect.width) * pad.width,
            y: ((e.clientY - rect.top) / rect.height) * pad.height
        };
    }

    pad.addEventListener('pointerdown', (e) => {
        isC1Drawing = true;
        const pos = getPos(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    });

    pad.addEventListener('pointermove', (e) => {
        if (!isC1Drawing) return;
        const pos = getPos(e);
        const sizeEl = document.getElementById('c1-brush-size');
        c1PadDirty = true;
        ctx.globalCompositeOperation = c1Erasing ? 'destination-out' : 'source-over';
        ctx.strokeStyle = c1Erasing ? '#000' : c1BrushColor;
        ctx.lineWidth = (sizeEl ? Number(sizeEl.value) : 10) * (c1Erasing ? 2 : 1);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        syncC1WallPreview();
    });

    window.addEventListener('pointerup', () => {
        isC1Drawing = false;
    });

    presetC1MicrobeSample();
})();

(function buildC1_SketchWall() {
    const g = new THREE.Group();
    const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(5.6, 3.25),
        new THREE.MeshBasicMaterial({ map: c1WallTex })
    );
    screen.position.set(0, 1.90, 0.03);
    g.add(screen);

    mountGroupOnWall(g, rawNodes.B_TR, rawNodes.C_TOP_TL, 1, 0, 0.02);
    registerInteractive(
        g,
        "C1 彩繪發酵菌種・互動數位繪畫牆",
        "C 區｜發酵生活",
        "畫出屬於你陣營的菌並命名，丟入旁邊的菌群對戰。",
        () => openC1SketchModal()
    );
})();
