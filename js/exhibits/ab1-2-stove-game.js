"use strict";

// =========================================================================
// 4.7 AB1-2 牆面：古早味紅磚大灶台 × 牆面互動數位發酵料理遊戲（通關增加角色數值）
// =========================================================================
const AB12_RECIPES = [
    {
        name: "古法壺底黑豆蔭油",
        subtitle: "180 天日曬淬鍊・台灣醬油之魂",
        hpReward: 45,
        steps: [
            { toolId: "pot", label: "① 大鼎蒸煮黑豆", hint: "點擊灶台【黑鐵大鼎與蒸籠】將台灣黑豆蒸熟軟化" },
            { toolId: "koji", label: "② 竹篩拌入種麴", hint: "拿起【種麴木勺與竹篩】拌入米麴菌培養金黃菌絲" },
            { toolId: "salt", label: "③ 粗鹽木杓下缸", hint: "拿起【粗鹽木杓】依黃金比例加入海鹽鹽水" },
            { toolId: "jar", label: "④ 紅布封甕日曬", hint: "蓋上【紅布封口陶甕】靜置日曬 180 天完成熟成！" }
        ]
    },
    {
        name: "台式黃金脆泡菜",
        subtitle: "爽脆酸甜開胃・植物乳桿菌發酵",
        hpReward: 35,
        steps: [
            { toolId: "koji", label: "① 竹篩日曬高麗菜", hint: "拿起【竹篩】將鮮採高麗菜葉鋪平微曬收去多餘水氣" },
            { toolId: "salt", label: "② 粗鹽木杓揉鹽殺青", hint: "拿起【粗鹽木杓】撒鹽搓揉殺青，去除菜澀味" },
            { toolId: "pot", label: "③ 大鼎熬煮天然果醬汁", hint: "點擊灶台【黑鐵大鼎】溫火熬煮南瓜蒜蓉黃金醬汁" },
            { toolId: "jar", label: "④ 入甕密封乳酸發酵", hint: "放入【紅布封口陶甕】低溫熟成，獲得爽脆黃金泡菜！" }
        ]
    },
    {
        name: "客家古法酸菜（長年菜）",
        subtitle: "冬至大芥菜・踩鹽壓石風土智慧",
        hpReward: 40,
        steps: [
            { toolId: "koji", label: "① 竹篩曝曬大芥菜", hint: "拿起【竹篩】將冬至採收的大芥菜日曬至葉片軟化" },
            { toolId: "salt", label: "② 粗鹽木杓層層揉鹽", hint: "拿起【粗鹽木杓】在葉梗間均勻抹鹽逼出水分" },
            { toolId: "jar", label: "③ 層層入甕壓緊空氣", hint: "將芥菜緊實塞入【紅布封口陶甕】排除氧氣" },
            { toolId: "pot", label: "④ 灶台慢火酸菜鴨湯", hint: "點擊【黑鐵大鼎】將熟成酸菜入鍋燉煮出甘醇酸香！" }
        ]
    },
    {
        name: "古法麻油豆腐乳",
        subtitle: "雪白毛黴菌絲・綿密如奶油的陳釀",
        hpReward: 40,
        steps: [
            { toolId: "pot", label: "① 大鼎蒸熱切塊豆腐", hint: "點擊灶台【黑鐵大鼎與蒸籠】將板豆腐蒸去生豆味" },
            { toolId: "koji", label: "② 竹篩接種毛黴菌", hint: "拿起【種麴木勺與竹篩】讓豆腐坯長出雪白絨毛菌絲" },
            { toolId: "salt", label: "③ 粗鹽木杓調配酒醪", hint: "拿起【粗鹽木杓】調勻粗鹽、米麴與純黑麻油" },
            { toolId: "jar", label: "④ 入甕陳釀三個月", hint: "封入【紅布封口陶甕】熟成出絲滑回甘的豆腐乳！" }
        ]
    }
];

