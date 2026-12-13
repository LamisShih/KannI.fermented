"use strict";

// 4.5 A6-2、A7-2 牆面與相鄰地板：24 節氣天氣與長在地上花草蔬果互動投影
let weatherIdx = 3;
const wallBlooms = [];
const floorBlooms = [];
const wallProjCanvas = document.createElement('canvas');
wallProjCanvas.width = 1024;
wallProjCanvas.height = 640;
const wallProjTex = new THREE.CanvasTexture(wallProjCanvas);

const floorProjCanvas = document.createElement('canvas');
floorProjCanvas.width = 1024;
floorProjCanvas.height = 1024;
const floorProjTex = new THREE.CanvasTexture(floorProjCanvas);

function spawnBloom(uv, isFloor) {
    const t = SOLAR_TERMS_24[weatherIdx];
    if (isFloor) {
        floorBlooms.push({
            x: uv ? uv.x * 1024 : 220 + Math.random() * 580,
            y: uv ? (1 - uv.y) * 1024 : 220 + Math.random() * 580,
            p: 0,
            label: `${t.term}・${t.produce.split('・')[0]}`
        });
        if (floorBlooms.length > 10) floorBlooms.shift();
    } else {
        wallBlooms.push({
            x: uv ? uv.x * 1024 : 200 + Math.random() * 620,
            y: uv ? (1 - uv.y) * 640 : 180 + Math.random() * 300,
            p: 0,
            label: `${t.term} → ${t.ferment}`
        });
        if (wallBlooms.length > 8) wallBlooms.shift();
    }
}

(function buildA6_2_A7_2_Projections() {
    const wallProjMat = new THREE.MeshBasicMaterial({
        map: wallProjTex,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    // A6-2 (-1 側)
    const gA6_2 = new THREE.Group();
    const mA6_2 = new THREE.Mesh(new THREE.PlaneGeometry(5.05, WALL_HEIGHT - 0.35), wallProjMat);
    mA6_2.position.y = WALL_HEIGHT * 0.5;
    gA6_2.add(mA6_2);
    mountGroupOnWall(gA6_2, rawNodes.A_INNER_L, rawNodes.A_INNER_M, -1, 0, 0.03);
    registerInteractive(
        gA6_2,
        "A6-2 節氣天氣與蔬果開花結果互動投影牆",
        "A 區｜入口＆節氣",
        "紅磚背板上投射二十四節氣天氣光影（春雨、夏陽、秋風、冬霜），觸碰牆面即讓藤蔓綻放花朵並結出當季蔬果。",
        (uv) => spawnBloom(uv, false)
    );

    // 相鄰廊道地板投影（俯視視角、長在地上的花草蔬果）
    const [a6x1, a6z1] = toWorld(rawNodes.A_INNER_L);
    const [a7x2] = toWorld(rawNodes.A_INNER_R);
    const floorProj = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, 5.2),
        new THREE.MeshBasicMaterial({ map: floorProjTex, transparent: true, opacity: 0.9, depthWrite: false })
    );
    floorProj.rotation.x = -Math.PI / 2;
    floorProj.position.set((a6x1 + a7x2) / 2 + 0.3, 0.025, a6z1 - 2.75);
    registerInteractive(
        floorProj,
        "A6-2 相鄰地板・俯視長在地上的花草蔬果投影",
        "A 區｜入口＆節氣",
        "俯視視角呈現匍匐在地上的瓜藤、高麗菜葉球、野花與破土蔬果，踩踏或點擊地面即在腳下長出盛開野花與果實。",
        (uv) => spawnBloom(uv, true)
    );

    spawnBloom({ x: 0.35, y: 0.55 }, false);
    spawnBloom({ x: 0.50, y: 0.48 }, true);
})();

window.testCycleWeather = function () {
    weatherIdx = (weatherIdx + 1) % SOLAR_TERMS_24.length;
    const t = SOLAR_TERMS_24[weatherIdx];
    spawnBloom(null, false);
    spawnBloom(null, true);
    showExhibitInfo(
        `A6-2 節氣切換：【${t.term}】`,
        "A 區｜入口＆節氣",
        `已切換至「${t.term}（${t.date}）」氣候光影，當季盛產「${t.produce}」，適合釀造「${t.ferment}」。`
    );
};

