"use strict";

// 4.6 AB1-1 紅磚磁磚古早味老宅門窗＋右側僅保留一大一小兩個發酵缸

(function buildAB1_1_Facade() {
    const g = new THREE.Group();
    const c = document.createElement('canvas');
    c.width = 1600;
    c.height = 950;
    const ctx = c.getContext('2d');

    // 紅磚磁磚底
    ctx.fillStyle = '#a6573b';
    ctx.fillRect(0, 0, 1600, 950);
    ctx.strokeStyle = 'rgba(253, 227, 212, 0.3)';
    ctx.lineWidth = 2;
    for (let r = 0; r < 24; r++) {
        const y = r * 40;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1600, y);
        ctx.stroke();
        for (let col = 0; col < 20; col++) {
            const x = col * 85 + (r % 2) * 42;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + 40);
            ctx.stroke();
        }
    }

    // 左側豬肝紅木門綠紗門
    ctx.fillStyle = '#6c3826';
    ctx.fillRect(150, 95, 360, 855);
    ctx.fillStyle = '#016f7a';
    ctx.fillRect(175, 118, 310, 145);
    ctx.fillRect(175, 295, 142, 340);
    ctx.fillRect(343, 295, 142, 340);
    ctx.fillStyle = '#48261a';
    ctx.fillRect(175, 665, 142, 130);
    ctx.fillRect(343, 665, 142, 130);

    // 春聯
    ctx.fillStyle = '#9d5238';
    ctx.fillRect(534, 285, 48, 330);
    ctx.strokeStyle = '#c19a83';
    ctx.lineWidth = 2;
    ctx.strokeRect(537, 288, 42, 324);
    ctx.fillStyle = '#c19a83';
    ctx.font = 'bold 28px "Noto Serif TC", serif';
    ctx.textAlign = 'center';
    ['吉', '年', '增', '福', '添', '富', '貴'].forEach((ch, idx) => ctx.fillText(ch, 558, 326 + idx * 42));

    // 右側大窗與薄荷綠捲花鐵窗花
    ctx.fillStyle = '#5c3021';
    ctx.fillRect(610, 265, 840, 385);
    ctx.fillStyle = '#015760';
    ctx.fillRect(630, 285, 800, 345);
    ctx.strokeStyle = '#70cfd8';
    ctx.lineWidth = 4;
    function drawGrille(gx, gy, gw, gh) {
        ctx.strokeRect(gx, gy, gw, gh);
        for (let x = gx + 34; x < gx + gw - 15; x += 68) {
            for (let y = gy + 34; y < gy + gh - 15; y += 68) {
                ctx.beginPath();
                ctx.arc(x, y, 22, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
    }
    drawGrille(175, 118, 310, 145);
    drawGrille(630, 285, 800, 345);

    // 墨綠馬賽克磁磚腰牆
    ctx.fillStyle = '#015d66';
    ctx.fillRect(605, 655, 850, 220);
    ctx.fillStyle = '#252828';
    ctx.fillRect(605, 875, 850, 75);
    ctx.strokeStyle = 'rgba(255, 255, 255,0.25)';
    ctx.lineWidth = 1.5;
    for (let tx = 605; tx <= 1455; tx += 14) {
        ctx.beginPath();
        ctx.moveTo(tx, 655);
        ctx.lineTo(tx, 950);
        ctx.stroke();
    }

    const facade = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, WALL_HEIGHT - 0.15),
        new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.75 })
    );
    facade.position.set(0, (WALL_HEIGHT - 0.15) / 2, 0.01);
    g.add(facade);

    // 門口僅在右側保留一大一小兩個發酵缸
    const bigJar = createFermentationJar(0.34, 0.82, true);
    bigJar.position.set(-0.58, 0, 0.42);
    g.add(bigJar);

    const smallJar = createFermentationJar(0.23, 0.56, false);
    smallJar.position.set(0.02, 0, 0.38);
    g.add(smallJar);


    mountGroupOnWall(g, rawNodes.DIAG_7440_START, rawNodes.DIAG_7440_END, 1, 0, 0.03);
    registerInteractive(
        g,
        "AB1-1 古早味紅磚老宅門窗與發酵缸",
        "A 區｜入口＆節氣",
        "紅磚磁磚老宅門窗（紅木綠紗門、薄荷綠鐵窗花、春聯、墨綠馬賽克腰牆），右側靜置一大一小兩口發酵陶缸。"
    );
})();