// 腐敗菌的版本：用同樣四件器具做堆肥
const AB12_FERMENT = AB12_RECIPES.slice();
const AB12_COMPOST = [['廚餘堆肥', ['① 收集果皮菜葉', '② 拌入落葉米糠', '③ 撒土調節濕度', '④ 封桶熟成']], ['落葉腐葉土', ['① 浸濕枯葉', '② 加入米糠菌種', '③ 覆上一層土', '④ 密閉翻堆']]]
    .map(([name, labels]) => ({
        name, subtitle: '腐敗菌的分解任務', hpReward: 30,
        steps: ['pot', 'koji', 'salt', 'jar'].map((toolId, i) => ({ toolId, label: labels[i], hint: labels[i].slice(2) }))
    }));
function ab12LoadRecipes() {
    AB12_RECIPES.splice(0, AB12_RECIPES.length, ...(isSpoiler() ? AB12_COMPOST : AB12_FERMENT));
    ab12GameState.recipeIdx %= AB12_RECIPES.length;
}

const ab12GameState = {
    active: false,
    recipeIdx: 0,
    stepIdx: 0,
    completedCount: 0,
    activeToolId: null,
    toolAnimTimer: 0,
    feedbackMsg: "阿嬤的灶火，等你來點",
    feedbackColor: "#fbccb1",
    lastClearReward: 0,
    dishes: 0,
    steps: 0
};

const ab12WallCanvas = document.createElement('canvas');
ab12WallCanvas.width = 1440;
ab12WallCanvas.height = 760;
const ab12WallTex = new THREE.CanvasTexture(ab12WallCanvas);

const ab12ToolMeshes = {};
let ab12FireLight = null;
let ab12SteamGroup = null;

function renderAB12WallCanvas() {
    const ctx = ab12WallCanvas.getContext('2d');
    const recipe = AB12_RECIPES[ab12GameState.recipeIdx];

    // 深木色復古廚房數位投影底板
    ctx.fillStyle = '#432318';
    ctx.fillRect(0, 0, 1440, 760);
    ctx.strokeStyle = '#d27430';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 1420, 740);

    // 頂部標題列
    ctx.fillStyle = '#a6573b';
    ctx.fillRect(26, 26, 1388, 92);
    ctx.fillStyle = '#fef6f1';
    ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(isSpoiler() ? '腐敗菌的堆肥場' : '阿嬤的發酵灶腳', 48, 84);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fbccb1';
    ctx.font = 'bold 26px "Noto Sans TC", sans-serif';
    ctx.fillText(`魔力：${player.mana}（${player.faction ? factionInfo().name : "尚未掃描身份"}）`, 1390, 84);

    // 食譜主題橫幅
    ctx.fillStyle = 'rgba(210, 116, 48, 0.22)';
    ctx.fillRect(42, 138, 1356, 86);
    ctx.strokeStyle = '#fbc8ab';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 138, 1356, 86);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fbc8ab';
    ctx.font = 'bold 32px "Noto Sans TC", sans-serif';
    ctx.fillText(`今日挑戰食譜：【${recipe.name}】`, 66, 192);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#93dbe2';
    ctx.font = 'bold 26px "Noto Sans TC", sans-serif';
    ctx.fillText(`每道魔力 +20 ｜ 已完成 ${ab12GameState.completedCount} 道`, 1372, 192);

    // 四大料理製作步驟卡片列
    const cardW = 315;
    const cardH = 260;
    const gap = 32;
    const startX = 42;
    const startY = 250;

    recipe.steps.forEach((st, idx) => {
        const cx = startX + idx * (cardW + gap);
        const isDone = idx < ab12GameState.stepIdx;
        const isCurrent = ab12GameState.active && idx === ab12GameState.stepIdx;

        ctx.fillStyle = isDone
            ? 'rgba(99, 52, 35, 0.55)'
            : isCurrent
                ? 'rgba(139, 73, 50, 0.55)'
                : 'rgba(85, 45, 30, 0.72)';
        ctx.fillRect(cx, startY, cardW, cardH);

        ctx.strokeStyle = isDone ? '#56c6d2' : isCurrent ? '#d47b3b' : '#535b5d';
        ctx.lineWidth = isCurrent ? 6 : 3;
        ctx.strokeRect(cx, startY, cardW, cardH);

        // 狀態標籤
        ctx.textAlign = 'center';
        ctx.fillStyle = isDone ? '#56c6d2' : isCurrent ? '#d47b3b' : '#a2a9aa';
        ctx.font = 'bold 22px "Noto Sans TC", sans-serif';
        ctx.fillText(
            isDone ? '已完成步驟' : isCurrent ? '目前請拿取此器具' : `步驟 ${idx + 1}`,
            cx + cardW / 2,
            startY + 42
        );

        drawStoveTool(ctx, st.toolId, cx + cardW / 2, startY + 92);

        // 步驟標題
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 24px "Noto Sans TC", sans-serif';
        ctx.fillText(st.label, cx + cardW / 2, startY + 162);

        // 操作提示折行
        ctx.fillStyle = '#fde3d5';
        ctx.font = '18px "Noto Sans TC", sans-serif';
        ctx.fillText(st.hint.slice(0, 15), cx + cardW / 2, startY + 202);
        ctx.fillText(st.hint.slice(15), cx + cardW / 2, startY + 230);
    });

    // 底部即時操作指引／通關慶祝橫幅
    ctx.fillStyle = ab12GameState.lastClearReward > 0 ? '#6d3927' : '#502a1c';
    ctx.fillRect(42, 542, 1356, 178);
    ctx.strokeStyle = ab12GameState.feedbackColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 542, 1356, 178);

    ctx.textAlign = 'center';
    ctx.fillStyle = ab12GameState.feedbackColor;
    ctx.font = 'bold 30px "Noto Sans TC", sans-serif';
    ctx.fillText(ab12GameState.feedbackMsg, 720, 608);

    ctx.fillStyle = '#fbc8ab';
    ctx.font = '23px "Noto Sans TC", sans-serif';
    ctx.fillText(
        ab12GameState.active
            ? `👉 下一步提示：${recipe.steps[ab12GameState.stepIdx].hint}`
            : '四件器具，四個步驟，一道時間的味道',
        720,
        668
    );

    ab12WallTex.needsUpdate = true;
}

