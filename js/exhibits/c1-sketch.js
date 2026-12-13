"use strict";

// C1 互動數位繪畫牆（彩繪專屬益菌 → 丟入 C2 加入 PK）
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
    ctx.fillText('讓它加入隔壁的菌群大戰', 480, 642);
    c1WallTex.needsUpdate = true;
}

window.presetC1MicrobeSample = function () {
    const pad = document.getElementById('c1-draw-pad');
    if (!pad) return;
    const ctx = pad.getContext('2d');
    ctx.clearRect(0, 0, pad.width, pad.height);

    // 可愛發光益菌圓潤身體與鞭毛
    ctx.strokeStyle = '#02aabb';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.roundRect(115, 95, 150, 125, 58);
    ctx.stroke();

    // 鞭毛
    ctx.strokeStyle = '#02aabb';
    ctx.lineWidth = 7;
    [-25, 0, 25].forEach(dy => {
        ctx.beginPath();
        ctx.moveTo(115, 158 + dy);
        ctx.quadraticCurveTo(75, 142 + dy, 52, 162 + dy);
        ctx.stroke();
    });

    // 眼睛與微笑
    ctx.fillStyle = '#d47b3b';
    ctx.beginPath();
    ctx.arc(170, 145, 9, 0, Math.PI * 2);
    ctx.arc(215, 145, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#fbc8ab';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(192, 165, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    syncC1WallPreview();
};

window.clearC1DrawPad = function () {
    const pad = document.getElementById('c1-draw-pad');
    if (!pad) return;
    const ctx = pad.getContext('2d');
    ctx.clearRect(0, 0, pad.width, pad.height);
    syncC1WallPreview();
};

window.setC1BrushColor = function (hex) {
    c1BrushColor = hex;
};

window.openC1SketchModal = function () {
    focusWallView('C1');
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
        ctx.strokeStyle = c1BrushColor;
        ctx.lineWidth = sizeEl ? Number(sizeEl.value) : 10;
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
        "畫出屬於你陣營的菌並命名，投入旁邊的 C2 菌群大戰。",
        () => openC1SketchModal()
    );
})();
