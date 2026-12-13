"use strict";
// C2：所有互動遊戲的終點。發酵菌與腐敗菌持續 PK，每 30 秒結算一次；
// 參觀者投入自己的菌後，10 秒分出勝負（模擬版：由參觀者的陣營獲勝）。
const C2_ROUND = 30, C2_DEPLOY = 10, C2_SHOW = 8;
const c2Canvas = document.createElement('canvas');
c2Canvas.width = 1600;
c2Canvas.height = 620;
const c2Tex = new THREE.CanvasTexture(c2Canvas);

const c2State = { phase: 'fight', left: C2_ROUND, ratio: 0.5, winner: null, visitor: null, round: 1, wins: { ferment: 0, spoil: 0 }, agents: [], waves: [] };

function c2Spawn() {
    c2State.agents = [];
    for (let i = 0; i < 18; i++) {
        const faction = i < 9 ? 'ferment' : 'spoil';
        c2State.agents.push({
            faction,
            x: (faction === 'ferment' ? 90 : 900) + Math.random() * 600,
            y: 150 + Math.random() * 380,
            vx: (Math.random() - 0.5) * 130,
            vy: (Math.random() - 0.5) * 100
        });
    }
}

function c2NewRound() {
    Object.assign(c2State, { phase: 'fight', left: C2_ROUND, ratio: 0.5, winner: null, visitor: null, waves: [] });
    c2State.round++;
    c2Spawn();
}

// 投入參觀者的菌
function c2Deploy(name, img) {
    if (c2State.phase !== 'fight') c2NewRound();
    const faction = player.faction || 'ferment';
    const skills = [];
    let mana = player.mana;
    player.skills.forEach(s => {
        const cost = Math.max(10, s.skillPower - 15);
        if (mana >= cost) { mana -= cost; skills.push(s.skillName); }
    });
    c2State.visitor = {
        faction, name, img, skills, cast: 0,
        stats: `生命 ${player.hp}｜攻擊 ${player.atk}｜防禦 ${player.def}｜魔力 ${player.mana}｜幸運 ${player.luck}`,
        x: 800, y: 340, vx: 90, vy: 60
    };
    c2State.left = C2_DEPLOY;
    c2State.ratio = 0.5;
    focusWallView('C2');
    showExhibitInfo(`${name} 投入戰場！`, 'C2 菌群大戰', `${C2_DEPLOY} 秒後分出勝負。${skills.length ? '魔力足夠，可施放：' + skills.join('、') : '這次魔力不足或還沒有技能。'}`);
}

function c2Settle() {
    const v = c2State.visitor;
    c2State.winner = v ? v.faction : (c2State.ratio >= 0.5 ? 'ferment' : 'spoil');
    c2State.wins[c2State.winner]++;
    c2State.phase = 'result';
    c2State.left = C2_SHOW;
    if (v) showExhibitInfo(`${FACTIONS[v.faction].name}獲勝！`, 'C2 菌群大戰',
        v.faction === 'ferment' ? '這一缸發酵成功，變成了發酵食。' : '分解完成，剩餘物變成了培養土。');
}