window.startAB12CookingGame = function () {
    focusWallView('AB1-2');
    ab12LoadRecipes();
    ab12GameState.active = true;
    ab12GameState.stepIdx = 0;
    ab12GameState.lastClearReward = 0;
    const recipe = AB12_RECIPES[ab12GameState.recipeIdx];
    ab12GameState.feedbackMsg = `灶火已點燃！請依照上方步驟 1 拿起灶台上的對應器具！`;
    ab12GameState.feedbackColor = '#d47b3b';
    const badge = document.getElementById('ab12-game-badge');
    if (badge) badge.textContent = '料理中!';
    renderAB12WallCanvas();

    showExhibitInfo(
        `🍲 AB1-2 古早味灶台開火！【${recipe.name}】`,
        "AB1-2 古早味灶台料理互動裝置",
        `請依照牆面螢幕顯示的 4 個步驟，依序點擊灶台上的實體互動器具（黑鐵大鼎、竹篩種麴、粗鹽木杓、紅布陶甕），完成可獲得魔力！`
    );
};

function interactAB12Tool(toolId, toolTitle) {
    if (!ab12GameState.active) { window.startAB12CookingGame(); return; }

    const recipe = AB12_RECIPES[ab12GameState.recipeIdx];
    const expectedStep = recipe.steps[ab12GameState.stepIdx];

    // 觸發該器具騰空操作動畫
    ab12GameState.activeToolId = toolId;
    ab12GameState.toolAnimTimer = 1.0;

    if (expectedStep.toolId === toolId) {
        ab12GameState.stepIdx++;
        ab12GameState.steps++;
        if (ab12GameState.stepIdx >= recipe.steps.length) {
            // 完成一道，時間內繼續挑戰下一道
            ab12GameState.dishes++;
            ab12GameState.completedCount++;
            ab12GameState.lastClearReward = recipe.hpReward;
            ab12GameState.stepIdx = 0;
            ab12GameState.recipeIdx = (ab12GameState.recipeIdx + 1) % AB12_RECIPES.length;
            ab12GameState.feedbackMsg = `【${recipe.name}】完成！接著做【${AB12_RECIPES[ab12GameState.recipeIdx].name}】`;
            ab12GameState.feedbackColor = '#56c6d2';
            renderAB12WallCanvas();
            showExhibitInfo(`完成：${recipe.name}`, 'AB1-2 灶台', '時間內再做下一道，魔力會累積更多。');
        } else {
            const nextStep = recipe.steps[ab12GameState.stepIdx];
            ab12GameState.feedbackMsg = `完成「${expectedStep.label}」！接著請執行：${nextStep.label}`;
            ab12GameState.feedbackColor = '#96dce3';
            renderAB12WallCanvas();

            showExhibitInfo(
                `AB1-2 灶台操作：拿起【${toolTitle}】`,
                `進度 ${ab12GameState.stepIdx} / 4 — ${recipe.name}`,
                `步驟正確！已完成「${expectedStep.label}」。下一步：${nextStep.hint}`
            );
        }
    } else {
        ab12GameState.feedbackMsg = `順序不對喔！目前步驟需要的是「${expectedStep.label}」，請再試一次！`;
        ab12GameState.feedbackColor = '#fbccb1';
        renderAB12WallCanvas();

        showExhibitInfo(
            `AB1-2 灶台提示：拿錯器具囉！`,
            `目前食譜：${recipe.name}`,
            `您拿起了「${toolTitle}」，但目前應該先進行「${expectedStep.label}」（${expectedStep.hint}）。`
        );
    }
}

