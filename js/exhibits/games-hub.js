"use strict";
// 互動遊戲統一流程：掃描身份 → 按開始 → 倒數進行 → 時間到結算 → 再玩一次／丟入對戰／退出

window.openBattle = function () {
    requireScan('C2 菌群大戰', () => c2Deploy(`我的${factionInfo().name}`, null));
};
window.testC2BattleBurst = () => window.openBattle();

const gameHub = (function () {
    const ORIG = {
        a2: window.startA2HarvestGame, a72: window.openA72PuzzleModal, a72Close: window.closeA72PuzzleModal, a72Scan: window.scanA72AcrylicPuzzle,
        b2: window.startB2RadishBarrageGame, ab12: window.startAB12CookingGame, c1: window.openC1SketchModal, c1Close: window.closeC1SketchModal, c1Launch: window.launchC1MicrobeToC2
    };
    const setBadge = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

    const GAMES = {
        a2: {
            name: 'A2 節氣採收', seconds: 25, how: () => isSpoiler() ? '左右移動竹籃，蔬果與腐葉都能接。分數就是生命值。' : '左右移動竹籃接蔬菜，避開雜物。分數就是生命值。',
            begin: () => ORIG.a2(), sync: t => { a2GameState.timeLeft = t; }, live: () => `${a2GameState.score} 分`,
            end: () => { const s = a2GameState.score; finishA2HarvestGame(); return `採收 ${s} 分 → 生命值 ${player.hp}`; },
            abort: () => { a2GameState.active = false; setBadge('a2-game-badge', '再玩一局'); }
        },
        a72: {
            name: 'A7-2 節氣拼圖', seconds: 60, how: () => '從 24 片圖板選 4 片疊合掃描，換得四個技能。時間到會自動補滿。',
            begin: () => { window.resetA72Puzzle(); ORIG.a72(); }, live: () => `已選 ${a72SelectedIds.length} / 4`,
            end: () => {
                const rest = A72_ACRYLIC_CARDS.map(c => c.id).filter(id => !a72SelectedIds.includes(id));
                while (a72SelectedIds.length < 4) a72SelectedIds.push(rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
                ORIG.a72Scan();
                return `獲得技能：${player.skills.map(s => s.skillName).join('、')}`;
            },
            abort: () => {}, close: () => ORIG.a72Close()
        },
        b2: {
            name: 'B2 蘿蔔飛船', seconds: 30, how: () => `點牆面或控制台移動、發射，擊退${factionInfo().foe}換攻擊力。`,
            begin: () => ORIG.b2(), sync: t => { b2BarrageState.timeLeft = t; }, live: () => `${b2BarrageState.score} 分`,
            end: () => { const s = b2BarrageState.score; finishB2Game(); return `擊退得分 ${s} → 攻擊力 ${player.atk}`; },
            abort: () => { b2BarrageState.active = false; b2BarrageState.badGerms.length = 0; setBadge('b2-game-badge', '再玩一局'); }
        },
        ab12: {
            name: 'AB1-2 灶台', seconds: 60, how: () => `照牆上步驟點灶台器具，${isSpoiler() ? '做堆肥' : '做發酵食'}換魔力。做得越多越高。`,
            begin: () => { ab12GameState.dishes = 0; ab12GameState.steps = 0; ORIG.ab12(); }, live: () => `完成 ${ab12GameState.dishes} 道`,
            end: () => {
                ab12GameState.active = false;
                const gain = ab12GameState.dishes * 20 + ab12GameState.steps * 2;
                awardStat('mana', Math.min(120, player.mana + gain), 'AB1-2 灶台');
                setBadge('ab12-game-badge', '再做一次');
                return `完成 ${ab12GameState.dishes} 道、${ab12GameState.steps} 步 → 魔力 ${player.mana}`;
            },
            abort: () => { ab12GameState.active = false; setBadge('ab12-game-badge', '拿器具製作'); }
        },
        c41: {
            name: 'C4-1 放大鏡', seconds: 30, how: () => `移動放大鏡，點掉${factionInfo().foe}換防禦力，點錯扣分。`,
            begin: () => { focusWallView('C4-1'); c41Game.start(); }, live: () => `${c41Game.score()} 分`,
            end: () => {
                const s = c41Game.score();
                c41Game.stop();
                awardStat('def', Math.max(player.def, Math.min(100, s)), 'C4-1 放大鏡');
                return `得分 ${s} → 防禦力 ${player.def}`;
            },
            abort: () => c41Game.stop()
        },
        c1: {
            name: 'C1 畫菌', seconds: 60, how: () => `畫一隻${factionInfo().name}，按「丟入對戰」就直接到 C2 並抽幸運值。時間到會自動丟入。`,
            begin: () => ORIG.c1(), live: () => '繪製中',
            abort: () => {}, close: () => ORIG.c1Close()
        }
    };

    let current = null;   // { id, phase: 'ready' | 'playing' | 'result', left, result }
    const bar = document.createElement('div');
    bar.id = 'game-bar';
    bar.style.display = 'none';
    document.body.appendChild(bar);

    function render() {
        document.body.classList.toggle('gaming', !!current);
        if (!current) { bar.style.display = 'none'; bar.innerHTML = ''; return; }
        const g = GAMES[current.id];
        bar.style.display = 'block';
        const head = `<strong>${g.name}</strong><em style="background:${factionInfo().color}">${factionInfo().name}</em>`;
        const quit = '<button data-a="quit" class="ghost">退出遊戲</button>';
        if (current.phase === 'ready') bar.innerHTML = `${head}<p>${g.how()}</p><button data-a="start">開始（${g.seconds} 秒）</button>${quit}`;
        else if (current.phase === 'playing') bar.innerHTML = `${head}<div class="meter"><span>⏱ <b class="t">${Math.ceil(current.left)}</b> 秒</span><span class="s">${g.live()}</span></div>${quit}`;
        else bar.innerHTML = `${head}<p><b>時間到／結算</b><br>${current.result}</p><button data-a="again">再玩一次</button>${current.id === 'c1' ? '' : '<button data-a="battle">丟入對戰</button>'}${quit}`;
    }

    function open(id) {
        if (current && current.id === id) return;
        quit();
        requireScan(GAMES[id].name, () => {
            quit();
            current = { id, phase: 'ready', left: GAMES[id].seconds };
            focusWallView({ a2: 'A2', a72: 'A7-2', b2: 'B2', ab12: 'AB1-2', c41: 'C4-1', c1: 'C1' }[id]);
            render();
        });
    }
    function start() {
        if (!current || current.phase === 'playing') return;
        const g = GAMES[current.id];
        current.phase = 'playing';
        current.left = g.seconds;
        g.begin();
        render();
    }
    function settle() {
        if (!current || current.phase !== 'playing') return;
        if (current.id === 'c1') { leaveC1ForBattle(); return; }
        current.phase = 'result';
        current.result = GAMES[current.id].end();
        render();
    }
    function quit() {
        if (!current) return;
        const { id, phase } = current;
        current = null;
        if (phase === 'playing') GAMES[id].abort();
        if (GAMES[id].close) GAMES[id].close();
        render();
    }

    bar.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (a === 'start' || a === 'again') start();
        else if (a === 'quit') quit();
        else if (a === 'battle') { quit(); window.openBattle(); }
    };

    onFrame(dt => {
        if (!current || current.phase !== 'playing') return;
        const g = GAMES[current.id];
        current.left -= dt;
        if (g.sync) g.sync(Math.max(0, current.left));
        const t = bar.querySelector('.t'), s = bar.querySelector('.s');
        if (t) t.textContent = Math.max(0, Math.ceil(current.left));
        if (s) s.textContent = g.live();
        if (current.left <= 0) settle();
    });

    // 原本的按鈕與牆面點擊，一律改走統一流程
    window.startA2HarvestGame = () => open('a2');
    window.openA72PuzzleModal = () => open('a72');
    window.startB2RadishBarrageGame = () => open('b2');
    window.startAB12CookingGame = () => open('ab12');
    window.openC1SketchModal = () => open('c1');
    window.scanA72AcrylicPuzzle = () => { if (current && current.id === 'a72' && a72SelectedIds.length === 4) settle(); };
    // 丟入對戰＝直接結束 C1、切到 C2，不需要另外退出
    function leaveC1ForBattle() {
        current = null;
        render();
        ORIG.c1Launch();
    }
    window.launchC1MicrobeToC2 = () => { if (current && current.id === 'c1') leaveC1ForBattle(); };
    // 遊戲中按視窗的「關閉」等同退出
    window.closeA72PuzzleModal = () => { ORIG.a72Close(); if (current && current.id === 'a72' && current.phase === 'playing') quit(); };
    window.closeC1SketchModal = () => { ORIG.c1Close(); if (current && current.id === 'c1' && current.phase === 'playing') quit(); };

    return { open, start, settle, quit, state: () => current };
})();
