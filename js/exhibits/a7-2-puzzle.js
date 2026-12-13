"use strict";

// =========================================================================
// 4.5B A7-2 牆面：二十四節氣壓克力疊影拼圖 × 數位掃描人格測驗互動裝置
// =========================================================================
// 24 個節氣各一片圖板；紋樣與屬性依序輪替
const A72_ACRYLIC_CARDS = (function () {
    const shapes = ['rain', 'sprout', 'sun', 'harvest', 'frost', 'moon'];
    const elements = [
        { category: 'water', color: '#5dc8d3', ferment: ['浪', '潮汐'], spoil: ['霉雨', '濕潰'] },
        { category: 'wood', color: '#02aabb', ferment: ['藤', '菌絲'], spoil: ['腐根', '蔓霉'] },
        { category: 'fire', color: '#d27430', ferment: ['爆炎', '日曬'], spoil: ['悶燒', '酸敗'] },
        { category: 'earth', color: '#fbc8ab', ferment: ['麴擊', '穀盾'], spoil: ['堆肥', '土噬'] },
        { category: 'ice', color: '#96dce3', ferment: ['霜封', '冷藏'], spoil: ['凍裂', '寒蝕'] },
        { category: 'wind', color: '#c56d2d', ferment: ['香氣', '風乾'], spoil: ['瘴氣', '臭風'] }
    ];
    return SOLAR_TERMS_24.map((t, i) => {
        const e = elements[i % 6];
        return {
            id: 't' + i, shape: shapes[(i + Math.floor(i / 6)) % 6], term: t.term, symbol: t.produce.split('・')[0],
            category: e.category, color: e.color, veggie: t.produce, ferment: t.ferment,
            names: { ferment: `${t.term}${e.ferment[Math.floor(i / 6) % 2]}`, spoil: `${t.term}${e.spoil[Math.floor(i / 6) % 2]}` },
            skillType: '節氣技能', skillName: `${t.term}${e.ferment[Math.floor(i / 6) % 2]}`,
            skillPower: 30 + (i * 7) % 18, skillDesc: `取自${t.term}的${t.produce}`,
            trait: `你帶著${t.term}的性格：${t.desc}`
        };
    });
})();

let a72SelectedIds = [];
let a72LastAnalysis = null;
playerAwakenedSkills = player.skills;
const a72WallCanvas = document.createElement('canvas');
a72WallCanvas.width = 1200;
a72WallCanvas.height = 840;
const a72WallTex = new THREE.CanvasTexture(a72WallCanvas);

