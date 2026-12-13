"use strict";
// B 區中央：長木桌與長板凳的拍照造景

(function buildPhotoTable() {
    const [bx, bz] = toWorld([22.1, 23.3]);   // 靠近 B6-2，長邊南北向
    const g = new THREE.Group();
    g.position.set(bx, 0, bz);
    g.rotation.y = Math.PI / 2;
    const wood = mat(0x9a6438, 0.7), woodDark = mat(0x6e4324, 0.75);

    // 木桌：三片桌板＋四支桌腳
    [-0.38, 0, 0.38].forEach(z => part(g, new THREE.BoxGeometry(3.2, 0.07, 0.37), wood, 0, 0.77, z));
    [-1.42, 1.42].forEach(x => [-0.43, 0.43].forEach(z => part(g, new THREE.BoxGeometry(0.11, 0.74, 0.11), woodDark, x, 0.37, z)));
    part(g, new THREE.BoxGeometry(2.85, 0.09, 0.07), woodDark, 0, 0.25, 0);
    // 長板凳
    [-1.02, 1.02].forEach(z => {
        part(g, new THREE.BoxGeometry(2.9, 0.07, 0.32), wood, 0, 0.45, z);
        [-1.25, 1.25].forEach(x => part(g, new THREE.BoxGeometry(0.1, 0.43, 0.28), woodDark, x, 0.215, z));
    });

    const put = (obj, x, z, y = 0.805, s = 1) => { obj.position.set(x, y, z); obj.scale.setScalar(s); g.add(obj); };
    // 發酵缸
    put(createFermentationJar(0.19, 0.4, true), -1.3, -0.25);
    put(createFermentationJar(0.13, 0.28, false), -1.0, 0.2);
    // 竹籃蔬菜
    [[-0.55, -0.1, 'cabbage'], [0.15, -0.3, 'radish'], [1.25, 0.2, 'chili']].forEach(([x, z, kind]) => {
        const b = createWovenBasket(0.23, 0.17, 0.14, 0, 0);
        const items = createProduceItems(kind);
        items.position.y = 0.09;
        b.add(items);
        put(b, x, z, 0.875);
    });
    [['mustard', -0.15, 0.3], ['ginger', 0.45, 0.28], ['garlic', 0.62, -0.05]].forEach(([k, x, z]) => put(createProduce(k), x, z, 0.87));
    // 調味料瓶罐
    [[0.8, -0.3, THEME.brick], [0.95, -0.25, 0x2b140a], [1.1, -0.33, THEME.orange]].forEach(([x, z, color]) => {
        const bottle = new THREE.Group();
        part(bottle, cyl(0.055, 0.06, 0.2, 18), mat(color, 0.2), 0, 0.1, 0);
        part(bottle, cyl(0.022, 0.028, 0.08), mat(color, 0.2), 0, 0.23, 0);
        part(bottle, cyl(0.026, 0.026, 0.03), mat(0xfbc8ab, 0.6), 0, 0.28, 0);
        put(bottle, x, z);
    });
    // 鹽缽、砧板、木杓
    const salt = new THREE.Group();
    part(salt, cyl(0.12, 0.08, 0.08, 24), mat(THEME.teal, 0.4), 0, 0.04, 0);
    part(salt, new THREE.ConeGeometry(0.1, 0.07, 20), mat(0xf7f6f0, 0.9), 0, 0.11, 0);
    put(salt, 0.35, 0.02);
    put(new THREE.Group().add(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.035, 0.28), woodDark)), -0.65, 0.25, 0.825);
    const spoon = new THREE.Group();
    part(spoon, ball(0.055), wood, -0.14, 0.03, 0).scale.y = 0.5;
    part(spoon, cyl(0.013, 0.013, 0.28), wood, 0.03, 0.035, 0).rotation.z = Math.PI / 2;
    put(spoon, 0.1, 0.12);
    // 溫度計
    const thermo = new THREE.Group();
    part(thermo, new THREE.BoxGeometry(0.13, 0.46, 0.035), mat(0xfef6f1, 0.6), 0, 0.23, 0);
    part(thermo, cyl(0.012, 0.012, 0.3), mat(0xc0282a, 0.3), 0, 0.26, 0.025);
    part(thermo, ball(0.03), mat(0xc0282a, 0.3), 0, 0.09, 0.025);
    for (let i = 0; i < 9; i++) part(thermo, new THREE.BoxGeometry(0.03, 0.005, 0.005), mat(0x3f4648), 0.035, 0.12 + i * 0.035, 0.022);
    put(thermo, 1.42, -0.2);

    registerInteractive(g, '阿嬤的工作桌', 'B 區｜拍照造景',
        '坐上長板凳，和發酵缸、竹籃、溫度計合影。這些是早年廚房裡做發酵食的日常工具。');
    addObstacle(bx, bz, 2.45, 3.2);
})();
