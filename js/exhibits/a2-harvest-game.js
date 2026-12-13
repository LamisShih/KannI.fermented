"use strict";

// 4.4B A2 北側長牆（12.68m）：實體感應展台竹籃 × 台灣盛產蔬果接取體感互動遊戲（接蔬菜加分・躲雜物扣分・強化發酵生命值）

const a2GameState = {
    active: false,
    timeLeft: 25.0,
    score: 0,
    basketX: 0.5, // 0 ~ 1 正規化水平座標
    items: [],
    popups: [],
    spawnTimer: 0,
    lastResult: null,
    basketLift: 0 // 0 = 放回展台, 1 = 觀眾拿起騰空浮起
};

const A2_FALLING_CATALOG = [
    // 盛產蔬菜（加分）
    { name: "高麗菜", pts: 15, isGood: true, color: "#84cc16", accent: "#ecfccb", radius: 34, shape: "cabbage" },
    { name: "白蘿蔔", pts: 12, isGood: true, color: "#f8fafc", accent: "#4ade80", radius: 30, shape: "radish" },
    { name: "金鑽鳳梨", pts: 20, isGood: true, color: "#facc15", accent: "#15803d", radius: 34, shape: "pineapple" },
    { name: "青梅", pts: 10, isGood: true, color: "#a3e635", accent: "#3f6212", radius: 26, shape: "plum" },
    { name: "紅辣椒", pts: 15, isGood: true, color: "#ef4444", accent: "#16a34a", radius: 28, shape: "chili" },
    // 雜物（扣分）
    { name: "枯枝", pts: -15, isGood: false, color: "#78350f", accent: "#451a03", radius: 30, shape: "branch" },
    { name: "石塊", pts: -15, isGood: false, color: "#64748b", accent: "#334155", radius: 30, shape: "rock" },
    { name: "塑膠袋", pts: -15, isGood: false, color: "#e2e8f0", accent: "#94a3b8", radius: 32, shape: "bag" },
    { name: "腐爛菜葉", pts: -15, isGood: false, color: "#713f12", accent: "#3f6212", radius: 30, shape: "rotten" }
];

const a2DigitalCanvas = document.createElement('canvas');
a2DigitalCanvas.width = 1600;
a2DigitalCanvas.height = 680;
const a2DigitalTex = new THREE.CanvasTexture(a2DigitalCanvas);

let a2PhysicalBasketMesh = null;
let a2PedestalRingMat = null;

window.startA2HarvestGame = function () {
    focusWallView('A2');
    a2GameState.active = true;
    a2GameState.timeLeft = 25.0;
    a2GameState.score = 0;
    a2GameState.basketX = 0.5;
    a2GameState.items = [];
    a2GameState.popups = [];
    a2GameState.spawnTimer = 0.2;
    const badge = document.getElementById('a2-game-badge');
    if (badge) badge.textContent = "採收中!";
    showExhibitInfo(
        "🧺 A2 實體竹籃體感採收啟動！（25 秒限時）",
        "A 區｜入口＆節氣互動體感遊戲",
        "在 A2 牆面左右移動（或按 ← → 方向鍵）接住盛產蔬菜，接到的分數就是你的生命值。"
    );
};

function finishA2HarvestGame() {
    a2GameState.active = false;
    const badge = document.getElementById('a2-game-badge');
    if (badge) badge.textContent = "再玩一局";

    const earnedHP = a2GameState.score;
    a2GameState.lastResult = { score: a2GameState.score, earnedHP };
    awardStat('hp', Math.max(player.hp, 100 + earnedHP), 'A2 節氣採收');
}

// 支援鍵盤左右方向鍵 / A D 移動實體竹籃
const a2KeysHeld = { left: false, right: false };
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') a2KeysHeld.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') a2KeysHeld.right = true;
});
window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') a2KeysHeld.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') a2KeysHeld.right = false;
});

// 滑鼠或手指在畫面移動時即時控制竹籃位置（遊戲進行中）
renderer.domElement.addEventListener('pointermove', (e) => {
    if (!a2GameState.active) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    const screenHit = hits.find(h => h.object.name === 'A2_GAME_SCREEN');
    if (screenHit && screenHit.uv) {
        a2GameState.basketX = Math.max(0.08, Math.min(0.92, screenHit.uv.x));
    } else {
        // 若游標在畫面其他區域亦平滑對應螢幕水平比例，確保操控流暢不卡頓
        const normX = (e.clientX - rect.left) / rect.width;
        a2GameState.basketX = Math.max(0.08, Math.min(0.92, normX));
    }
});