function c2Germ(ctx, faction, x, y, s, t) {
    ctx.save();
    ctx.translate(x, y);
    if (faction === 'ferment') {
        ctx.fillStyle = '#5dc8d3';
        ctx.beginPath(); ctx.ellipse(0, 0, 34 * s, 20 * s, Math.sin(t * 2 + x) * 0.3, 0, Math.PI * 2); ctx.fill();
    } else {
        ctx.fillStyle = THEME.orange;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + t * 2, r = (i % 2 ? 15 : 30) * s; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    [-8, 8].forEach(dx => { ctx.beginPath(); ctx.arc(dx * s, -3 * s, 4 * s, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
}

function c2DrawResult(ctx) {
    const good = c2State.winner === 'ferment';
    ctx.fillStyle = good ? '#fef6f1' : '#3a2718';
    ctx.fillRect(0, 0, 1600, 620);
    ctx.textAlign = 'center';
    ctx.fillStyle = good ? THEME.brick : '#fbc8ab';
    ctx.font = `900 76px ${FONT_SERIF}`;
    ctx.fillText(good ? '發酵完成！變成發酵食' : '分解完成！變成培養土', 800, 118);
    ctx.fillStyle = good ? THEME.ink : '#fef6f1';
    ctx.font = `500 34px ${FONT_SANS}`;
    const who = c2State.visitor ? `${c2State.visitor.name} 帶領${FACTIONS[c2State.winner].name}獲勝` : `本回合${FACTIONS[c2State.winner].name}獲勝`;
    ctx.fillText(who, 800, 178);
    if (good) {
        ['furu', 'kimchi', 'soy', 'melon', 'miso'].forEach((kind, i) => pic(ctx, kind, 240 + i * 280, 400, 105));
    } else {
        ctx.fillStyle = '#6b4a2a';
        ctx.beginPath(); ctx.moveTo(280, 590); ctx.quadraticCurveTo(800, 170, 1320, 590); ctx.fill();
        for (let i = 0; i < 160; i++) {
            const u = ((i * 37) % 160) / 160, x = 340 + u * 920, top = 590 - Math.sin(u * Math.PI) * 190;
            ctx.fillStyle = i % 3 ? '#4a321c' : '#9a7448';
            ctx.fillRect(x, top + (i * 53) % Math.max(1, 590 - top), 9, 7);
        }
        [[620, 420], [800, 378], [990, 425]].forEach(([x, y]) => {
            ctx.strokeStyle = '#7ab34a'; ctx.lineWidth = 9;
            ctx.beginPath(); ctx.moveTo(x, y + 30); ctx.lineTo(x, y - 40); ctx.stroke();
            ctx.fillStyle = '#8fce58';
            [-1, 1].forEach(d => { ctx.beginPath(); ctx.ellipse(x + d * 26, y - 48, 30, 14, d * -0.5, 0, Math.PI * 2); ctx.fill(); });
        });
    }
}

function c2Draw(t) {
    const ctx = c2Canvas.getContext('2d');
    if (c2State.phase === 'result') { c2DrawResult(ctx); c2Tex.needsUpdate = true; return; }
    ctx.fillStyle = '#014e56';
    ctx.fillRect(0, 0, 1600, 620);

    const r = c2State.ratio;
    ctx.fillStyle = THEME.teal; ctx.fillRect(40, 20, 1520 * r, 46);
    ctx.fillStyle = THEME.brick; ctx.fillRect(40 + 1520 * r, 20, 1520 * (1 - r), 46);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.textAlign = 'left'; ctx.fillText(`發酵菌 ${Math.round(r * 100)}%`, 60, 53);
    ctx.textAlign = 'right'; ctx.fillText(`${Math.round((1 - r) * 100)}% 腐敗菌`, 1540, 53);
    ctx.textAlign = 'center';
    ctx.font = `700 34px ${FONT_SERIF}`;
    ctx.fillText(`第 ${c2State.round} 回合　${Math.max(0, Math.ceil(c2State.left))} 秒後結算`, 800, 110);
    ctx.font = `400 22px ${FONT_SANS}`;
    ctx.fillStyle = '#96dce3';
    ctx.fillText(`累計成績　發酵菌 ${c2State.wins.ferment} 勝｜腐敗菌 ${c2State.wins.spoil} 勝`, 800, 146);

    c2State.waves.forEach(w => {
        ctx.strokeStyle = w.color; ctx.globalAlpha = Math.max(0, w.alpha); ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
    });
    c2State.agents.forEach(a => c2Germ(ctx, a.faction, a.x, a.y, 1, t));

    const v = c2State.visitor;
    if (v) {
        if (v.img) ctx.drawImage(v.img, v.x - 70, v.y - 60, 140, 118);
        else c2Germ(ctx, v.faction, v.x, v.y, 2.2, t);
        ctx.strokeStyle = '#fbc8ab'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(v.x, v.y, 82, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
        ctx.font = `700 28px ${FONT_SANS}`; ctx.fillText(v.name, v.x, v.y + 118);
        ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(40, 548, 1520, 54);
        ctx.fillStyle = '#fbc8ab'; ctx.font = `500 24px ${FONT_SANS}`;
        const skill = v.cast ? `　施放技能：${v.skills[v.cast - 1]}！` : '';
        ctx.fillText(v.stats + skill, 800, 583, 1500);
    }
    c2Tex.needsUpdate = true;
}

function c2Move(a, dt) {
    a.x += a.vx * dt;
    a.y += a.vy * dt;
    if (a.x < 60) a.vx = Math.abs(a.vx); else if (a.x > 1540) a.vx = -Math.abs(a.vx);
    if (a.y < 190) a.vy = Math.abs(a.vy); else if (a.y > 520) a.vy = -Math.abs(a.vy);
}

c2Spawn();
onFrame((dt, timeSec) => {
    c2State.left -= dt;
    if (c2State.phase === 'result') {
        if (c2State.left <= 0) c2NewRound();
    } else {
        const v = c2State.visitor;
        c2State.agents.forEach(a => c2Move(a, dt));
        if (v) {
            c2Move(v, dt);
            const done = 1 - Math.max(0, c2State.left) / C2_DEPLOY;
            c2State.ratio = v.faction === 'ferment' ? 0.5 + done * 0.5 : 0.5 - done * 0.5;
            // 對手逐漸被消滅
            const keep = Math.ceil(9 * (1 - done));
            let foes = 0;
            c2State.agents = c2State.agents.filter(a => a.faction === v.faction || ++foes <= keep);
            const due = Math.min(v.skills.length, Math.floor(done * (v.skills.length + 1)));
            if (due > v.cast) {
                v.cast = due;
                c2State.waves.push({ x: v.x, y: v.y, r: 40, alpha: 1, color: v.faction === 'ferment' ? '#96dce3' : '#fbc8ab' });
            }
        } else {
            c2State.ratio = Math.max(0.3, Math.min(0.7, c2State.ratio + (Math.random() - 0.5) * dt * 0.25));
        }
        for (let i = c2State.waves.length - 1; i >= 0; i--) {
            const w = c2State.waves[i];
            w.r += 340 * dt;
            w.alpha -= dt * 0.8;
            if (w.alpha <= 0) c2State.waves.splice(i, 1);
        }
        if (c2State.left <= 0) c2Settle();
    }
    c2Draw(timeSec);
});

(function buildC2_BattleWall() {
    const g = new THREE.Group();
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(12.2, 3.35), new THREE.MeshBasicMaterial({ map: c2Tex }));
    screen.position.set(0, 1.90, 0.03);
    g.add(screen);
    mountGroupOnWall(g, rawNodes.C_TOP_TL, rawNodes.C_TOP_TR, 1, 0, 0.02);
    registerInteractive(g, 'C2 菌群大戰', 'C 區｜互動遊戲終點',
        '發酵菌與腐敗菌每 30 秒結算一次。投入自己的菌，10 秒分出勝負：發酵菌勝變成發酵食，腐敗菌勝變成培養土。',
        () => window.openBattle());
})();