window.testTriggerBloom = function () {
    spawnBloom(null, false);
    spawnBloom(null, true);
    showExhibitInfo(
        "A6-2 牆面與地板開花結果",
        "A 區｜入口＆節氣",
        "互動光影已於紅磚牆面藤蔓與相鄰廊道地板長出盛開花朵與飽滿蔬果！"
    );
};


// ---- 每一格畫面的動畫 ----
onFrame((dt, timeSec) => {
// 2. A6-2 牆面與地板節氣投影動態更新
const curTerm = SOLAR_TERMS_24[weatherIdx];
const wCtx = wallProjCanvas.getContext('2d');
wCtx.clearRect(0, 0, 1024, 640);
const wGrad = wCtx.createLinearGradient(0, 0, 0, 640);
wGrad.addColorStop(0, curTerm.season === 'summer' ? 'rgba(210, 116, 48,0.45)' : 'rgba(2, 170, 187,0.42)');
wGrad.addColorStop(1, 'rgba(11, 173, 190,0.28)');
wCtx.fillStyle = wGrad;
wCtx.fillRect(0, 0, 1024, 640);

wCtx.strokeStyle = 'rgba(255, 255, 255,0.45)';
wCtx.lineWidth = 2;
for (let k = 0; k < 28; k++) {
    const px = ((k * 97 + timeSec * 120) % 1024);
    const py = ((k * 61 + timeSec * 210) % 640);
    wCtx.beginPath();
    wCtx.moveTo(px, py);
    wCtx.lineTo(px - 8, py + 18);
    wCtx.stroke();
}
wCtx.fillStyle = '#fef6f1';
wCtx.font = 'bold 34px "Noto Sans TC", sans-serif';
wCtx.textAlign = 'center';
wCtx.fillText(curTerm.term, 512, 64);

wallBlooms.forEach(b => {
    b.p = Math.min(1, b.p + dt * 0.8);
    wCtx.save();
    wCtx.translate(b.x, b.y);
    drawBloom(wCtx, 24 + b.p * 46, curTerm.season);
    wCtx.restore();
});
wallProjTex.needsUpdate = true;

const fCtx = floorProjCanvas.getContext('2d');
fCtx.fillStyle = 'rgba(1, 66, 72, 0.78)';
fCtx.fillRect(0, 0, 1024, 1024);
fCtx.strokeStyle = 'rgba(31, 180, 195, 0.35)';
fCtx.lineWidth = 5;
for (let v = 0; v < 6; v++) {
    fCtx.beginPath();
    fCtx.moveTo(120 + v * 150, 0);
    fCtx.quadraticCurveTo(180 + v * 140 + Math.sin(timeSec + v) * 40, 512, 100 + v * 155, 1024);
    fCtx.stroke();
}
floorBlooms.forEach(fb => {
    fb.p = Math.min(1, fb.p + dt * 0.9);
    const r = 24 + fb.p * 42;
    fCtx.save();
    fCtx.translate(fb.x, fb.y);
    drawBloom(fCtx, r, curTerm.season, timeSec * 0.15);
    fCtx.restore();
});
floorProjTex.needsUpdate = true;
});

// 一叢花葉與果實
function drawBloom(ctx, r, season, spin = 0) {
    const petal = { spring: '#fbc8ab', summer: '#d27430', autumn: '#dd9765', winter: '#feefe6' }[season];
    const oval = (a, d, rx, ry, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d, rx, ry, a, 0, Math.PI * 2); ctx.fill(); };
    for (let i = 0; i < 7; i++) oval(i * 0.9 + spin, r * 1.05, r * 0.55, r * 0.2, i % 2 ? '#27b6c5' : '#4dc3cf');
    for (let i = 0; i < 6; i++) oval(i * Math.PI / 3 + spin, r * 0.45, r * 0.45, r * 0.25, petal);
    oval(0, 0, r * 0.22, r * 0.22, '#a6573b');
    [1.3, 3.4, 5.2].forEach(a => oval(a + spin, r * 0.9, r * 0.14, r * 0.14, '#ab6045'));
}
