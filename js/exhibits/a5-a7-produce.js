"use strict";
// A5、A7-1：S 型瀑布式竹編蔬果牆（竹籃沿曲線垂墜，底部堆成豐收角落）

function buildCascadeProduceWall(code, p1, p2, sideSign, along = 0) {
    const g = new THREE.Group();
    const kinds = ['garlic', 'chili', 'tomato', 'onion', 'ginger', 'cabbage', 'radish', 'tomato'];
    const curve = new THREE.CatmullRomCurve3([[-1.15, 3.35], [0.1, 3.1], [0.55, 2.35], [-0.15, 1.65], [-0.35, 0.95], [0.1, 0.4]]
        .map(([x, y]) => new THREE.Vector3(x, y, 0.12)));
    part(g, new THREE.TubeGeometry(curve, 40, 0.035, 7, false), mat(0x9b5137, 0.95));

    for (let i = 0; i < 17; i++) {
        const p = curve.getPoint(i / 16);
        const side = i % 2 ? 1 : -1;
        const r = 0.17 + (i % 3) * 0.03;
        const basket = createWovenBasket(r, r * 0.68, r * 0.95, 1.05 + (i % 3) * 0.12, side * (0.3 + (i % 4) * 0.12));
        basket.position.set(p.x + side * 0.13, p.y, 0.24 + (i % 3) * 0.05);
        const items = createProduceItems(kinds[i % kinds.length]);
        items.scale.setScalar(0.9);
        items.position.y = r * 0.45;
        basket.add(items);
        g.add(basket);
    }
    for (let i = 0; i < 90; i++) {
        const p = curve.getPoint(i / 89);
        const l = part(g, ball(0.06), mat(i % 3 ? 0x02909e : 0x14b0c0, 0.8), p.x + Math.sin(i * 2.3) * 0.38, p.y + Math.cos(i * 1.7) * 0.14, 0.14 + (i % 4) * 0.04);
        l.scale.set(1.5, 0.55, 0.2);
        l.rotation.z = i * 0.8;
    }
    [[-0.75, 0.28, 0.45, 'tomato'], [-0.2, 0.22, 0.72, 'radish'], [0.38, 0.3, 0.5, 'cabbage'], [0.85, 0.2, 0.7, 'chili'], [0.95, 0.26, 0.3, 'garlic']]
        .forEach(([x, r, z, kind], i) => {
            const b = createWovenBasket(r, r * 0.75, r * 0.9, 0.08, (i - 2) * 0.05);
            b.position.set(x, r * 0.5, z);
            const items = createProduceItems(kind);
            items.position.y = r * 0.45;
            b.add(items);
            g.add(b);
        });

    mountGroupOnWall(g, p1, p2, sideSign, along, 0.03);
    registerInteractive(g, `${code} 豐收瀑布`, "A 區｜入口＆節氣",
        "竹編籃沿著枝藤一路垂落到地面，盛著蒜頭、辣椒、番茄、老薑、高麗菜與蘿蔔，呈現台灣節氣盛產的豐饒，也是「惜食」故事的起點。");
}

buildCascadeProduceWall("A5", rawNodes.A_BR_CORNER, rawNodes.A_VERT_4260_TOP, -1, -0.5);   // 右側留位置給測驗台
buildCascadeProduceWall("A7-1", rawNodes.A_INNER_M, rawNodes.A_INNER_R, 1);
