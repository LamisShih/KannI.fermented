"use strict";
// 多件展品共用的立體道具（蔬果、竹籃、陶甕、碗盤、展台），修改會影響所有使用的展品

function mat(color, rough = 0.6, extra = {}) {
    return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: rough }, extra));
}
function part(group, geo, material, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    group.add(m);
    return m;
}
const ball = (r) => new THREE.SphereGeometry(r, 14, 10);
const cyl = (a, b, h, n = 12) => new THREE.CylinderGeometry(a, b, h, n);

// 單一蔬果食材，大小約 0.1～0.3 公尺，原點在中心
function createProduce(kind) {
    const g = new THREE.Group();
    const leaf = (x, y, z, s, color = 0x5c8a3a) => {
        const l = part(g, ball(0.05), mat(color, 0.7), x, y, z);
        l.scale.set(s * 0.6, s, s * 0.18);
        return l;
    };
    if (kind === 'cabbage' || kind === 'mustard') {
        part(g, ball(0.085), mat(kind === 'mustard' ? 0x6d9440 : 0xc9dc95, 0.7)).scale.set(1, 0.9, 1);
        for (let i = 0; i < 5; i++) {
            const a = i * 1.26;
            const l = leaf(Math.cos(a) * 0.07, -0.02, Math.sin(a) * 0.07, 1.8, kind === 'mustard' ? 0x4f7a2e : 0x8fb45a);
            l.rotation.set(0, Math.PI / 2 - a, 0);
        }
    } else if (kind === 'radish' || kind === 'carrot') {
        const c = kind === 'carrot' ? 0xd27430 : 0xf4f1e8;
        part(g, cyl(0.05, 0.015, 0.22), mat(c));
        part(g, ball(0.05), mat(c), 0, 0.11, 0).scale.y = 0.5;
        for (let i = -1; i <= 1; i++) leaf(i * 0.025, 0.18, 0, 1.4).rotation.z = -i * 0.4;
    } else if (kind === 'pineapple') {
        part(g, ball(0.075), mat(0xd9a426, 0.8, { flatShading: true })).scale.y = 1.4;
        for (let i = 0; i < 7; i++) part(g, new THREE.ConeGeometry(0.02, 0.11, 5), mat(0x4f7a2e), Math.cos(i) * 0.02, 0.14, Math.sin(i) * 0.02).rotation.z = Math.cos(i) * 0.5;
    } else if (kind === 'bamboo') {
        part(g, new THREE.ConeGeometry(0.07, 0.24, 9), mat(0xb08a55, 0.85));
        part(g, new THREE.ConeGeometry(0.055, 0.2, 7), mat(0xd9c38c, 0.8), 0.02, 0.03, 0.02);
    } else if (kind === 'chili') {
        for (let i = 0; i < 4; i++) {
            const c = part(g, new THREE.ConeGeometry(0.018, 0.17, 8), mat(i % 3 ? 0xc0282a : 0x5c8a3a, 0.35), (i - 1.5) * 0.035, 0, (i % 2) * 0.02);
            c.rotation.z = Math.PI + (i - 1.5) * 0.3;
        }
    } else if (kind === 'melon' || kind === 'gourd' || kind === 'bitter') {
        const color = kind === 'melon' ? 0x55723d : kind === 'bitter' ? 0xb9cf8a : 0x6e9a3c;
        const m = part(g, ball(0.06), mat(color, 0.55, { flatShading: kind === 'bitter' }));
        m.scale.set(kind === 'melon' ? 2.2 : 2, kind === 'melon' ? 1.2 : 0.75, kind === 'melon' ? 1.2 : 0.75);
    } else if (kind === 'ginger' || kind === 'taro' || kind === 'potato') {
        const color = kind === 'taro' ? 0x7a5c48 : kind === 'potato' ? 0x9c4a55 : 0xd8b57a;
        [[0, 0, 0, 1], [0.07, 0.015, 0.01, 0.7], [-0.06, -0.005, 0.03, 0.75]].forEach(([x, y, z, s]) => part(g, ball(0.055 * s), mat(color, 0.9), x, y, z).scale.x = 1.3);
    } else if (kind === 'pork') {
        [0x8e3b2c, 0xf1dcc7, 0x9b4332, 0xf1dcc7, 0x6d2a1d].forEach((c, i) => part(g, new THREE.BoxGeometry(0.24, 0.022, 0.1), mat(c, 0.45), 0, -0.045 + i * 0.022, 0));
    } else if (kind === 'tofu') {
        for (let i = 0; i < 4; i++) part(g, new THREE.BoxGeometry(0.08, 0.055, 0.08), mat(0xefdfae, 0.7), (i % 2 - 0.5) * 0.095, 0, (Math.floor(i / 2) - 0.5) * 0.095);
    } else if (kind === 'beans' || kind === 'rice' || kind === 'redrice') {
        const color = kind === 'beans' ? 0x25201d : kind === 'rice' ? 0xf1e8d2 : 0x9d2f2a;
        for (let i = 0; i < 46; i++) {
            const a = i * 2.4, r = 0.012 * Math.sqrt(i);
            part(g, new THREE.SphereGeometry(0.017, 6, 5), mat(color, 0.5), Math.cos(a) * r, 0.045 - r * 0.6 + (i % 3) * 0.008, Math.sin(a) * r);
        }
    } else if (kind === 'flower') {
        for (let i = 0; i < 6; i++) part(g, ball(0.035), mat(0xb3263f, 0.5), Math.cos(i * 1.05) * 0.045, 0, Math.sin(i * 1.05) * 0.045).scale.y = 0.5;
        part(g, ball(0.025), mat(0x7a1830), 0, 0.02, 0);
    } else {
        // 圓形果實與蔥蒜：番茄、蒜頭、青梅、芒果、柚子、百香果、甜柿、龍眼、桑椹、破布子
        const spec = {
            tomato: [0xc93327, 0.045, 5, 1], garlic: [0xf2ead8, 0.042, 5, 0.85], plum: [0x9cb04a, 0.036, 6, 1],
            mango: [0xe0962e, 0.065, 3, 0.8], pomelo: [0xd6c95a, 0.095, 2, 1.1], passion: [0x5e2a48, 0.045, 4, 1],
            persimmon: [0xd9661f, 0.058, 4, 0.8], longan: [0xa9783f, 0.028, 9, 1], mulberry: [0x3d1c3a, 0.025, 9, 1.3],
            cordia: [0xc9b27a, 0.022, 11, 1], onion: [0x9c3f5c, 0.045, 5, 1.1]
        }[kind] || [0x8fae4e, 0.045, 4, 1];
        const [color, r, n, sy] = spec;
        for (let i = 0; i < n; i++) {
            const a = i * 2.4, d = i ? r * 1.25 * Math.sqrt(i) : 0;
            part(g, ball(r), mat(color, 0.4), Math.cos(a) * d, (i % 2) * r * 0.4, Math.sin(a) * d * 0.7).scale.y = sy;
        }
        leaf(0, r * 1.5, 0, 0.9).rotation.z = 0.8;
    }
    return g;
}