function drawAcrylicCardSymbol(ctx, card, cx, cy, radius, alpha = 0.72) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = card.color;
    ctx.fillStyle = card.color;
    ctx.lineWidth = 5;

    // 半透明壓克力板外框與定位角標
    ctx.strokeRect(-radius * 0.88, -radius * 0.88, radius * 1.76, radius * 1.76);

    if (card.shape === "rain" || card.shape === "earth") {
        [0.32, 0.56, 0.78].forEach(r => {
            ctx.beginPath();
            ctx.arc(0, 0, radius * r, 0, Math.PI * 2);
            ctx.stroke();
        });
    } else if (card.shape === "sprout" || card.shape === "wind") {
        ctx.beginPath();
        for (let t = 0; t < 28; t++) {
            const ang = t * 0.35;
            const rr = (t / 28) * radius * 0.78;
            const px = Math.cos(ang) * rr;
            const py = Math.sin(ang) * rr;
            if (t === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    } else if (card.shape === "sun" || card.shape === "blossom") {
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * radius * 0.22, Math.sin(ang) * radius * 0.22);
            ctx.lineTo(Math.cos(ang) * radius * 0.78, Math.sin(ang) * radius * 0.78);
            ctx.stroke();
        }
    } else if (card.shape === "harvest" || card.shape === "seed") {
        for (let row = -1; row <= 1; row++) {
            for (let col = -1; col <= 1; col++) {
                ctx.beginPath();
                ctx.arc(col * radius * 0.36, row * radius * 0.36, radius * 0.14, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    } else if (card.shape === "frost" || card.shape === "thunder") {
        ctx.beginPath();
        ctx.moveTo(0, -radius * 0.75);
        ctx.lineTo(radius * 0.65, 0);
        ctx.lineTo(0, radius * 0.75);
        ctx.lineTo(-radius * 0.65, 0);
        ctx.closePath();
        ctx.stroke();
    } else {
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.58, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

function updateA72WallDisplay() {
    const ctx = a72WallCanvas.getContext('2d');
    ctx.fillStyle = '#48261a';
    ctx.fillRect(0, 0, 1200, 840);
    ctx.strokeStyle = '#fbc8ab';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 1180, 820);

    // 頂部標題
    ctx.fillStyle = '#a6573b';
    ctx.fillRect(28, 28, 1144, 96);
    ctx.fillStyle = '#fef6f1';
    ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('疊一張屬於你的節氣', 600, 88);

    // 左側：掃描台光學疊影合成圖
    ctx.fillStyle = '#3f2116';
    ctx.fillRect(48, 152, 470, 470);
    ctx.strokeStyle = '#02aabb';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 152, 470, 470);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    a72SelectedIds.forEach((cid, idx) => {
        const card = A72_ACRYLIC_CARDS.find(c => c.id === cid);
        if (!card) return;
        ctx.save();
        ctx.translate(283, 387);
        ctx.rotate(idx * 0.22);
        drawAcrylicCardSymbol(ctx, card, 0, 0, 185, 0.78);
        ctx.restore();
    });
    ctx.restore();

    ctx.fillStyle = '#96dce3';
    ctx.font = 'bold 21px "Noto Sans TC", sans-serif';
    ctx.fillText('▲ 掃描台四層壓克力光學交疊圖騰', 283, 662);

    // 右側：人格測驗與發酵食推薦報告
    ctx.fillStyle = 'rgba(85, 45, 30, 0.9)';
    ctx.fillRect(546, 152, 606, 530);
    ctx.strokeStyle = '#d27430';
    ctx.lineWidth = 3;
    ctx.strokeRect(546, 152, 606, 530);

    ctx.textAlign = 'left';
    const res = a72LastAnalysis || {
        persona: "【風土釀造探索家】",
        element: "水木日土・四氣交融",
        trait: "你兼具春雨的細膩、嫩芽的行動力與陽光的溫暖，懂得在變化中沉澱出屬於自己的節奏。",
        veggie: "推薦盛產蔬菜：高麗菜、台灣黑豆、雲林蒜頭、青梅",
        ferment: "命定發酵食：台式黃金泡菜 × 180天壺底蔭油",
        pairing: "策展建議：已覺醒 4 項節氣元素技能，可前往 C2 PK 戰場施放！",
        skills: playerAwakenedSkills
    };

    ctx.fillStyle = '#fbccb1';
    ctx.font = 'bold 21px "Noto Sans TC", sans-serif';
    ctx.fillText(`✦ 節氣光譜屬性：${res.element}`, 572, 198);

    ctx.fillStyle = '#fbc8ab';
    ctx.font = '900 32px "Noto Sans TC", sans-serif';
    ctx.fillText(res.persona, 572, 248);

    ctx.fillStyle = '#effafb';
    ctx.font = '19px "Noto Sans TC", sans-serif';
    for (let l = 0; l < 2; l++) {
        const line = res.trait.slice(l * 26, (l + 1) * 26);
        if (line) ctx.fillText(line, 572, 290 + l * 30);
    }

    // 覺醒角色能力區塊（4 張圖卡轉換為水/木/火/土等攻擊技能）
    ctx.fillStyle = '#5dc8d3';
    ctx.font = 'bold 20px "Noto Sans TC", sans-serif';
    ctx.fillText('圖卡能力轉換（益菌戰士已獲得以下專屬招式）：', 572, 366);

    const skillsList = res.skills || playerAwakenedSkills;
    skillsList.forEach((sk, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = 572 + col * 282;
        const by = 382 + row * 66;
        ctx.fillStyle = 'rgba(72, 38, 26, 0.92)';
        ctx.fillRect(bx, by, 268, 56);
        ctx.strokeStyle = sk.color || '#5dc8d3';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, 268, 56);

        ctx.fillStyle = sk.color || '#5dc8d3';
        ctx.font = 'bold 17px "Noto Sans TC", sans-serif';
        ctx.fillText(`${sk.skillType}｜ATK ${sk.skillPower}`, bx + 12, by + 23);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 18px "Noto Sans TC", sans-serif';
        ctx.fillText(`${sk.skillName}`, bx + 12, by + 46);
    });

    ctx.strokeStyle = 'rgba(251, 200, 171, 0.35)';
    ctx.beginPath();
    ctx.moveTo(572, 526);
    ctx.lineTo(1124, 526);
    ctx.stroke();

    ctx.fillStyle = '#56c6d2';
    ctx.font = 'bold 19px "Noto Sans TC", sans-serif';
    ctx.fillText(res.veggie.slice(0, 26), 572, 562);

    ctx.fillStyle = '#fbccb1';
    ctx.fillText(res.ferment.slice(0, 26), 572, 598);

    ctx.fillStyle = '#d4d7d8';
    ctx.font = '18px "Noto Sans TC", sans-serif';
    ctx.fillText(res.pairing.slice(0, 28), 572, 636);

    // 底部操作按鈕引導
    ctx.fillStyle = '#02aabb';
    ctx.fillRect(48, 712, 1104, 78);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('疊出你的節氣圖，找到你的發酵食', 600, 761);

    a72WallTex.needsUpdate = true;
}

(function buildA7_2_AcrylicPuzzleStation() {
    const g = new THREE.Group();

    // 1. A7-2 牆面數位人格解析投影幕
    const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(3.42, WALL_HEIGHT - 0.32),
        new THREE.MeshBasicMaterial({ map: a72WallTex })
    );
    screen.position.set(0, WALL_HEIGHT * 0.5, 0.03);
    g.add(screen);

    // 2. 牆面正前方設置「實體壓克力圖卡架 ＋ 透光光學掃描台」
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0, 0, 0.72);

    const deskBody = new THREE.Mesh(
        new THREE.BoxGeometry(2.15, 0.82, 0.62),
        new THREE.MeshStandardMaterial({ color: THEME.brick, roughness: 0.65 })
    );
    deskBody.position.y = 0.41;
    deskBody.castShadow = true;
    deskBody.receiveShadow = true;
    deskGroup.add(deskBody);

    // 右側：發光壓克力疊影掃描台玻璃盤
    const scannerBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.06, 0.46),
        new THREE.MeshStandardMaterial({ color: 0x48261a, roughness: 0.3 })
    );
    scannerBase.position.set(0.52, 0.85, 0);
    deskGroup.add(scannerBase);

    const scannerGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.52, 0.38),
        new THREE.MeshBasicMaterial({ color: 0x5dc8d3 })
    );
    scannerGlow.rotation.x = -Math.PI / 2;
    scannerGlow.position.set(0.52, 0.885, 0);
    deskGroup.add(scannerGlow);

    // 掃描台上交疊的四片彩色半透明壓克力板示意
    [0xd47b3b, 0x5dc8d3, 0x56c6d2, 0xfbccb1].forEach((hex, idx) => {
        const plate = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.008, 0.32),
            new THREE.MeshPhysicalMaterial({ color: hex, transparent: true, opacity: 0.52, roughness: 0.1 })
        );
        plate.position.set(0.52, 0.895 + idx * 0.012, 0);
        plate.rotation.y = idx * 0.25;
        deskGroup.add(plate);
    });

    // 左側：整排斜插陳列的 24 節氣半透明壓克力圖卡架
    for (let k = 0; k < 8; k++) {
        const cardColors = [0x5dc8d3, 0x56c6d2, 0xd47b3b, 0xfbccb1, 0xfbccb1, 0x96dce3, 0xfbccb1, 0x38bcc9];
        const cardMesh = new THREE.Mesh(
            new THREE.BoxGeometry(0.012, 0.24, 0.24),
            new THREE.MeshPhysicalMaterial({ color: cardColors[k], transparent: true, opacity: 0.72, roughness: 0.15 })
        );
        cardMesh.position.set(-0.85 + k * 0.13, 0.93, 0);
        cardMesh.rotation.z = -0.22;
        deskGroup.add(cardMesh);
    }

    g.add(deskGroup);

    mountGroupOnWall(g, rawNodes.A_INNER_M, rawNodes.A_INNER_R, -1, 0, 0.02);
    registerInteractive(
        g,
        "A7-2 節氣壓克力疊影拼圖 × 數位掃描人格測驗",
        "A 區｜入口＆節氣互動遊戲",
        "現場備有多張印有二十四節氣抽象象徵符號（雨水漣漪、日光幾何、豐收穀穗、霜雪結晶等）的半透明壓克力圖卡。任選 4 張交疊拼合放入掃描台，數位裝置將分析你的節氣人格，推薦最適合你的台灣蔬菜與發酵食！",
        () => openA72PuzzleModal()
    );
    updateA72WallDisplay();
})();

