"use strict";
// C6：世界地圖＋各地發酵食圖片與看板

(function buildC6_WorldFermentMap() {
    // 簡化的大陸輪廓（經度, 緯度）
    const LAND = [
        [[-168, 66], [-135, 70], [-95, 72], [-60, 55], [-75, 40], [-81, 25], [-97, 26], [-90, 15], [-78, 8], [-105, 20], [-125, 40], [-135, 58]],
        [[-78, 8], [-50, 0], [-35, -7], [-48, -28], [-68, -55], [-75, -45], [-71, -18], [-81, -5]],
        [[-10, 36], [-9, 44], [2, 51], [-5, 58], [10, 64], [30, 71], [60, 70], [100, 77], [180, 68], [160, 60], [140, 55], [141, 45], [122, 40], [121, 30], [108, 20], [109, 11], [100, 8], [98, 16], [90, 22], [80, 8], [73, 20], [57, 25], [44, 12], [34, 28], [36, 36], [27, 37], [23, 36], [15, 40], [0, 40]],
        [[-17, 15], [-10, 35], [10, 37], [32, 31], [43, 11], [51, 11], [40, -15], [27, -34], [18, -35], [12, -6], [9, 4], [-8, 5]],
        [[114, -22], [130, -12], [142, -11], [153, -28], [146, -39], [115, -34]],
        [[130, 31], [136, 34], [141, 38], [142, 44], [138, 37], [131, 34]],
        [[96, 5], [106, -6], [120, -9], [140, -5], [118, 5], [109, 2]]
    ];
    const MW = 2048, MH = 1100;
    const xy = (lon, lat) => [(lon + 180) / 360 * MW, (80 - lat) / 140 * (MH - 40) + 20];
    // [圖, 名稱, 地區, 所在經緯, 圖片位置]
    const PINS = [
        ['sauerkraut', '德國酸菜', '德國', [10, 51], [780, 130]],
        ['cheese', '藍紋乳酪', '法國', [2, 45], [580, 330]],
        ['yogurt', '優格', '土耳其・希臘', [30, 39], [1150, 140]],
        ['bread', '酸麵包', '美國舊金山', [-122, 37], [170, 250]],
        ['cacao', '可可發酵', '南美洲', [-60, -10], [430, 800]],
        ['natto', '納豆・味噌', '日本', [138, 36], [1890, 190]],
        ['kimchi', '辛奇', '韓國', [128, 37], [1520, 130]],
        ['tofu', '臭豆腐・蔭油', '台灣', [121, 24], [1890, 520]],
        ['fishsauce', '魚露', '越南・泰國', [104, 15], [1390, 730]],
        ['tempeh', '天貝', '印尼', [110, -7], [1620, 850]],
        ['injera', '畫眉草餅 Injera', '衣索比亞', [39, 9], [980, 760]]
    ];

    const panel = flatPanel(6.6, 3.3, MW, MH, ctx => {
        ctx.fillStyle = '#565f61'; ctx.fillRect(0, 0, MW, MH);
        ctx.fillStyle = THEME.peach;
        LAND.forEach(poly => { ctx.beginPath(); poly.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](...xy(a, b))); ctx.closePath(); ctx.fill(); });
        ctx.textAlign = 'center';
        PINS.forEach(([kind, name, region, [lon, lat], [px, py]]) => {
            const [x, y] = xy(lon, lat);
            ctx.strokeStyle = THEME.orange; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke();
            ctx.fillStyle = THEME.brick; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fef6f1'; ctx.beginPath(); ctx.arc(px, py, 82, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = THEME.teal; ctx.lineWidth = 8; ctx.stroke();
            pic(ctx, kind, px, py - 4, 58);
            ctx.fillStyle = 'rgba(31,36,37,0.92)'; ctx.fillRect(px - 120, py + 88, 240, 70);
            ctx.fillStyle = '#ffffff'; ctx.font = `700 30px ${FONT_SERIF}`; ctx.fillText(name, px, py + 120, 230);
            ctx.font = `400 22px ${FONT_SANS}`; ctx.fillText(region, px, py + 148);
        });
    });
    panel.position.set(0, 1.85, 0.03);
    const g = new THREE.Group();
    g.add(panel);

    [
        [-4.3, '風土決定滋味', THEME.teal, '高溫多濕的亞洲擅長以麴菌製醬；寒冷的歐洲用乳酸菌保存高麗菜與乳品；熱帶沿海把魚蝦化為鮮味。'],
        [4.3, '同樣的智慧', THEME.brick, '各地的人用鹽、時間與微生物對付盛產與匱乏。發酵食是世界共通的惜食語言。']
    ].forEach(([x, title, color, text]) => {
        const board = flatPanel(1.6, 2.4, 500, 750, ctx => {
            ctx.fillStyle = '#fef6f1'; ctx.fillRect(0, 0, 500, 750);
            ctx.fillStyle = color; ctx.fillRect(0, 0, 500, 160);
            ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
            ctx.font = `700 54px ${FONT_SERIF}`; ctx.fillText(title, 250, 100, 460);
            ctx.fillStyle = THEME.ink; ctx.textAlign = 'left';
            ctx.font = `400 36px ${FONT_SANS}`; wrapText(ctx, text, 44, 250, 412, 62);
        });
        board.position.set(x, 1.85, 0.03);
        g.add(board);
    });

    mountGroupOnWall(g, rawNodes.C_RIGHT_BOT, rawNodes.C_RIGHT_TOP, -1, 0, 0.02);
    registerInteractive(g, '世界發酵食地圖', 'C 區｜發酵生活',
        '從德國酸菜、韓國辛奇、日本納豆到台灣蔭油與印尼天貝，不同風土養出不同的發酵滋味。');
})();
