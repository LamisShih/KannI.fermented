"use strict";

// 4.2B A7-1 角落：展覽 DM 與蓋章明信片架

(function buildA7_1_DMRack() {
    const rackGroup = new THREE.Group();

    // 胡桃木立式斜層 DM 架本體
    const woodMat = new THREE.MeshStandardMaterial({ color: THEME.brick, roughness: 0.65 });
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.28, 0.34), woodMat);
    stand.position.set(0, 0.64, 0.22);
    stand.castShadow = true;
    stand.receiveShadow = true;
    rackGroup.add(stand);

    // 頂部標題小牌
    const hc = document.createElement('canvas');
    hc.width = 360;
    hc.height = 110;
    const hctx = hc.getContext('2d');
    hctx.fillStyle = '#a6573b';
    hctx.fillRect(0, 0, 360, 110);
    hctx.strokeStyle = '#fbc8ab';
    hctx.lineWidth = 6;
    hctx.strokeRect(4, 4, 352, 102);
    hctx.fillStyle = '#fef6f1';
    hctx.font = 'bold 28px "Noto Sans TC", sans-serif';
    hctx.textAlign = 'center';
    hctx.fillText('展覽 DM ＆ 集章明信片', 180, 48);
    hctx.fillStyle = '#e9b99e';
    hctx.font = '20px "Noto Sans TC", sans-serif';
    hctx.fillText('明信片領取處・免費索取', 180, 86);

    const headerSign = new THREE.Mesh(
        new THREE.PlaneGeometry(0.62, 0.19),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc) })
    );
    headerSign.position.set(0, 1.38, 0.24);
    rackGroup.add(headerSign);

    // 左側：三折頁展覽 DM 疊放（封面朝外）
    const loader = new THREE.TextureLoader();
    const coverTex = loader.load(DM_ART.cover);
    const dmStack = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.336, 0.05),
        new THREE.MeshStandardMaterial({ color: 0xfef6f1, roughness: 0.5 })
    );
    dmStack.position.set(-0.17, 1.07, 0.43);
    dmStack.rotation.x = -0.24;
    const dmFront = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.336), new THREE.MeshBasicMaterial({ map: coverTex }));
    dmFront.position.z = 0.027;
    dmStack.add(dmFront);
    rackGroup.add(dmStack);

    // 架身正面：攤開的三折頁（內頁），三個折面微微前後起伏
    const insideTex = loader.load(DM_ART.inside);
    const panels = [100 / 297, 100 / 297, 97 / 297];
    let u = 0;
    panels.forEach((share, i) => {
        const geo = new THREE.PlaneGeometry(0.62 * share, 0.438);
        const uv = geo.attributes && geo.attributes.uv;
        if (uv) for (let k = 0; k < uv.count; k++) uv.setX(k, u + uv.getX(k) * share);
        const panel = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: insideTex }));
        panel.position.set(-0.31 + 0.62 * (u + share / 2), 0.56, 0.412);
        panel.rotation.y = [0.1, -0.1, 0.1][i];
        rackGroup.add(panel);
        u += share;
    });

    // 右側：空白蓋章明信片疊放
    const postCard = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.20, 0.06),
        new THREE.MeshStandardMaterial({ color: 0xfef6f1, roughness: 0.5 })
    );
    postCard.position.set(0.16, 1.04, 0.39);
    postCard.rotation.x = -0.24;
    rackGroup.add(postCard);

    // 貼齊 A7-1 靠近 A5 轉角的右側邊緣（offsetAlong = +1.35）
    mountGroupOnWall(rackGroup, rawNodes.A_INNER_M, rawNodes.A_INNER_R, 1, 1.35, 0.03);
    registerInteractive(
        rackGroup,
        "明信片領取處（DM 架）",
        "A 區｜入口＆節氣",
        "點一下領取展覽摺頁 DM 與集章明信片，領到後才能「瀏覽 DM」。帶著明信片到 A、B、C、D 四個蓋章台，一區蓋一層。",
        () => takeDM()
    );
})();
// takeDM 定義在 dm.js
