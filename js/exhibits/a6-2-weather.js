"use strict";

// A6-2 節氣互動投影牆：藤蔓自己開花；每點一次依序 開花 → 結果 → 長葉 → 掉落
let weatherIdx = 3;
const wallProjCanvas = document.createElement('canvas');
wallProjCanvas.width = 1024;
wallProjCanvas.height = 640;
const wallProjTex = new THREE.CanvasTexture(wallProjCanvas);

const wallPlants = [];               // {kind, x, y, p, rot, size, falling, vx, vy}
const PLANT_ACTIONS = ['flower', 'fruit', 'leaf', 'fall'];
const PLANT_MAX = 46;
let plantClicks = 0, plantClock = 0, plantAuto = 0;

function addPlant(kind, x, y) {
    wallPlants.push({ kind, x, y, p: 0, rot: Math.random() * Math.PI * 2, size: 0.75 + Math.random() * 0.45, falling: false, vx: 0, vy: 0 });
    // 太滿時讓最早長出來的掉下去
    const standing = wallPlants.filter(o => !o.falling);
    if (standing.length > PLANT_MAX) dropPlant(standing[0]);
}
function dropPlant(o) {
    o.falling = true;
    o.vx = (Math.random() - 0.5) * 90;
    o.vy = 20 + Math.random() * 60;
}
// 從某一點附近掉下幾個花、果、葉
function shakePlants(x, y) {
    wallPlants.filter(o => !o.falling)
        .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))
        .slice(0, 10).forEach(dropPlant);
}
function touchWall(uv) {
    const x = uv ? uv.x * 1024 : 180 + Math.random() * 660;
    const y = uv ? (1 - uv.y) * 640 : 150 + Math.random() * 340;
    const action = PLANT_ACTIONS[plantClicks++ % PLANT_ACTIONS.length];
    if (action === 'fall') shakePlants(x, y);
    else for (let i = 0; i < 5; i++) addPlant(action, x + (i ? (Math.random() - 0.5) * 190 : 0), y + (i ? (Math.random() - 0.5) * 150 : 0));
    return { flower: '開花', fruit: '結果', leaf: '長出新葉', fall: '花、果、葉掉落' }[action];
}

(function buildA6_2_Projection() {
    const gA6_2 = new THREE.Group();
    const mA6_2 = new THREE.Mesh(new THREE.PlaneGeometry(5.05, WALL_HEIGHT - 0.35), new THREE.MeshBasicMaterial({
        map: wallProjTex, transparent: true, opacity: 0.95, depthWrite: false
    }));
    mA6_2.position.y = WALL_HEIGHT * 0.5;
    gA6_2.add(mA6_2);
    mountGroupOnWall(gA6_2, rawNodes.A_INNER_L, rawNodes.A_INNER_M, -1, 0, 0.03);
    registerInteractive(
        gA6_2,
        "A6-2 節氣花果互動投影牆",
        "A 區｜入口＆節氣",
        "藤蔓會自己開花。每觸碰一次，依序開花、結果、長葉，再一次讓花果葉掉落。",
        (uv) => touchWall(uv)
    );
    for (let i = 0; i < 14; i++) addPlant(i % 3 === 2 ? 'fruit' : i % 3 ? 'leaf' : 'flower', 110 + (i * 263) % 820, 140 + (i * 151) % 380);
    wallPlants.forEach(o => { o.p = 1; });
})();

window.testCycleWeather = function () {
    weatherIdx = (weatherIdx + 1) % SOLAR_TERMS_24.length;
    const t = SOLAR_TERMS_24[weatherIdx];
    for (let i = 0; i < 4; i++) addPlant(i % 2 ? 'fruit' : 'flower', 150 + Math.random() * 720, 150 + Math.random() * 340);
    showExhibitInfo(
        `A6-2 節氣切換：【${t.term}】`,
        "A 區｜入口＆節氣",
        `已切換至「${t.term}（${t.date}）」氣候光影，當季盛產「${t.produce}」，適合釀造「${t.ferment}」。`
    );
};

