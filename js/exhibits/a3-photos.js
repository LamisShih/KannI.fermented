"use strict";

// 4.3 A3 米白牆面：靠近入口 3 張早期農民採收老照片＋靠近角落「盛產 vs 糧食不足」看板
(function buildA3_PhotosAndStory() {
    const photos = [
        {
            title: "《秋收稻浪與竹簍》",
            meta: "1960 年代｜台灣中部農村",
            desc: "農民肩挑滿載金黃稻穀與蔬菜的竹編扁擔，記錄昔日豐收時節的辛勤與喜悅。",
            offset: 3.4
        },
        {
            title: "《冬日高麗菜與芥菜園》",
            meta: "1970 年代｜客庄田野紀實",
            desc: "冬季大出時節，全家大小齊力採收結球甘藍與大芥菜，準備日曬鹽漬製成酸菜。",
            offset: 2.05
        },
        {
            title: "《三合院晒穀場與醬缸》",
            meta: "1965 年代｜古厝埕院生活",
            desc: "紅磚三合院埕前擺滿日曬蘿蔔乾與陶製發酵醬缸，展現順應節氣的惜食智慧。",
            offset: 0.7
        }
    ];

    photos.forEach((p, idx) => {
        const pg = new THREE.Group();

        // 復古棕褐銀鹽懷舊農民採收老照片畫布
        const fc = document.createElement('canvas');
        fc.width = 480;
        fc.height = 360;
        const fctx = fc.getContext('2d');
        drawOldPhoto(fctx, idx);

        // 老照片相紙白邊與歲月顆粒感
        fctx.strokeStyle = '#feefe7';
        fctx.lineWidth = 18;
        fctx.strokeRect(9, 9, 462, 342);

        const photoMesh = new THREE.Mesh(
            new THREE.BoxGeometry(1.12, 0.84, 0.04),
            new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(fc), roughness: 0.72 })
        );
        photoMesh.position.y = 1.98;
        photoMesh.castShadow = true;
        pg.add(photoMesh);

        // 照片下方美術館典藏作品牌
        const pc = document.createElement('canvas');
        pc.width = 480;
        pc.height = 180;
        const pctx = pc.getContext('2d');
        pctx.fillStyle = '#fffbf9';
        pctx.fillRect(0, 0, 480, 180);
        pctx.strokeStyle = '#a6573b';
        pctx.lineWidth = 6;
        pctx.strokeRect(3, 3, 474, 174);
        pctx.fillStyle = '#252828';
        pctx.font = 'bold 26px "Noto Sans TC", sans-serif';
        pctx.fillText(p.title, 22, 46);
        pctx.fillStyle = '#a6573b';
        pctx.font = 'bold 20px "Noto Sans TC", sans-serif';
        pctx.fillText(p.meta, 22, 82);
        pctx.fillStyle = '#4e5557';
        pctx.font = '19px "Noto Sans TC", sans-serif';
        pctx.fillText(p.desc.slice(0, 21), 22, 126);
        pctx.fillText(p.desc.slice(21), 22, 154);

        const plaque = new THREE.Mesh(
            new THREE.PlaneGeometry(0.92, 0.34),
            new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pc) })
        );
        plaque.position.set(0, 1.22, 0.015);
        pg.add(plaque);

        mountGroupOnWall(pg, rawNodes.A_BL, rawNodes.A_BOT_DOOR_L, -1, p.offset, 0.02);
        registerInteractive(pg, `A3 農民採收老照片 ${p.title}`, "A 區｜入口＆節氣", `${p.meta} — ${p.desc}`);
    });

    // 靠近 A3–A1 轉角處：「盛產 vs 糧食不足：糧食為何成為發酵物」大型故事看板
    const bg = new THREE.Group();
    const bc = document.createElement('canvas');
    bc.width = 1024;
    bc.height = 820;
    const bctx = bc.getContext('2d');
    bctx.fillStyle = '#fef4ef';
    bctx.fillRect(0, 0, 1024, 820);
    bctx.strokeStyle = '#a6573b';
    bctx.lineWidth = 14;
    bctx.strokeRect(14, 14, 996, 792);

    bctx.fillStyle = '#a6573b';
    bctx.fillRect(42, 42, 940, 116);
    bctx.fillStyle = '#fef6f1';
    bctx.font = 'bold 40px "Noto Sans TC", sans-serif';
    bctx.textAlign = 'center';
    bctx.fillText('盛產 vs 糧食不足：糧食為何成為發酵物？', 512, 114);

    bctx.textAlign = 'left';
    bctx.fillStyle = 'rgba(210, 116, 48, 0.14)';
    bctx.fillRect(48, 190, 445, 340);
    bctx.fillStyle = '#d27430';
    bctx.font = 'bold 31px "Noto Sans TC", sans-serif';
    bctx.fillText('☀ 季風盛產的考驗', 74, 244);
    bctx.fillStyle = '#252828';
    bctx.font = '23px "Noto Sans TC", sans-serif';
    ['• 台灣陽光充足、雨量豐沛，', '  蔬果與豆穀常在單一節氣集中大出。', '• 高溫高濕環境下，鮮食極易腐敗', '  酸壞，來不及吃完便造成浪費。']
        .forEach((l, i) => bctx.fillText(l, 74, 300 + i * 46));

    bctx.fillStyle = 'rgba(2, 170, 187, 0.12)';
    bctx.fillRect(530, 190, 445, 340);
    bctx.fillStyle = '#02aabb';
    bctx.font = 'bold 31px "Noto Sans TC", sans-serif';
    bctx.fillText('⛈ 颱風與青黃不接', 556, 244);
    bctx.fillStyle = '#252828';
    bctx.font = '23px "Noto Sans TC", sans-serif';
    ['• 夏秋颱風豪雨、冬季東北季風，', '  常導致田園受損與菜價飆漲。', '• 在沒有冰箱的年代，家戶必須', '  儲備能跨越四季的耐放糧食。']
        .forEach((l, i) => bctx.fillText(l, 556, 300 + i * 46));

    bctx.fillStyle = '#252828';
    bctx.fillRect(48, 560, 927, 205);
    bctx.fillStyle = '#fbc8ab';
    bctx.font = 'bold 29px "Noto Sans TC", sans-serif';
    bctx.fillText('🫙 時間與微生物的解答 —— 昔食（惜食）發酵智慧', 76, 616);
    bctx.fillStyle = '#fef6f1';
    bctx.font = '23px "Noto Sans TC", sans-serif';
    bctx.fillText('先民以鹽、糖、日曬與陶甕引導益菌發酵，將過剩鮮食轉化為醬油、酸菜、', 76, 670);
    bctx.fillText('菜脯與豆腐乳，不僅延長保存期限，更昇華出深邃的甘醇鮮味與營養。', 76, 716);

    const board = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 1.88, 0.07),
        new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(bc), roughness: 0.65 })
    );
    board.position.y = 1.66;
    bg.add(board);

    mountGroupOnWall(bg, rawNodes.A_BL, rawNodes.A_BOT_DOOR_L, -1, -1.65, 0.03);   // 往觀展者左手邊移，讓出角落的蓋章台
    registerInteractive(
        bg,
        "A3 角落看板：盛產 vs 糧食不足",
        "A 區｜入口＆節氣",
        "對比台灣海島「盛產易腐」與「颱風青黃不接」的歷史背景，說明糧食如何透過先民與微生物的合作轉化為跨季節發酵食。"
    );
})();