(function buildAB1_2_OldStoveAndCookingGame() {
    const g = new THREE.Group();

    // 1. 牆面互動數位料理遊戲大螢幕（位於灶台正上方 1.15m ~ 3.45m）
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 2.35, 0.04);

    const frame = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 2.22, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x512a1d, roughness: 0.6 })
    );
    screenGroup.add(frame);

    const screenPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(5.38, 2.02),
        new THREE.MeshBasicMaterial({ map: ab12WallTex })
    );
    screenPlane.position.z = 0.045;
    screenGroup.add(screenPlane);

    screenGroup.traverse(ch => {
        if (ch.isMesh) {
            ch.userData.exhibitInfo = {
                title: "AB1-2 古早味灶台互動料理數位螢幕",
                zone: "AB1-2 傳統發酵灶台工房",
                desc: "依照螢幕顯示的 4 個步驟，依序點擊灶台上的器具。發酵菌做發酵食、腐敗菌做堆肥，完成可獲得魔力。",
                onClickCallback: () => startAB12CookingGame()
            };
            interactiveMeshes.push(ch);
        }
    });
    g.add(screenGroup);

    // 2. 實體古早味紅磚大灶台本體（貼齊 AB1-2 牆面下方地面，總寬 4.4m）
    const stoveGroup = new THREE.Group();
    stoveGroup.position.set(0, 0, 0.52);

    // 紅磚砌成主灶體（左側大鼎爐灶 + 右側木作備料台）
    const brickStoveBody = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 0.86, 0.92),
        matBrickWall
    );
    brickStoveBody.position.set(-0.95, 0.43, 0);
    brickStoveBody.castShadow = true;
    brickStoveBody.receiveShadow = true;
    stoveGroup.add(brickStoveBody);

    // 復古白瓷磚灶面檯面（帶經典老廚房白磚光澤）
    const stoveTopTile = new THREE.Mesh(
        new THREE.BoxGeometry(2.42, 0.06, 0.98),
        new THREE.MeshStandardMaterial({ color: 0xf7fcfd, roughness: 0.25 })
    );
    stoveTopTile.position.set(-0.95, 0.88, 0);
    stoveTopTile.receiveShadow = true;
    stoveGroup.add(stoveTopTile);

    // 灶台前方圓拱形燒柴灶口與跳動紅蓮柴火
    const fireboxFrame = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.44, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x552d1e, roughness: 0.8 })
    );
    fireboxFrame.position.set(-0.95, 0.30, 0.45);
    stoveGroup.add(fireboxFrame);

    const fireCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xd47b3b })
    );
    fireCore.scale.set(1.2, 0.8, 0.6);
    fireCore.position.set(-0.95, 0.24, 0.47);
    stoveGroup.add(fireCore);

    ab12FireLight = new THREE.PointLight(0xfbccb1, 0.9, 3.2);
    ab12FireLight.position.set(-0.95, 0.35, 0.75);
    stoveGroup.add(ab12FireLight);

    // 灶台後方紅磚煙囪柱（貼牆延伸向上至 3.6m，巧妙立於螢幕左側不遮擋畫面）
    const chimney = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 3.65, 0.38),
        matBrickWall
    );
    chimney.position.set(-2.98, 1.825, -0.26);
    chimney.castShadow = true;
    stoveGroup.add(chimney);

    // 右側連體實木備料工作台
    const prepBench = new THREE.Mesh(
        new THREE.BoxGeometry(2.05, 0.84, 0.88),
        new THREE.MeshStandardMaterial({ color: 0x6b3826, roughness: 0.68 })
    );
    prepBench.position.set(1.25, 0.42, 0);
    prepBench.castShadow = true;
    prepBench.receiveShadow = true;
    stoveGroup.add(prepBench);

    // 灶台角落柴火捆擺設
    for (let f = 0; f < 5; f++) {
        const log = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.045, 0.48, 8),
            new THREE.MeshStandardMaterial({ color: 0x643423, roughness: 0.9 })
        );
        log.rotation.x = Math.PI / 2;
        log.position.set(-1.75 + (f % 3) * 0.09, 0.06 + Math.floor(f / 3) * 0.075, 0.38);
        stoveGroup.add(log);
    }

    // 3. 四件可點擊互動的灶台料理器具（各自具備獨立座標與騰空動畫）
    // 器具 A (pot)：黑鐵大鼎＋圓形杉木蒸籠
    const potGroup = new THREE.Group();
    potGroup.position.set(-0.95, 0.92, 0.02);

    const wok = new THREE.Mesh(
        new THREE.SphereGeometry(0.44, 24, 14, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
        new THREE.MeshStandardMaterial({ color: 0x462419, roughness: 0.45, metalness: 0.7 })
    );
    wok.position.y = 0.24;
    potGroup.add(wok);

    const steamer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.20, 24),
        new THREE.MeshStandardMaterial({ color: 0xfbccb1, roughness: 0.8 })
    );
    steamer.position.y = 0.24;
    potGroup.add(steamer);

    const steamerLid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.37, 0.37, 0.05, 24),
        new THREE.MeshStandardMaterial({ color: 0xaa5f44, roughness: 0.82 })
    );
    steamerLid.position.y = 0.36;
    potGroup.add(steamerLid);

    // 袅袅白煙粒子
    ab12SteamGroup = new THREE.Group();
    for (let s = 0; s < 4; s++) {
        const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.07 + s * 0.015, 10, 10),
            new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42 })
        );
        puff.position.set((s - 1.5) * 0.08, 0.45 + s * 0.14, 0);
        ab12SteamGroup.add(puff);
    }
    potGroup.add(ab12SteamGroup);
    stoveGroup.add(potGroup);
    ab12ToolMeshes.pot = { mesh: potGroup, baseY: 0.92 };

    // 器具 B (koji)：圓形竹篩與種麴木勺
    const kojiGroup = new THREE.Group();
    kojiGroup.position.set(0.55, 0.86, 0.08);
    const sieve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.29, 0.07, 22),
        new THREE.MeshStandardMaterial({ color: 0xfbccb1, roughness: 0.85 })
    );
    kojiGroup.add(sieve);
    const grains = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.27, 0.03, 20),
        new THREE.MeshStandardMaterial({ color: 0xfbccb1, roughness: 0.9 })
    );
    grains.position.y = 0.03;
    kojiGroup.add(grains);
    stoveGroup.add(kojiGroup);
    ab12ToolMeshes.koji = { mesh: kojiGroup, baseY: 0.86 };

    // 器具 C (salt)：粗鹽陶缽與長柄粗鹽木杓
    const saltGroup = new THREE.Group();
    saltGroup.position.set(1.25, 0.86, 0.12);
    const saltBowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.13, 0.14, 18),
        new THREE.MeshStandardMaterial({ color: 0x683625, roughness: 0.6 })
    );
    saltBowl.position.y = 0.07;
    saltGroup.add(saltBowl);
    const saltMound = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
    );
    saltMound.position.y = 0.12;
    saltGroup.add(saltMound);
    const scoop = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.018, 0.36, 8),
        new THREE.MeshStandardMaterial({ color: 0xfbccb1, roughness: 0.7 })
    );
    scoop.rotation.z = -0.65;
    scoop.position.set(0.12, 0.22, 0);
    saltGroup.add(scoop);
    stoveGroup.add(saltGroup);
    ab12ToolMeshes.salt = { mesh: saltGroup, baseY: 0.86 };

    // 器具 D (jar)：紅布封口熟成陶甕
    const jarGroup = createFermentationJar(0.24, 0.52, true);
    jarGroup.position.set(1.92, 0.84, 0.04);
    stoveGroup.add(jarGroup);
    ab12ToolMeshes.jar = { mesh: jarGroup, baseY: 0.84 };

    // 為四件互動器具註冊點擊互動事件
    const toolMetaList = [
        { group: potGroup, id: "pot", title: "黑鐵大鼎與杉木蒸籠" },
        { group: kojiGroup, id: "koji", title: "種麴木勺與竹篩" },
        { group: saltGroup, id: "salt", title: "粗鹽陶缽與木杓" },
        { group: jarGroup, id: "jar", title: "紅布封口發酵陶甕" }
    ];
    toolMetaList.forEach(tm => {
        tm.group.traverse(ch => {
            if (ch.isMesh) {
                ch.userData.exhibitInfo = {
                    title: `AB1-2 灶台互動器具：【${tm.title}】`,
                    zone: "AB1-2 古早味灶台料理互動區",
                    desc: `拿起器具執行步驟，依螢幕順序完成 4 步即可獲得魔力。`,
                    onClickCallback: () => interactAB12Tool(tm.id, tm.title)
                };
                interactiveMeshes.push(ch);
            }
        });
    });

    g.add(stoveGroup);

    // AB1-2 為 DIAG_7440 斜牆的 -1 側（朝向 B 區發酵製作工藝大廳內側）
    mountGroupOnWall(g, rawNodes.DIAG_7440_START, rawNodes.DIAG_7440_END, -1, 0, 0.02);
    scene.add(g);
    renderAB12WallCanvas();
})();


