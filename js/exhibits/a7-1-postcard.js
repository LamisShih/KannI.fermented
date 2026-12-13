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
    hctx.fillText('歡迎免費索取・蓋章留念', 180, 86);

    const headerSign = new THREE.Mesh(
        new THREE.PlaneGeometry(0.62, 0.19),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hc) })
    );
    headerSign.position.set(0, 1.38, 0.24);
    rackGroup.add(headerSign);

    // 左側：三折頁展覽 DM 疊放
    const dmCard = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.32, 0.05),
        new THREE.MeshStandardMaterial({ color: 0xfbc8ab, roughness: 0.45 })
    );
    dmCard.position.set(-0.16, 1.06, 0.39);
    dmCard.rotation.x = -0.24;
    rackGroup.add(dmCard);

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
        "A7-1 角落 DM 架：展覽 DM 與集章明信片",
        "A 區｜入口＆節氣",
        "展覽摺頁 DM 與集章明信片。帶著明信片到 A、B、C、D 四個蓋章台，一區蓋一色。",
        () => takeA71Postcard()
    );
})();

window.takeA71Postcard = function () {
    hasVisitorPostcard = true;
    focusWallView('A7-1');
    showExhibitInfo(
        "📩 已在 A7-1 DM 架領取《時光發酵所》DM 與集章明信片！",
        "A 區｜入口＆節氣",
        "您已拿取展覽導覽 DM 與一張專屬集章明信片（目前集章數：" + ab11StampCount + " 枚）。歡迎繼續前往 AB1-1 古早味門窗旁的蓋章處蓋章留念！"
    );
};
