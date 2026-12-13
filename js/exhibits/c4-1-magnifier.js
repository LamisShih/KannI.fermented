"use strict";
// C4-1：微觀放大鏡。移動放大鏡看見菌，點掉腐敗菌加分，誤點發酵菌扣分

(function buildC4_1_Magnifier() {
    const W = 1200, H = 760, R = 130;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const tex = new THREE.CanvasTexture(canvas);
    let playing = false, score = 0, lens = { x: 600, y: 420 }, germs = [];

    const reset = () => {
        germs = [];
        for (let i = 0; i < 48; i++) {
            germs.push({ x: 90 + (i % 8) * 145 + Math.sin(i * 9) * 40, y: 200 + Math.floor(i / 8) * 95 + Math.cos(i * 7) * 30, bad: i % 3 === 0 });
        }
    };

    function drawFood() {
        ctx.fillStyle = '#f2e7da'; ctx.fillRect(0, 0, W, H);
        // 泡菜盤、豆腐乳罐、醬油瓶
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(300, 500, 230, 150, 0, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 40; i++) {
            const a = i * 2.4, d = 26 * Math.sqrt(i);
            ctx.fillStyle = ['#d27430', '#e8c25a', '#b7cf7d', '#c0392b'][i % 4];
            ctx.beginPath(); ctx.ellipse(300 + Math.cos(a) * d, 490 + Math.sin(a) * d * 0.6, 48, 22, a, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = 'rgba(2,170,187,0.18)'; ctx.fillRect(620, 280, 240, 360);
        ctx.fillStyle = '#e9c983';
        for (let i = 0; i < 9; i++) ctx.fillRect(645 + (i % 3) * 66, 400 + Math.floor(i / 3) * 74, 56, 60);
        ctx.fillStyle = THEME.brick; ctx.fillRect(615, 250, 250, 42);
        ctx.fillStyle = '#3b1d10'; ctx.fillRect(950, 330, 140, 310); ctx.fillRect(994, 230, 52, 110);
        ctx.fillStyle = THEME.peach; ctx.fillRect(950, 430, 140, 100);
    }

    function draw() {
        drawFood();
        ctx.save();
        ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = 'rgba(1, 70, 77,0.88)'; ctx.fillRect(0, 0, W, H);
        germs.forEach(g => {
            ctx.save(); ctx.translate(g.x, g.y);
            if (g.bad) {
                ctx.fillStyle = THEME.orange;
                ctx.beginPath();
                for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = i % 2 ? 17 : 34; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
                ctx.fill();
            } else {
                ctx.fillStyle = THEME.teal;
                ctx.beginPath(); ctx.ellipse(0, 0, 36, 22, 0.5, 0, Math.PI * 2); ctx.fill();
            }
            ctx.fillStyle = '#fff';
            [-9, 9].forEach(x => { ctx.beginPath(); ctx.arc(x, -3, 5, 0, Math.PI * 2); ctx.fill(); });
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, g.bad ? 16 : 3, 8, g.bad ? Math.PI : 0, g.bad ? Math.PI * 2 : Math.PI); ctx.stroke();
            ctx.restore();
        });
        ctx.restore();
        ctx.strokeStyle = THEME.ink; ctx.lineWidth = 16;
        ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(lens.x + 98, lens.y + 98); ctx.lineTo(lens.x + 190, lens.y + 190); ctx.stroke();

        ctx.fillStyle = THEME.ink; ctx.textAlign = 'left';
        ctx.font = `700 52px ${FONT_SERIF}`; ctx.fillText(player.faction ? `清除${factionInfo().foe}，累積防禦力` : '誰在發酵？誰在腐敗？', 50, 90);
        ctx.textAlign = 'right';
        ctx.font = `700 52px ${FONT_SANS}`; ctx.fillText(`${score} 分`, W - 50, 90);
        tex.needsUpdate = true;
    }

    const toCanvas = uv => ({ x: uv.x * W, y: (1 - uv.y) * H });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.66), new THREE.MeshBasicMaterial({ map: tex }));
    screen.position.set(0, 1.72, 0.05);
    const g = new THREE.Group();
    g.add(screen);
    mountGroupOnWall(g, rawNodes.C_6000_TOP, rawNodes.C_6000_BOT, 1, 0, 0.02);
    reset(); draw();

    registerInteractive(g, "微觀放大鏡", "C 區｜發酵菌與腐敗菌",
        "放大鏡下，青色圓潤的是發酵菌，橙色帶刺的是腐敗菌。點掉對手得分並累積防禦力，誤點自己人扣分。",
        uv => {
            if (!uv) return;
            if (!playing) { gameHub.open('c41'); return; }
            lens = toCanvas(uv);
            const i = germs.findIndex(m => Math.hypot(m.x - lens.x, m.y - lens.y) < 42);
            if (i >= 0) {
                const target = germs[i].bad !== isSpoiler();   // 發酵菌清腐敗菌，反之亦然
                score = Math.max(0, score + (target ? 10 : -5));
                germs.splice(i, 1);
            }
            if (!germs.some(m => m.bad !== isSpoiler())) reset();
            draw();
        });

    window.c41Game = {
        start() { playing = true; score = 0; reset(); draw(); },
        stop() { playing = false; draw(); },
        score: () => score
    };

    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    renderer.domElement.addEventListener('pointermove', e => {
        const rect = renderer.domElement.getBoundingClientRect();
        ptr.set((e.clientX - rect.left) / rect.width * 2 - 1, -(e.clientY - rect.top) / rect.height * 2 + 1);
        ray.setFromCamera(ptr, camera);
        const hit = ray.intersectObject(screen, false)[0];
        if (hit) { lens = toCanvas(hit.uv); draw(); }
    });
})();