// 一籃份量的蔬果
function createProduceItems(kind) {
    const g = new THREE.Group();
    const small = ['tomato', 'garlic', 'plum', 'chili', 'onion', 'longan'].includes(kind);
    const n = small ? 3 : 2;
    for (let i = 0; i < n; i++) {
        const p = createProduce(kind);
        p.position.set((i - (n - 1) / 2) * 0.13, (i % 2) * 0.04, (i % 2) * 0.05);
        p.rotation.set(0.3 * i, i * 2, 0.2);
        g.add(p);
    }
    return g;
}

let weaveTexture = null;
function createWovenBasket(rT, rB, h, tx, tz) {
    if (!weaveTexture) {
        weaveTexture = canvasTexture(128, 128, ctx => {
            ctx.fillStyle = '#8d6436'; ctx.fillRect(0, 0, 128, 128);
            for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
                ctx.fillStyle = (x + y) % 2 ? '#c89a5e' : '#b4844a';
                ctx.fillRect(x * 16 + 1, y * 16 + 2, 14, 12);
            }
        });
        weaveTexture.wrapS = weaveTexture.wrapT = THREE.RepeatWrapping;
        weaveTexture.repeat.set(3, 1);
    }
    const bg = new THREE.Group();
    const wicker = mat(0xffffff, 0.9, { map: weaveTexture, side: THREE.DoubleSide });
    part(bg, new THREE.CylinderGeometry(rT, rB, h, 24, 1, true), wicker);
    part(bg, new THREE.CircleGeometry(rB, 24), mat(0x96703f, 0.9, { side: THREE.DoubleSide }), 0, -h * 0.48, 0).rotation.x = Math.PI / 2;
    part(bg, new THREE.TorusGeometry(rT, 0.022, 8, 28), mat(0xa9793f, 0.85), 0, h / 2, 0).rotation.x = Math.PI / 2;
    bg.rotation.set(tx, 0, tz);
    return bg;
}

function createFermentationJar(radius, height, isRedCloth) {
    const jg = new THREE.Group();
    const pts = [[0.01, 0], [0.72, 0], [1.0, 0.48], [0.92, 0.85], [0.7, 0.96], [0.68, 1]]
        .map(([r, y]) => new THREE.Vector2(radius * r, height * y));
    part(jg, new THREE.LatheGeometry(pts, 28), mat(0x432318, 0.3, { metalness: 0.08 }));
    if (isRedCloth) {
        part(jg, cyl(radius * 0.74, radius * 0.86, height * 0.14, 24), mat(THEME.brick, 0.95), 0, height * 0.99, 0);
        part(jg, new THREE.TorusGeometry(radius * 0.8, 0.012, 8, 28), mat(0xe3aa80, 0.9), 0, height * 0.95, 0).rotation.x = Math.PI / 2;
    } else {
        part(jg, cyl(radius * 0.76, radius * 0.76, 0.05, 24), mat(0xd78245, 0.75), 0, height + 0.02, 0);
    }
    return jg;
}

// 白色圓弧展台
function createPlinth(radius, height, color = 0xfeeee4) {
    const g = new THREE.Group();
    part(g, cyl(radius, radius, height, 48), mat(color, 0.55), 0, height / 2, 0).receiveShadow = true;
    return g;
}