(function buildA2_BasketsAndDigitalWall() {
    const g = new THREE.Group();

    // 1. 中央大型「接蔬菜・躲雜物」體感互動投影牆
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 1.92, 0.04);

    const frame = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 3.15, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x512a1d, roughness: 0.6 })
    );
    screenGroup.add(frame);

    const screenPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(6.95, 2.92),
        new THREE.MeshBasicMaterial({ map: a2DigitalTex })
    );
    screenPlane.name = 'A2_GAME_SCREEN';
    screenPlane.position.z = 0.045;
    screenPlane.userData.exhibitInfo = {
        title: "A2 台灣盛產蔬果採收體感互動牆",
        zone: "A 區｜入口＆節氣互動遊戲",
        desc: "拿起竹編籃左右移動接住高麗菜、白蘿蔔、金鑽鳳梨，避開枯枝與塑膠袋，累積生命值。",
        onClickCallback: (uv) => {
            if (!a2GameState.active) {
                startA2HarvestGame();
            } else if (uv) {
                a2GameState.basketX = Math.max(0.08, Math.min(0.92, uv.x));
            }
        }
    };
    interactiveMeshes.push(screenPlane);
    screenGroup.add(screenPlane);
    g.add(screenGroup);

    // 2. 設置於 A2 正前方的「木質體感感應展台」與「可拿起之實體竹編採收籃」
    const sensorStation = new THREE.Group();
    sensorStation.position.set(0, 0, 1.85); // 距離 A2 牆面 1.85m 處，方便觀眾站立拿取竹籃

    // 木質感應底座台
    const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.72, 0.72),
        new THREE.MeshStandardMaterial({ color: THEME.brick, roughness: 0.65 })
    );
    pedestal.position.y = 0.36;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    sensorStation.add(pedestal);

    // 桌面發光感應區光圈
    a2PedestalRingMat = new THREE.MeshBasicMaterial({ color: 0x02aabb, side: THREE.DoubleSide });
    const sensorPad = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.42, 32),
        a2PedestalRingMat
    );
    sensorPad.rotation.x = -Math.PI / 2;
    sensorPad.position.set(0, 0.73, 0);
    sensorStation.add(sensorPad);

    // 展台前方操作解說牌
    const sc = document.createElement('canvas');
    sc.width = 560;
    sc.height = 170;
    const sctx = sc.getContext('2d');
    sctx.fillStyle = THEME.paper;
    sctx.fillRect(0, 0, 560, 170);
    sctx.fillStyle = THEME.ink;
    sctx.textAlign = 'center';
    sctx.font = `700 54px ${FONT_SERIF}`;
    sctx.fillText('節 氣 採 收', 280, 84);
    sctx.fillStyle = THEME.brick;
    sctx.font = `500 26px ${FONT_SANS}`;
    sctx.fillText('接住盛產，惜食從這裡開始', 280, 136);

    const stationPlaque = new THREE.Mesh(
        new THREE.PlaneGeometry(1.55, 0.47),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc) })
    );
    stationPlaque.position.set(0, 0.42, 0.37);
    sensorStation.add(stationPlaque);

    // 實體竹編採收籃（玩家點擊後會騰空浮起並隨左右移動連動牆面籃子）
    a2PhysicalBasketMesh = new THREE.Group();
    a2PhysicalBasketMesh.position.set(0, 0.90, 0);

    const basketBody = createWovenBasket(0.36, 0.25, 0.34, 0, 0);
    a2PhysicalBasketMesh.add(basketBody);

    // 竹編提把拱弧
    const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.34, 0.018, 8, 24, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0x974f35, roughness: 0.8 })
    );
    handle.position.y = 0.16;
    a2PhysicalBasketMesh.add(handle);

    sensorStation.add(a2PhysicalBasketMesh);

    sensorStation.traverse(ch => {
        if (ch.isMesh) {
            ch.userData.exhibitInfo = {
                title: "A2 實體竹編採收籃體感控制器",
                zone: "A 區｜入口＆節氣互動體感區",
                desc: "拿起竹編採收籃，左右移動控制大螢幕接住盛產蔬菜，累積生命值。",
                onClickCallback: () => startA2HarvestGame()
            };
            interactiveMeshes.push(ch);
        }
    });

    g.add(sensorStation);

    // 3. 左右兩側對稱呼應的不規則立體竹編籃＆豐收蔬果群（與數位螢幕左右並陳不重疊）
    [-1, 1].forEach(side => {
        const sideGroup = new THREE.Group();
        sideGroup.position.set(side * 4.7, 0, 0.05);

        const woodMat = new THREE.MeshStandardMaterial({ color: 0xfbccb1, roughness: 0.88 });
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.35 * side, 0.35, 0.04),
            new THREE.Vector3(0.15 * side, 1.65, 0.12),
            new THREE.Vector3(-0.20 * side, 2.95, 0.08)
        ]);
        const branch = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.035, 7, false), woodMat);
        sideGroup.add(branch);

        const wallBaskets = [
            { x: -0.25 * side, y: 2.72, z: 0.16, rT: 0.30, rB: 0.20, h: 0.15, tx: 1.15, tz: 0.28 * side, kind: side < 0 ? 'garlic' : 'tomato' },
            { x: 0.32 * side, y: 2.12, z: 0.19, rT: 0.34, rB: 0.22, h: 0.16, tx: 1.20, tz: -0.32 * side, kind: 'chili' },
            { x: -0.18 * side, y: 1.48, z: 0.21, rT: 0.32, rB: 0.21, h: 0.16, tx: 1.12, tz: 0.25 * side, kind: side < 0 ? 'tomato' : 'garlic' }
        ];
        wallBaskets.forEach(b => {
            const basket = createWovenBasket(b.rT, b.rB, b.h, b.tx, b.tz);
            basket.position.set(b.x, b.y, b.z);
            const prod = createProduceItems(b.kind);
            prod.position.set(0, 0.02, 0.04);
            basket.add(prod);
            sideGroup.add(basket);
        });

        const floorBasket = createWovenBasket(0.38, 0.28, 0.42, 0.04, -0.06 * side);
        floorBasket.position.set(-0.22 * side, 0.21, 0.42);
        const floorProd = createProduceItems(side < 0 ? 'tomato' : 'garlic');
        floorProd.position.y = 0.18;
        floorBasket.add(floorProd);
        sideGroup.add(floorBasket);

        const cab = createProduceItems('cabbage');
        cab.position.set(0.38 * side, 0.16, 0.38);
        sideGroup.add(cab);

        sideGroup.traverse(ch => {
            if (ch.isMesh) {
                ch.userData.exhibitInfo = {
                    title: `A2 ${side < 0 ? '左側' : '右側'}盛產蔬果竹編籃裝置`,
                    zone: "A 區｜入口＆節氣",
                    desc: "竹編籃盛裝剛採收的番茄、辣椒、蒜頭與高麗菜，呼應中央的接蔬菜遊戲。",
                    onClickCallback: () => startA2HarvestGame()
                };
                interactiveMeshes.push(ch);
            }
        });

        g.add(sideGroup);
    });

    mountGroupOnWall(g, rawNodes.A_TL, rawNodes.A_TR, 1, 0, 0.02);
    scene.add(g);
})();

