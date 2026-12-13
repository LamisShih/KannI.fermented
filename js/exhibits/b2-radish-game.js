"use strict";

// =========================================================================
// 五-B、 B2 牆面：三人同時免排隊「開蘿蔔飛船攻擊壞菌彈幕」數位互動裝置
// =========================================================================
const B2_LANES_META = [
    { idx: 0, label: "1P 飛船", color: '#02aabb', glow: "rgba(86, 198, 210, 0.35)", shipName: "白玉蘿蔔號", keyLeft: "KeyA", keyRight: "KeyD", keyFire: "KeyW" },
    { idx: 1, label: "2P 飛船", color: '#d27430', glow: "rgba(93, 200, 211, 0.35)", shipName: "青翠蘿蔔號", keyLeft: "ArrowLeft", keyRight: "ArrowRight", keyFire: "ArrowUp" },
    { idx: 2, label: "3P 飛船", color: '#fbc8ab', glow: "rgba(212, 123, 59, 0.35)", shipName: "金黃蘿蔔號", keyLeft: "Numpad4", keyRight: "Numpad6", keyFire: "Numpad8" }
];

const b2BarrageState = {
    active: false,
    timeLeft: 30,
    wave: 1,
    score: 0,
    players: [
        { x: 0.18, vx: 0, moveDir: 0, fireCooldown: 0, kills: 0, bullets: [] },
        { x: 0.50, vx: 0, moveDir: 0, fireCooldown: 0, kills: 0, bullets: [] },
        { x: 0.82, vx: 0, moveDir: 0, fireCooldown: 0, kills: 0, bullets: [] }
    ],
    badGerms: [],
    spawnTimer: 0.3,
    burstWaves: []
};

const b2WallCanvas = document.createElement('canvas');
b2WallCanvas.width = 1800;
b2WallCanvas.height = 820;
const b2WallTex = new THREE.CanvasTexture(b2WallCanvas);

const b2StationShipMeshes = [];
const b2StationStickMeshes = [];
const b2KeysDown = new Set();