function renderA72CardGrid() {
    const grid = document.getElementById('a72-card-grid');
    if (!grid) return;
    grid.innerHTML = '';

    A72_ACRYLIC_CARDS.forEach(card => {
        const selIdx = a72SelectedIds.indexOf(card.id);
        const isSelected = selIdx !== -1;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `relative p-2 rounded-xl border text-left transition flex flex-col items-center gap-1 ${
            isSelected
                ? 'bg-slate-800 border-amber-400 ring-2 ring-amber-400/60 shadow-lg'
                : 'bg-slate-950/80 border-slate-800 hover:border-slate-600'
        }`;
        btn.onclick = () => toggleA72Card(card.id);

        // 小型壓克力圖騰預覽畫布
        const mini = document.createElement('canvas');
        mini.width = 96;
        mini.height = 96;
        mini.className = 'w-14 h-14 rounded-lg bg-slate-900/90';
        const mctx = mini.getContext('2d');
        drawAcrylicCardSymbol(mctx, card, 48, 48, 42, 0.9);
        btn.appendChild(mini);

        const title = document.createElement('div');
        title.className = 'text-[11px] font-bold text-white text-center leading-tight';
        title.textContent = card.term;
        btn.appendChild(title);

        const sym = document.createElement('div');
        sym.className = 'text-[9px] text-slate-400 text-center leading-tight';
        sym.textContent = card.symbol;
        btn.appendChild(sym);

        if (isSelected) {
            const badge = document.createElement('span');
            badge.className = 'absolute top-1 right-1 w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] flex items-center justify-center';
            badge.textContent = `${selIdx + 1}`;
            btn.appendChild(badge);
        }

        grid.appendChild(btn);
    });

    document.getElementById('a72-selected-count').textContent = `已選 ${a72SelectedIds.length} / 4 張`;
    document.getElementById('a72-scan-btn').disabled = a72SelectedIds.length !== 4;
    renderA72StackPreview();
}