window.testA2Interactive = function () {
    startA2HarvestGame();
};


// ---- 每一格畫面的動畫 ----
onFrame((dt, timeSec) => {
// 1B. A2 實體竹籃體感接蔬菜遊戲邏輯與投影畫面即時渲染
if (a2GameState.active) {
    if (a2KeysHeld.left) a2GameState.basketX = Math.max(0.08, a2GameState.basketX - dt * 0.85);
    if (a2KeysHeld.right) a2GameState.basketX = Math.min(0.92, a2GameState.basketX + dt * 0.85);

    a2GameState.spawnTimer -= dt;
    if (a2GameState.spawnTimer <= 0) {
        a2GameState.spawnTimer = 0.42 + Math.random() * 0.35;
        const tpl = A2_FALLING_CATALOG[Math.floor(Math.random() * A2_FALLING_CATALOG.length)];
        a2GameState.items.push({
            ...tpl,
            x: 140 + Math.random() * 1320,
            y: 95,
            vy: 230 + Math.random() * 130,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 3
        });
    }

    const basketCanvasX = a2GameState.basketX * 1600;
    const basketCanvasY = 585;
    for (let i = a2GameState.items.length - 1; i >= 0; i--) {
        const it = a2GameState.items[i];
        it.y += it.vy * dt;
        it.rot += it.vrot * dt;

        if (Math.abs(it.x - basketCanvasX) < 115 && Math.abs(it.y - basketCanvasY) < 58) {
            const pts = isSpoiler() && it.shape === 'rotten' ? 15 : it.pts;
            a2GameState.score = Math.max(0, a2GameState.score + pts);
            a2GameState.popups.push({
                x: it.x,
                y: basketCanvasY - 45,
                text: `${it.name} ${pts > 0 ? '+' + pts : pts}`,
                color: it.isGood ? '#56c6d2' : '#fbccb1',
                life: 1.0
            });
            a2GameState.items.splice(i, 1);
            continue;
        }
        if (it.y > 710) {
            a2GameState.items.splice(i, 1);
        }
    }

}

const targetLift = a2GameState.active ? 1 : 0;
a2GameState.basketLift += (targetLift - a2GameState.basketLift) * 0.14;
if (a2PhysicalBasketMesh) {
    a2PhysicalBasketMesh.position.y = 0.90 + a2GameState.basketLift * 0.28 + (a2GameState.active ? Math.sin(timeSec * 6) * 0.025 : 0);
    a2PhysicalBasketMesh.position.x = (a2GameState.basketX - 0.5) * 1.45 * a2GameState.basketLift;
    a2PhysicalBasketMesh.rotation.z = -(a2GameState.basketX - 0.5) * 0.35 * a2GameState.basketLift;
}
if (a2PedestalRingMat) {
    a2PedestalRingMat.color.setHex(a2GameState.active ? 0xd47b3b : 0x02aabb);
}

const a2Ctx = a2DigitalCanvas.getContext('2d');
const skyGrad = a2Ctx.createLinearGradient(0, 0, 0, 680);
skyGrad.addColorStop(0, '#48261a');
skyGrad.addColorStop(0.65, '#552d1e');
skyGrad.addColorStop(1, '#502a1c');
a2Ctx.fillStyle = skyGrad;
a2Ctx.fillRect(0, 0, 1600, 680);

a2Ctx.fillStyle = '#a6573b';
a2Ctx.fillRect(0, 0, 1600, 74);
a2Ctx.fillStyle = '#fef6f1';
a2Ctx.font = 'bold 30px "Noto Sans TC", sans-serif';
a2Ctx.textAlign = 'left';
a2Ctx.fillText('節氣採收', 28, 48);

a2Ctx.textAlign = 'right';
a2Ctx.fillStyle = '#fbccb1';
a2Ctx.fillText(
    a2GameState.active
        ? `⏱ 剩餘 ${a2GameState.timeLeft.toFixed(1)}s ｜ 得分：${a2GameState.score} 分`
        : `生命值：${player.hp}（${playerFermentRank}）`,
    1570,
    48
);

a2GameState.items.forEach(it => {
    a2Ctx.save();
    a2Ctx.translate(it.x, it.y);
    a2Ctx.rotate(it.rot);
    drawCatchItem(a2Ctx, it);
    a2Ctx.restore();
});

const bx = a2GameState.basketX * 1600;
const by = 595;
a2Ctx.fillStyle = '#fbccb1';
a2Ctx.beginPath();
a2Ctx.moveTo(bx - 105, by - 28);
a2Ctx.lineTo(bx + 105, by - 28);
a2Ctx.lineTo(bx + 78, by + 42);
a2Ctx.lineTo(bx - 78, by + 42);
a2Ctx.closePath();
a2Ctx.fill();
a2Ctx.strokeStyle = '#fbccb1';
a2Ctx.lineWidth = 5;
a2Ctx.stroke();
a2Ctx.fillStyle = '#502a1c';
a2Ctx.font = 'bold 22px "Noto Sans TC", sans-serif';
a2Ctx.textAlign = 'center';


for (let i = a2GameState.popups.length - 1; i >= 0; i--) {
    const p = a2GameState.popups[i];
    p.y -= 55 * dt;
    p.life -= dt * 1.1;
    if (p.life <= 0) {
        a2GameState.popups.splice(i, 1);
        continue;
    }
    a2Ctx.save();
    a2Ctx.globalAlpha = Math.max(0, p.life);
    a2Ctx.fillStyle = p.color;
    a2Ctx.font = '900 28px "Noto Sans TC", sans-serif';
    a2Ctx.textAlign = 'center';
    a2Ctx.fillText(p.text, p.x, p.y);
    a2Ctx.restore();
}

if (!a2GameState.active) {
    a2Ctx.fillStyle = 'rgba(72, 38, 26, 0.72)';
    a2Ctx.fillRect(260, 185, 1080, 290);
    a2Ctx.strokeStyle = '#fbc8ab';
    a2Ctx.lineWidth = 4;
    a2Ctx.strokeRect(260, 185, 1080, 290);
    a2Ctx.textAlign = 'center';
    a2Ctx.fillStyle = '#fbc8ab';
    a2Ctx.font = '900 38px "Noto Sans TC", sans-serif';
    a2Ctx.fillText(
        a2GameState.lastResult
            ? `本次採收 ${a2GameState.lastResult.score} 分 → 生命值 ${player.hp}`
            : '拿起竹籃，接住這一季的盛產',
        800,
        275
    );
    a2Ctx.fillStyle = '#fde3d5';
    a2Ctx.font = '24px "Noto Sans TC", sans-serif';
    a2Ctx.fillText(isSpoiler() ? '蔬果與腐葉入籃得分' : '蔬果入籃得分，雜物入籃扣分', 800, 340);
    a2Ctx.fillStyle = '#56c6d2';
    a2Ctx.font = 'bold 26px "Noto Sans TC", sans-serif';
    a2Ctx.fillText('25 秒', 800, 410);
}
a2DigitalTex.needsUpdate = true;
});

