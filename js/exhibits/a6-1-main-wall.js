"use strict";
// A6-1：紅磚迎賓主牆，直書主標＋英文標題＋策展論述

(function buildA6_1_MainWall() {
    const panel = flatPanel(5.0, 3.1, 1600, 992, (ctx) => {
        ctx.fillStyle = '#fef4ee';
        ctx.textAlign = 'center';
        ctx.font = `900 150px ${FONT_SERIF}`;
        verticalText(ctx, '時光發酵所', 1450, 160, 160);
        ctx.font = `500 52px ${FONT_SERIF}`;
        verticalText(ctx, '台灣發酵食文化特展', 1290, 100, 62);
        ctx.fillStyle = THEME.peach;
        ctx.fillRect(1520, 30, 8, 130); ctx.fillRect(1460, 30, 68, 8);
        ctx.fillRect(1372, 830, 8, 130); ctx.fillRect(1372, 952, 68, 8);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#fef4ee';
        ctx.font = `800 66px ${FONT_SANS}`;
        ['THE HOUSE OF', 'FERMENTED', 'TIME'].forEach((t, i) => ctx.fillText(t, 80, 130 + i * 76));
        ctx.fillStyle = THEME.peach;
        ctx.font = `500 28px ${FONT_SANS}`;
        ctx.fillText('TAIWAN FERMENTATION CULTURE EXHIBITION', 80, 350);
        ctx.fillRect(80, 395, 90, 5);
        ctx.fillStyle = '#fef4ee';
        ctx.font = `400 32px ${FONT_SANS}`;
        wrapText(ctx, '台灣高溫高濕，蔬果豆穀總在特定節氣集中盛產，也極易腐敗。先民順應時序，用鹽、糖、麴與陽光，與看不見的微生物合作，把過剩化為能久藏的滋味。昔食，也是惜食。', 80, 470, 900, 58);
        ctx.font = `500 28px ${FONT_SANS}`;
        ['主辦單位｜中興大學 文創系', '協辦單位｜中興大學 創經系', '贊助單位｜文化部 沒有贊助']
            .forEach((t, i) => ctx.fillText(t, 80, 830 + i * 50));
    }, { transparent: true });
    panel.position.y = 1.9;
    const g = new THREE.Group();
    g.add(panel);
    mountGroupOnWall(g, rawNodes.A_INNER_L, rawNodes.A_INNER_M, 1, 0, 0.02);
    registerInteractive(g, "時光發酵所｜台灣發酵食文化特展", "A 區｜入口＆節氣",
        "順應節氣，把盛產的蔬果豆穀交給微生物與時間。主辦單位：中興大學 文創系；協辦單位：中興大學 創經系；贊助單位：文化部 沒有贊助。");
})();