function renderA72StackPreview() {
    const canvas = document.getElementById('a72-stack-canvas');
    const pills = document.getElementById('a72-layer-pills');
    if (!canvas || !pills) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 240, 240);

    // 掃描台十字定位線
    ctx.strokeStyle = 'rgba(2, 170, 187, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(120, 12);
    ctx.lineTo(120, 228);
    ctx.moveTo(12, 120);
    ctx.lineTo(228, 120);
    ctx.stroke();

    pills.innerHTML = '';
    if (a72SelectedIds.length === 0) {
        pills.innerHTML = '<span class="text-slate-500">請從左側點選 4 張壓克力圖卡放入掃描台</span>';
        return;
    }

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    a72SelectedIds.forEach((cid, idx) => {
        const card = A72_ACRYLIC_CARDS.find(c => c.id === cid);
        if (!card) return;
        ctx.save();
        ctx.translate(120, 120);
        ctx.rotate(idx * 0.22);
        drawAcrylicCardSymbol(ctx, card, 0, 0, 92, 0.8);
        ctx.restore();

        const pill = document.createElement('span');
        pill.className = 'px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-200';
        pill.innerHTML = `<b style="color:${card.color}">L${idx + 1}</b> ${card.term.split('・')[0]}`;
        pills.appendChild(pill);
    });
    ctx.restore();
}

window.toggleA72Card = function (cardId) {
    const idx = a72SelectedIds.indexOf(cardId);
    if (idx !== -1) {
        a72SelectedIds.splice(idx, 1);
    } else {
        if (a72SelectedIds.length >= 4) {
            a72SelectedIds.shift();
        }
        a72SelectedIds.push(cardId);
    }
    document.getElementById('a72-result-box').classList.add('hidden');
    renderA72CardGrid();
};

window.resetA72Puzzle = function () {
    a72SelectedIds = [];
    document.getElementById('a72-result-box').classList.add('hidden');
    renderA72CardGrid();
};

window.randomPickA72Cards = function () {
    const shuffled = [...A72_ACRYLIC_CARDS].sort(() => Math.random() - 0.5);
    a72SelectedIds = shuffled.slice(0, 4).map(c => c.id);
    document.getElementById('a72-result-box').classList.add('hidden');
    renderA72CardGrid();
};