// 掉落物的圖像（蔬果與雜物都畫出實際樣貌）
function drawCatchItem(ctx, it) {
    const r = it.radius * 1.35;
    const oval = (x, y, rx, ry, color, rot = 0) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x * r, y * r, rx * r, ry * r, rot, 0, Math.PI * 2); ctx.fill(); };
    const poly = (pts, color) => { ctx.fillStyle = color; ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x * r, y * r)); ctx.closePath(); ctx.fill(); };
    const line = (pts, color, w) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x * r, y * r)); ctx.stroke(); };
    switch (it.shape) {
        case 'cabbage': oval(0, 0, 1, 0.92, '#8fbb55'); oval(0, -0.05, 0.72, 0.7, '#b7d67c'); oval(0, -0.1, 0.42, 0.45, '#dcecae'); line([[0, 0.9], [0, -0.2]], '#f2f7dc', 4); break;
        case 'radish': poly([[-0.45, -0.3], [0.45, -0.3], [0.05, 1.15]], '#f7f4ea'); oval(0, -0.3, 0.45, 0.25, '#f7f4ea'); [-0.5, 0, 0.5].forEach(x => oval(x * 0.7, -0.9, 0.18, 0.5, '#5c9a3f', x)); break;
        case 'pineapple': oval(0, 0.2, 0.65, 0.85, '#e3b02b'); line([[-0.5, -0.2], [0.4, 0.8]], '#a7741a', 3); line([[0.5, -0.2], [-0.4, 0.8]], '#a7741a', 3); [-0.6, -0.25, 0.1, 0.45].forEach(a => oval(a * 0.6, -0.85, 0.12, 0.45, '#4f7a2e', a)); break;
        case 'plum': oval(0, 0.05, 0.85, 0.82, '#98b64a'); line([[0, -0.7], [0.12, 0.6]], '#6f8a30', 3); oval(0.4, -0.85, 0.35, 0.17, '#4f7a2e', -0.5); break;
        case 'chili': line([[-0.55, -0.5], [-0.1, 0.25], [0.75, 0.75]], '#c6302b', r * 0.42); line([[-0.6, -0.55], [-0.85, -0.9]], '#4f7a2e', 7); break;
        case 'branch': line([[-1, 0.6], [1, -0.5]], '#6d4526', 10); line([[-0.2, 0.15], [-0.35, -0.7]], '#6d4526', 6); line([[0.3, -0.1], [0.85, 0.45]], '#6d4526', 5); break;
        case 'rock': poly([[-0.9, 0.3], [-0.5, -0.6], [0.3, -0.75], [0.95, 0], [0.6, 0.7], [-0.4, 0.75]], '#7b8288'); poly([[-0.5, -0.6], [0.3, -0.75], [0.1, -0.1]], '#9aa1a6'); break;
        case 'bag': poly([[-0.7, -0.4], [-0.45, -1], [-0.2, -0.4], [0.2, -0.4], [0.45, -1], [0.7, -0.4], [0.85, 0.85], [0, 0.65], [-0.85, 0.85]], '#dfe6ea'); line([[-0.3, -0.1], [0.1, 0.5]], '#9fb0ba', 3); break;
        default: oval(0, 0, 1, 0.6, '#7a5a26', 0.4); line([[-0.8, -0.35], [0.8, 0.35]], '#3f3116', 4); oval(0.2, -0.1, 0.18, 0.12, '#332510'); oval(-0.4, 0.05, 0.14, 0.1, '#56683a');
    }
}