window.addEventListener('keydown', (e) => {
    b2KeysDown.add(e.code);
    if (b2BarrageState.active && (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp' || e.code === 'Numpad8')) {
        b2BarrageState.players.forEach(p => {
            if (p.fireCooldown <= 0) {
                p.bullets.push({ x: p.x, y: 650, vy: -760 });
                p.fireCooldown = 0.22;
            }
        });
    }
});

window.addEventListener('keyup', (e) => {
    b2KeysDown.delete(e.code);
});

function fireB2PlayerBullet(pIdx) {
    const p = b2BarrageState.players[pIdx];
    if (!p) return;
    p.bullets.push({ x: p.x, y: 650, vy: -780 });
    p.bullets.push({ x: Math.max(0.06, p.x - 0.022), y: 662, vy: -750 });
    p.bullets.push({ x: Math.min(0.94, p.x + 0.022), y: 662, vy: -750 });
    p.fireCooldown = 0.16;
}

function stepB2StationControl(pIdx, dirAction) {
    if (!b2BarrageState.active) { window.startB2RadishBarrageGame(); return; }
    const p = b2BarrageState.players[pIdx];
    if (!p) return;

    if (dirAction === 'left') {
        p.x = Math.max(0.07, p.x - 0.065);
        p.moveDir = -1;
    } else if (dirAction === 'right') {
        p.x = Math.min(0.93, p.x + 0.065);
        p.moveDir = 1;
    } else if (dirAction === 'fire') {
        fireB2PlayerBullet(pIdx);
    }
    const meta = B2_LANES_META[pIdx];
    showExhibitInfo(
        `🚀 B2 控制台 ${meta.label}（${meta.shipName}）操作中`,
        "B2 三人同時免排隊彈幕互動區",
        `${meta.label} 已於獨立控制區啟動蘿蔔飛船彈幕！1P/2P/3P 三組控制台可同時操控，無須排隊等待。`
    );
}

window.startB2RadishBarrageGame = function () {
    focusWallView('B2');
    b2BarrageState.active = true;
    b2BarrageState.timeLeft = 30;
    b2BarrageState.score = 0;
    b2BarrageState.badGerms.length = 0;
    b2BarrageState.wave = 1;
    b2BarrageState.spawnTimer = 0.15;
    for (let k = 0; k < 5; k++) {
        b2BarrageState.badGerms.push({
            x: 240 + k * 310,
            y: 170 + (k % 2) * 55,
            vx: (k % 2 === 0 ? 1 : -1) * 95,
            vy: 28,
            hp: 30,
            maxHp: 30,
            kind: b2FoeName(k % 2)
        });
    }
    b2BarrageState.players.forEach((p, idx) => {
        fireB2PlayerBullet(idx);
    });
    const badge = document.getElementById('b2-game-badge');
    if (badge) badge.textContent = "3人激戰中";
    showExhibitInfo(
        "🚀 B2 開蘿蔔飛船攻擊壞菌彈幕（3 人同時免排隊）！",
        "B2 數位互動裝置 × 三組獨立控制區",
        "B2 牆面已啟動蘿蔔飛船彈幕戰場！前方設有 1P、2P、3P 三組獨立控制區，三位觀展者可同時操控蘿蔔飛船發射淨化彈幕擊退壞菌，不用排隊！"
    );
};

function renderB2BarrageCanvas(timeSec) {
    const ctx = b2WallCanvas.getContext('2d');
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 820);
    bgGrad.addColorStop(0, '#015159');
    bgGrad.addColorStop(0.6, '#015e67');
    bgGrad.addColorStop(1, '#015c65');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1800, 820);

    // 微觀菌落網格背景
    ctx.strokeStyle = 'rgba(93, 200, 211, 0.10)';
    ctx.lineWidth = 2;
    for (let gx = 0; gx <= 1800; gx += 90) {
        ctx.beginPath();
        ctx.moveTo(gx, 86);
        ctx.lineTo(gx, 740);
        ctx.stroke();
    }

    // 三道獨立玩家跑道分隔線（1P / 2P / 3P 免排隊分區）
    [0, 1, 2].forEach(idx => {
        const meta = B2_LANES_META[idx];
        const lx = idx * 600;
        ctx.fillStyle = meta.glow;
        ctx.globalAlpha = 0.14;
        ctx.fillRect(lx + 6, 92, 588, 642);
        ctx.globalAlpha = 1;

        if (idx > 0) {
            ctx.strokeStyle = 'rgba(162, 169, 170, 0.35)';
            ctx.setLineDash([12, 10]);
            ctx.beginPath();
            ctx.moveTo(lx, 92);
            ctx.lineTo(lx, 740);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    });

    // 頂部戰況與三玩家即時分數列
    ctx.fillStyle = '#01646e';
    ctx.fillRect(16, 14, 1768, 68);
    ctx.strokeStyle = '#5dc8d3';
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 14, 1768, 68);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px "Noto Sans TC", sans-serif';
    ctx.fillText(`蘿蔔飛船｜攻擊${factionInfo().foe}　剩 ${Math.max(0, Math.ceil(b2BarrageState.timeLeft))} 秒`, 36, 57);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fbccb1';
    ctx.fillText(
        `總淨化積分：${b2BarrageState.score}  ｜  1P:${b2BarrageState.players[0].kills}  2P:${b2BarrageState.players[1].kills}  3P:${b2BarrageState.players[2].kills}`,
        1764,
        57
    );

    // 繪製壞菌敵軍
    b2BarrageState.badGerms.forEach(g => {
        ctx.save();
        ctx.translate(g.x, g.y);

        // 鋸齒狀壞菌體
        ctx.fillStyle = '#af684f';
        ctx.beginPath();
        const spikes = 12;
        for (let s = 0; s < spikes * 2; s++) {
            const ang = (s / (spikes * 2)) * Math.PI * 2 + timeSec * 2.2;
            const rad = s % 2 === 0 ? 34 : 20;
            const px = Math.cos(ang) * rad;
            const py = Math.sin(ang) * rad;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fbccb1';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 壞菌怒目表情
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-9, -4, 5, 0, Math.PI * 2);
        ctx.arc(9, -4, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#014b52';
        ctx.beginPath();
        ctx.arc(-9, -3, 2.5, 0, Math.PI * 2);
        ctx.arc(9, -3, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // 血條
        const hpRatio = Math.max(0, g.hp / g.maxHp);
        ctx.fillStyle = 'rgba(1, 88, 97, 0.85)';
        ctx.fillRect(-28, -46, 56, 8);
        ctx.fillStyle = '#fbccb1';
        ctx.fillRect(-28, -46, 56 * hpRatio, 8);

        ctx.fillStyle = '#fddfce';
        ctx.font = 'bold 15px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(g.kind, 0, 48);
        ctx.restore();
    });

    // 繪製三位玩家的蘿蔔飛船與向上射出的淨化彈幕
    b2BarrageState.players.forEach((p, idx) => {
        const meta = B2_LANES_META[idx];
        const px = p.x * 1800;
        const py = 685;

        // 彈幕光彈
        p.bullets.forEach(b => {
            const bx = b.x * 1800;
            ctx.save();
            ctx.fillStyle = meta.color;
            ctx.shadowColor = meta.color;
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.ellipse(bx, b.y, 7, 18, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        // 蘿蔔飛船本體：綠色蘿蔔葉尾翼 + 圓潤白玉蘿蔔機身 + 駕駛艙窗
        ctx.save();
        ctx.translate(px, py);

        // 推進火焰
        const flameH = 16 + Math.sin(timeSec * 28 + idx) * 6;
        ctx.fillStyle = '#5dc8d3';
        ctx.beginPath();
        ctx.moveTo(-12, 34);
        ctx.lineTo(0, 34 + flameH);
        ctx.lineTo(12, 34);
        ctx.closePath();
        ctx.fill();

        // 蘿蔔綠葉機翼
        ctx.fillStyle = '#23b5c4';
        [-18, 0, 18].forEach((ox, li) => {
            ctx.beginPath();
            ctx.ellipse(ox * 0.85, -34, 9, 20, (li - 1) * 0.35, 0, Math.PI * 2);
            ctx.fill();
        });

        // 蘿蔔飛船機身
        ctx.fillStyle = '#fef6f1';
        ctx.beginPath();
        ctx.moveTo(0, -28);
        ctx.quadraticCurveTo(32, -4, 16, 34);
        ctx.lineTo(-16, 34);
        ctx.quadraticCurveTo(-32, -4, 0, -28);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 4;
        ctx.stroke();

        // 玩家專屬色彩駕駛艙
        ctx.fillStyle = meta.color;
        ctx.beginPath();
        ctx.arc(0, 4, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 17px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${meta.label}・${p.kills}擊`, 0, 62);
        ctx.restore();
    });

    // 擊中光波特效
    b2BarrageState.burstWaves.forEach(bw => {
        ctx.save();
        ctx.strokeStyle = bw.color;
        ctx.globalAlpha = Math.max(0, bw.alpha);
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(bw.x, bw.y, bw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    });

    // 底部三區獨立控制狀態列
    ctx.fillStyle = 'rgba(1, 88, 97, 0.88)';
    ctx.fillRect(16, 744, 1768, 62);
    [0, 1, 2].forEach(idx => {
        const meta = B2_LANES_META[idx];
        ctx.fillStyle = meta.color;
        ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
            `${meta.label}｜${meta.shipName}`,
            300 + idx * 600,
            782
        );
    });

    b2WallTex.needsUpdate = true;
}

(function buildB2_ThreePlayerRadishBarrageStation() {
    const g = new THREE.Group();

    // 1. B2 牆面大型三人彈幕投影螢幕
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 2.02, 0.04);

    const frame = new THREE.Mesh(
        new THREE.BoxGeometry(11.4, 3.38, 0.09),
        new THREE.MeshStandardMaterial({ color: 0x016872, roughness: 0.5 })
    );
    screenGroup.add(frame);

    const screenPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(11.12, 3.12),
        new THREE.MeshBasicMaterial({ map: b2WallTex })
    );
    screenPlane.position.z = 0.05;
    screenPlane.userData.exhibitInfo = {
        title: "B2 開蘿蔔飛船攻擊壞菌彈幕互動牆（3 人同時免排隊）",
        zone: "B2 數位互動裝置",
        desc: "支援 1P、2P、3P 三位觀展者同時操控蘿蔔飛船發射淨化彈幕攻擊壞菌！點擊牆面或前方任一控制區即可立即開火。",
        onClickCallback: (uv) => {
            if (!b2BarrageState.active) {
                startB2RadishBarrageGame();
            } else if (uv) {
                const pIdx = uv.x < 0.333 ? 0 : (uv.x < 0.666 ? 1 : 2);
                b2BarrageState.players[pIdx].x = Math.max(0.07, Math.min(0.93, uv.x));
                fireB2PlayerBullet(pIdx);
            }
        }
    };
    interactiveMeshes.push(screenPlane);
    screenGroup.add(screenPlane);
    g.add(screenGroup);

    // 2. B2 前方建置「三個獨立控制區（1P / 2P / 3P）」，讓三位參觀者同時進行遊戲不用排隊
    const consoleDeckGroup = new THREE.Group();
    consoleDeckGroup.position.set(0, 0, 1.35);

    [0, 1, 2].forEach(idx => {
        const meta = B2_LANES_META[idx];
        const cx = (idx - 1) * 3.45;
        const unit = new THREE.Group();
        unit.position.set(cx, 0, 0);

        // 獨立控制機台底座
        const cabinet = new THREE.Mesh(
            new THREE.BoxGeometry(2.65, 0.84, 0.78),
            new THREE.MeshStandardMaterial({ color: THEME.teal, roughness: 0.55 })
        );
        cabinet.position.y = 0.42;
        cabinet.castShadow = true;
        cabinet.receiveShadow = true;
        unit.add(cabinet);

        // 玩家專屬色彩燈條邊框
        const accentStrip = new THREE.Mesh(
            new THREE.BoxGeometry(2.68, 0.06, 0.80),
            new THREE.MeshBasicMaterial({ color: new THREE.Color(meta.color) })
        );
        accentStrip.position.y = 0.85;
        unit.add(accentStrip);

        // 控制區編號與操作提示牌
        const cc = document.createElement('canvas');
        cc.width = 512;
        cc.height = 160;
        const cctx = cc.getContext('2d');
        cctx.fillStyle = '#015861';
        cctx.fillRect(0, 0, 512, 160);
        cctx.strokeStyle = meta.color;
        cctx.lineWidth = 8;
        cctx.strokeRect(4, 4, 504, 152);
        cctx.fillStyle = meta.color;
        cctx.textAlign = 'center';
        cctx.font = `900 76px ${FONT_SANS}`;
        cctx.fillText(meta.label, 256, 90);
        cctx.fillStyle = '#f7fcfd';
        cctx.font = `500 32px ${FONT_SANS}`;
        cctx.fillText(meta.shipName, 256, 140);

        const sign = new THREE.Mesh(
            new THREE.PlaneGeometry(1.95, 0.61),
            new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cc) })
        );
        sign.position.set(0, 0.46, 0.40);
        unit.add(sign);

        // 左移按鍵（左側綠/藍/黃方塊）
        const leftBtn = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.08, 0.32),
            new THREE.MeshStandardMaterial({ color: 0x017f8c, roughness: 0.4 })
        );
        leftBtn.position.set(-0.75, 0.90, 0.05);
        leftBtn.userData.exhibitInfo = {
            title: `B2 控制區 ${idx + 1}（${meta.label}）◀ 向左移動`,
            zone: "B2 三人同時免排隊彈幕控制區",
            desc: `操控 ${meta.label}（${meta.shipName}）向左移動並發射彈幕！`,
            onClickCallback: () => stepB2StationControl(idx, 'left')
        };
        interactiveMeshes.push(leftBtn);
        unit.add(leftBtn);

        // 中央蘿蔔飛船操控搖桿／發射鍵
        const stickGroup = new THREE.Group();
        stickGroup.position.set(0, 0.90, 0.05);

        const stickBase = new THREE.Mesh(
            new THREE.CylinderGeometry(0.14, 0.16, 0.06, 18),
            new THREE.MeshStandardMaterial({ color: 0x015861, roughness: 0.5 })
        );
        stickBase.position.y = 0.03;
        stickGroup.add(stickBase);

        const stickShaft = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, 0.22, 12),
            new THREE.MeshStandardMaterial({ color: 0xfde3d5, metalness: 0.6, roughness: 0.3 })
        );
        stickShaft.position.y = 0.14;
        stickGroup.add(stickShaft);

        const fireCap = new THREE.Mesh(
            new THREE.SphereGeometry(0.085, 14, 14),
            new THREE.MeshStandardMaterial({ color: new THREE.Color(meta.color), roughness: 0.3 })
        );
        fireCap.position.y = 0.26;
        stickGroup.add(fireCap);

        stickGroup.traverse(ch => {
            if (ch.isMesh) {
                ch.userData.exhibitInfo = {
                    title: `B2 控制區 ${idx + 1}（${meta.label}）🚀 發射蘿蔔彈幕`,
                    zone: "B2 三人同時免排隊彈幕控制區",
                    desc: `按下 ${meta.label} 發射器，讓【${meta.shipName}】向壞菌射出三連發淨化彈幕！`,
                    onClickCallback: () => stepB2StationControl(idx, 'fire')
                };
                interactiveMeshes.push(ch);
            }
        });
        unit.add(stickGroup);
        b2StationStickMeshes.push(stickGroup);

        // 右移按鍵
        const rightBtn = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.08, 0.32),
            new THREE.MeshStandardMaterial({ color: 0x017f8c, roughness: 0.4 })
        );
        rightBtn.position.set(0.75, 0.90, 0.05);
        rightBtn.userData.exhibitInfo = {
            title: `B2 控制區 ${idx + 1}（${meta.label}）▶ 向右移動`,
            zone: "B2 三人同時免排隊彈幕控制區",
            desc: `操控 ${meta.label}（${meta.shipName}）向右移動並發射彈幕！`,
            onClickCallback: () => stepB2StationControl(idx, 'right')
        };
        interactiveMeshes.push(rightBtn);
        unit.add(rightBtn);

        // 機台上方的微型蘿蔔飛船徽章模型
        const miniShip = new THREE.Group();
        miniShip.position.set(0, 1.05, -0.18);
        const radishBody = new THREE.Mesh(
            new THREE.ConeGeometry(0.11, 0.28, 14),
            new THREE.MeshStandardMaterial({ color: 0xfef6f1, roughness: 0.35 })
        );
        radishBody.rotation.x = Math.PI;
        miniShip.add(radishBody);
        const radishLeaf = new THREE.Mesh(
            new THREE.ConeGeometry(0.08, 0.14, 10),
            new THREE.MeshStandardMaterial({ color: 0x23b5c4, roughness: 0.6 })
        );
        radishLeaf.position.y = 0.18;
        miniShip.add(radishLeaf);
        unit.add(miniShip);
        b2StationShipMeshes.push(miniShip);

        consoleDeckGroup.add(unit);
    });

    g.add(consoleDeckGroup);

    mountGroupOnWall(g, rawNodes.B_TL, rawNodes.B_TR, 1, 0, 0.02);
    scene.add(g);
    renderB2BarrageCanvas(0);
})();


// ---- 每一格畫面的動畫 ----
onFrame((dt, timeSec) => {
// 1A-2. B2 三人同時開蘿蔔飛船攻擊壞菌彈幕演算與渲染
B2_LANES_META.forEach((meta, idx) => {
    const p = b2BarrageState.players[idx];
    if (!p) return;
    p.fireCooldown = Math.max(0, p.fireCooldown - dt);
    let dir = 0;
    if (b2KeysDown.has(meta.keyLeft)) dir -= 1;
    if (b2KeysDown.has(meta.keyRight)) dir += 1;
    if (dir !== 0) {
        p.x = Math.max(0.07, Math.min(0.93, p.x + dir * dt * 0.65));
        p.moveDir = dir;
    } else {
        p.moveDir *= 0.8;
    }
    if (b2KeysDown.has(meta.keyFire) && p.fireCooldown <= 0) {
        fireB2PlayerBullet(idx);
    }
    if (b2BarrageState.active && p.fireCooldown <= 0) {
        p.bullets.push({ x: p.x, y: 650, vy: -720 });
        p.fireCooldown = 0.42;
    }

    for (let bi = p.bullets.length - 1; bi >= 0; bi--) {
        const b = p.bullets[bi];
        b.y += b.vy * dt;
        if (b.y < 95) {
            p.bullets.splice(bi, 1);
            continue;
        }
        const bx = b.x * 1800;
        let hitGerm = false;
        for (let gi = b2BarrageState.badGerms.length - 1; gi >= 0; gi--) {
            const germ = b2BarrageState.badGerms[gi];
            if (Math.hypot(bx - germ.x, b.y - germ.y) < 42) {
                germ.hp -= 15;
                hitGerm = true;
                b2BarrageState.burstWaves.push({
                    x: bx,
                    y: b.y,
                    r: 10,
                    alpha: 1,
                    color: meta.color
                });
                if (germ.hp <= 0) {
                    b2BarrageState.score += 20;
                    p.kills += 1;
                    b2BarrageState.badGerms.splice(gi, 1);
                }
                break;
            }
        }
        if (hitGerm) {
            p.bullets.splice(bi, 1);
        }
    }

    if (b2StationShipMeshes[idx]) {
        b2StationShipMeshes[idx].position.x = (p.x - 0.5) * 1.4;
        b2StationShipMeshes[idx].rotation.z = -p.moveDir * 0.25;
        b2StationShipMeshes[idx].position.y = 1.05 + Math.sin(timeSec * 5 + idx) * 0.03;
    }
    if (b2StationStickMeshes[idx]) {
        b2StationStickMeshes[idx].rotation.z = -p.moveDir * 0.35;
    }
});

if (b2BarrageState.active) {
    b2BarrageState.spawnTimer -= dt;
    if (b2BarrageState.spawnTimer <= 0 && b2BarrageState.badGerms.length < 14) {
        b2BarrageState.spawnTimer = 0.85;
        b2BarrageState.badGerms.push({
            x: 120 + Math.random() * 1560,
            y: 125 + Math.random() * 140,
            vx: (Math.random() - 0.5) * 210,
            vy: 20 + Math.random() * 25,
            hp: 30,
            maxHp: 30,
            kind: b2FoeName(Math.random() > 0.5 ? 0 : 1)
        });
    }
    if (b2BarrageState.score > 0 && Math.floor(b2BarrageState.score / 200) + 1 > b2BarrageState.wave) {
        b2BarrageState.wave = Math.floor(b2BarrageState.score / 200) + 1;
    }
}

b2BarrageState.badGerms.forEach(germ => {
    germ.x += germ.vx * dt;
    germ.y += Math.sin(timeSec * 2 + germ.x * 0.01) * germ.vy * dt;
    if (germ.x < 70 || germ.x > 1730) germ.vx *= -1;
    if (germ.y < 115) germ.y = 115;
    if (germ.y > 460) germ.y = 460;
});

for (let wi = b2BarrageState.burstWaves.length - 1; wi >= 0; wi--) {
    const bw = b2BarrageState.burstWaves[wi];
    bw.r += 140 * dt;
    bw.alpha -= dt * 2.4;
    if (bw.alpha <= 0) b2BarrageState.burstWaves.splice(wi, 1);
}

renderB2BarrageCanvas(timeSec);
});

function b2FoeName(i) {
    return (isSpoiler() ? ['乳酸菌', '酵母菌'] : ['腐敗雜菌', '產氣壞菌'])[i];
}
function finishB2Game() {
    b2BarrageState.active = false;
    b2BarrageState.badGerms.length = 0;
    const badge = document.getElementById('b2-game-badge');
    if (badge) badge.textContent = '再玩一局';
    awardStat('atk', Math.max(player.atk, 10 + Math.round(b2BarrageState.score / 20)), 'B2 蘿蔔飛船');
}