window.scanA72AcrylicPuzzle = function () {
    if (a72SelectedIds.length !== 4) return;
    const beam = document.getElementById('a72-scan-beam');
    beam.classList.remove('hidden');

    const picked = a72SelectedIds.map(id => A72_ACRYLIC_CARDS.find(c => c.id === id));
    const primary = picked[0];
    const secondary = picked[3];

    const personaTitles = {
        water: "【甘霖潤物・共感型釀造者】",
        wood: "【春筍破土・探索型發酵家】",
        fire: "【烈日炙光・熱情型風味職人】",
        earth: "【厚土豐收・穩健型惜食守護者】",
        wind: "【九降清風・靈感型自由旅人】",
        ice: "【霜雪沉澱・哲思型時光陳釀師】"
    };

    const persona = personaTitles[primary.category] || "【時光風土・全能發酵探索家】";
    const elementStr = picked.map(c => c.term.split('・')[0]).join(' × ');
    const traitText = `${primary.trait} 同時融合了「${secondary.term}」的特質，讓你在人際與生活裡展現出豐富多層次的風味。`;
    const veggieStr = `🥬 適合你的台灣盛產蔬菜：${primary.veggie}、${secondary.veggie.split('・')[0]}`;
    const fermentStr = `🫙 命定推薦發酵食：${primary.ferment} ＋ ${secondary.ferment}`;
    const pairingText = `已將所選 4 張節氣圖卡轉換為角色實戰能力，可前往 C2 PK 戰場施放！`;

    // 將玩家選擇的 4 張壓克力圖卡轉換為玩家角色能力（例如雨水→水攻擊、烈日→火攻擊）
    playerAwakenedSkills = picked.map(c => ({
        id: c.id,
        term: c.term,
        skillType: c.skillType,
        skillName: c.names[player.faction || 'ferment'],
        skillPower: c.skillPower,
        skillDesc: c.skillDesc,
        color: c.color
    }));

    // 首次覺醒或重新組合能力時，額外給予角色數值加成
    awardStat('skills', playerAwakenedSkills, 'A7-2 節氣拼圖');

    setTimeout(() => {
        beam.classList.add('hidden');
        a72LastAnalysis = {
            persona,
            element: elementStr,
            trait: traitText,
            veggie: veggieStr,
            ferment: fermentStr,
            pairing: pairingText,
            skills: playerAwakenedSkills
        };

        document.getElementById('a72-res-element').textContent = elementStr;
        document.getElementById('a72-res-persona').textContent = persona;
        document.getElementById('a72-res-trait').textContent = traitText;
        document.getElementById('a72-res-veggie').textContent = veggieStr;
        document.getElementById('a72-res-ferment').textContent = fermentStr;
        document.getElementById('a72-res-pairing').textContent = pairingText;

        // 渲染 4 張圖卡轉換成的角色技能卡片
        const skillsContainer = document.getElementById('a72-res-skills');
        if (skillsContainer) {
            skillsContainer.innerHTML = playerAwakenedSkills.map(sk => `
                <div class="bg-slate-950/90 border rounded-lg p-2 space-y-0.5" style="border-color: ${sk.color}">
                    <div class="flex items-center justify-between text-[10px] font-bold" style="color: ${sk.color}">
                        <span>${sk.skillType}</span>
                        <span class="font-mono bg-slate-800 px-1.5 py-0.2 rounded text-white">威力 ${sk.skillPower}</span>
                    </div>
                    <div class="text-xs font-black text-white">${sk.skillName}</div>
                    <div class="text-[10px] text-slate-400 leading-tight">${sk.skillDesc}</div>
                </div>
            `).join('');
        }

        document.getElementById('a72-result-box').classList.remove('hidden');

        const skillSummary = playerAwakenedSkills.map(s => `${s.term.split('・')[0]}→${s.skillType}【${s.skillName}】`).join('、');
        updateA72WallDisplay();
        showExhibitInfo(
            `A7-2 節氣能力覺醒：${persona}`,
            "A7-2 壓克力拼圖 × 角色能力轉換完成",
            `所選圖卡已轉換為玩家角色專屬技能：${skillSummary}！現在前往 C2 益菌 PK 戰場時，您的益菌戰士將施放這些節氣元素攻擊！`
        );
    }, 480);
};

window.openA72PuzzleModal = function () {
    focusWallView('A7-2');
    renderA72CardGrid();
    const modal = document.getElementById('a72-puzzle-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.closeA72PuzzleModal = function () {
    const modal = document.getElementById('a72-puzzle-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
};