// ---- 每一格畫面的動畫 ----
onFrame((dt, timeSec) => {
// 1A. AB1-2 古早味灶台柴火閃爍、蒸籠白煙升騰與互動器具拿取動畫
if (ab12FireLight) {
    ab12FireLight.intensity = 0.85 + Math.sin(timeSec * 14) * 0.22;
}
if (ab12SteamGroup) {
    ab12SteamGroup.children.forEach((puff, idx) => {
        const cycle = ((timeSec * 0.7 + idx * 0.25) % 1);
        puff.position.y = 0.42 + cycle * 0.55;
        puff.scale.setScalar(0.8 + cycle * 0.8);
        puff.material.opacity = (1 - cycle) * 0.45;
    });
}
if (ab12GameState.toolAnimTimer > 0.01) {
    ab12GameState.toolAnimTimer = Math.max(0, ab12GameState.toolAnimTimer - dt * 1.4);
    const activeEntry = ab12ToolMeshes[ab12GameState.activeToolId];
    if (activeEntry) {
        const lift = Math.sin(ab12GameState.toolAnimTimer * Math.PI) * 0.26;
        activeEntry.mesh.position.y = activeEntry.baseY + lift;
        activeEntry.mesh.rotation.y = Math.sin(ab12GameState.toolAnimTimer * Math.PI * 2) * 0.35;
    }
}
});

// 器具圖像：大鼎蒸籠、種麴竹篩、鹽缽、陶甕
function drawStoveTool(ctx, id, x, y) {
    const oval = (dx, dy, rx, ry, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x + dx, y + dy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); };
    if (id === 'pot') { oval(0, 16, 42, 24, '#4a271a'); ctx.fillStyle = '#fbccb1'; ctx.fillRect(x - 32, y - 22, 64, 30); oval(0, -22, 32, 9, '#fbccb1'); }
    else if (id === 'koji') { oval(0, 8, 48, 24, '#cf722f'); oval(0, 5, 38, 17, '#fbccb1'); for (let i = 0; i < 30; i++) oval(Math.cos(i * 2.4) * i, Math.sin(i * 2.4) * i * 0.4 + 5, 3, 2, '#fde0cf'); }
    else if (id === 'salt') { oval(0, 16, 36, 20, '#924d34'); oval(0, 4, 36, 12, '#fef4ee'); }
    else { oval(0, 6, 34, 30, '#562d1f'); ctx.fillStyle = THEME.brick; ctx.fillRect(x - 26, y - 30, 52, 16); }
}