window.testTriggerBloom = function () {
    const what = touchWall(null);
    focusWallView('A6-2');
    showExhibitInfo('A6-2 互動投影牆', "A 區｜入口＆節氣", `牆上的藤蔓${what}了。再按一次會換下一種變化。`);
};

function drawPlant(ctx, o, season) {
    const r = 34 * o.size * (0.2 + 0.8 * o.p);
    const oval = (x, y, rx, ry, a, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); ctx.fill(); };
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.rotate(o.rot);
    if (o.kind === 'flower') {
        const petal = { spring: '#fbc8ab', summer: '#ffb35c', autumn: '#f4a27a', winter: '#fef6f1' }[season];
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; oval(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.52, r * 0.3, a, petal); }
        oval(0, 0, r * 0.28, r * 0.28, 0, '#a6573b');
    } else if (o.kind === 'fruit') {
        oval(0, r * 0.1, r * 0.62, r * 0.7, 0, ['#d27430', '#e0483a', '#f2b134'][Math.floor(o.size * 10) % 3]);
        oval(-r * 0.2, -r * 0.15, r * 0.14, r * 0.2, 0.6, 'rgba(255,255,255,0.55)');
        ctx.strokeStyle = '#5b3a22'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.1, -r); ctx.stroke();
        oval(r * 0.35, -r * 0.82, r * 0.34, r * 0.16, -0.4, '#4fae5c');
    } else {
        oval(0, 0, r, r * 0.45, 0, o.size > 1 ? '#3f9d55' : '#6fc46a');
        ctx.strokeStyle = '#d7f0c8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-r * 0.9, 0); ctx.lineTo(r * 0.9, 0); ctx.stroke();
    }
    ctx.restore();
}

onFrame((dt, timeSec) => {
    const term = SOLAR_TERMS_24[weatherIdx];
    plantAuto += dt;
    if (plantAuto > 1.1) {   // 不用觸碰也會自己生長
        plantAuto = 0;
        const n = plantClock++;
        addPlant(['flower', 'leaf', 'flower', 'fruit', 'flower', 'leaf'][n % 6], 90 + Math.random() * 840, 120 + Math.random() * 440);
        if (n % 9 === 8) wallPlants.filter(o => !o.falling).slice(0, 3).forEach(dropPlant);
    }
    for (let i = wallPlants.length - 1; i >= 0; i--) {
        const o = wallPlants[i];
        o.p = Math.min(1, o.p + dt * 0.8);
        if (!o.falling) continue;
        o.vy += 320 * dt;
        o.x += (o.vx + Math.sin(timeSec * 4 + o.rot) * 40) * dt;
        o.y += o.vy * dt;
        o.rot += dt * 2;
        if (o.y > 700) wallPlants.splice(i, 1);
    }

    const ctx = wallProjCanvas.getContext('2d');
    ctx.clearRect(0, 0, 1024, 640);
    const grad = ctx.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, term.season === 'summer' ? 'rgba(210,116,48,0.32)' : 'rgba(2,170,187,0.3)');
    grad.addColorStop(1, 'rgba(11,173,190,0.14)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 640);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    for (let k = 0; k < 28; k++) {
        const px = (k * 97 + timeSec * 120) % 1024, py = (k * 61 + timeSec * 210) % 640;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 8, py + 18); ctx.stroke();
    }
    ctx.strokeStyle = '#2f7d48';
    ctx.lineWidth = 7;
    for (let v = 0; v < 5; v++) {
        const x = 90 + v * 210;
        ctx.beginPath(); ctx.moveTo(x, 640);
        ctx.bezierCurveTo(x - 110, 450, x + 130, 280, x + Math.sin(timeSec * 0.6 + v) * 30, 90);
        ctx.stroke();
    }
    wallPlants.forEach(o => drawPlant(ctx, o, term.season));
    ctx.fillStyle = '#fef6f1';
    ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(term.term, 512, 64);
    wallProjTex.needsUpdate = true;
});