// 棕褐色情境插畫：0 秋收挑擔、1 冬日菜園、2 三合院曬醬缸
function drawOldPhoto(ctx, idx) {
    const dark = '#3f2a17', mid = '#7a5a38', light = '#c9ae85';
    const poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y)); ctx.closePath(); ctx.fill(); };
    const oval = (x, y, rx, ry, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); };
    const line = (a, b, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); };
    const farmer = (x, y, s) => {
        line([x - 8 * s, y], [x - 16 * s, y + 55 * s], dark, 11 * s); line([x + 8 * s, y], [x + 18 * s, y + 55 * s], dark, 11 * s);
        poly([[x - 17 * s, y - 48 * s], [x + 17 * s, y - 48 * s], [x + 13 * s, y + 6 * s], [x - 13 * s, y + 6 * s]], mid);
        oval(x, y - 62 * s, 12 * s, 14 * s, dark);
        poly([[x - 34 * s, y - 65 * s], [x, y - 92 * s], [x + 34 * s, y - 65 * s]], '#d9c092');
    };
    const g = ctx.createLinearGradient(0, 0, 0, 360);
    g.addColorStop(0, '#e2d2b4'); g.addColorStop(1, '#a5855c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 480, 360);
    poly([[0, 170], [90, 105], [180, 160], [300, 90], [480, 165], [480, 360], [0, 360]], '#ad9069');
    ctx.fillStyle = mid; ctx.fillRect(0, 190, 480, 170);
    if (idx === 0) {
        for (let i = 0; i < 260; i++) { const x = (i * 37) % 480, y = 195 + (i * 53) % 160; line([x, y + 18], [x + 5, y], light, 2); }
        farmer(240, 240, 1.2);
        line([110, 185], [370, 185], dark, 6);
        [110, 370].forEach(x => { line([x, 185], [x - 26, 250], dark, 2); line([x, 185], [x + 26, 250], dark, 2); poly([[x - 36, 250], [x + 36, 250], [x + 26, 292], [x - 26, 292]], dark); oval(x, 250, 34, 12, light); });
    } else if (idx === 1) {
        for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { const s = 0.6 + r * 0.3, x = c * 68 + (r % 2) * 30, y = 215 + r * 42; oval(x, y, 25 * s, 17 * s, dark); oval(x, y - 4 * s, 15 * s, 12 * s, light); }
        farmer(140, 205, 0.9); farmer(330, 235, 1.1);
    } else {
        poly([[30, 190], [30, 110], [160, 110], [160, 190]], '#8d6a45'); poly([[15, 115], [95, 68], [175, 115]], dark);
        poly([[300, 190], [300, 100], [450, 100], [450, 190]], '#8d6a45'); poly([[285, 105], [375, 55], [465, 105]], dark);
        for (let i = 0; i < 120; i++) line([180 + (i * 29) % 260, 215 + (i * 17) % 60], [190 + (i * 29) % 260, 218 + (i * 17) % 60], light, 4);
        [[60, 300], [130, 315], [205, 300]].forEach(([x, y]) => { oval(x, y, 36, 40, dark); oval(x, y - 36, 24, 9, light); });
        farmer(350, 270, 1);
    }
}
