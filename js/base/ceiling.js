"use strict";
// 天花板、嵌燈與分區掛旗（只在參觀者視角顯示，鳥瞰時自動收起）

const ceilingGroup = new THREE.Group();
ceilingGroup.visible = false;
scene.add(ceilingGroup);

(function buildCeiling() {
    const ceiling = new THREE.Mesh(floorMesh.geometry,
        new THREE.MeshStandardMaterial({ color: 0x4a5153, roughness: 0.95, side: THREE.BackSide, emissive: 0x17191a }));
    ceiling.rotation.x = -Math.PI / 2;
    ceiling.position.y = WALL_HEIGHT;
    ceilingGroup.add(ceiling);

    // 格柵樑
    const beam = new THREE.MeshStandardMaterial({ color: 0xb0b6b7, roughness: 0.8 });
    const inside = (x, z) => isInsideGallery(x + CENTER_X, z + CENTER_Z);
    for (let x = -CENTER_X + 0.8; x < CENTER_X; x += 1.6) {
        let start = null;
        for (let z = -CENTER_Z; z <= CENTER_Z + 0.4; z += 0.4) {
            if (inside(x, z) && start === null) start = z;
            if (!inside(x, z) && start !== null) {
                const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, z - start), beam);
                m.position.set(x, WALL_HEIGHT - 0.05, (start + z) / 2);
                ceilingGroup.add(m);
                start = null;
            }
        }
    }

    // 分區掛旗
    [
        [[7.6, 24.6], '昔食', 'Season', THEME.brick],
        [[19.5, 20.5], '製作', 'Make', THEME.teal],
        [[34.4, 23.0], '生活', 'Live', THEME.orange],
        [[45.2, 10.0], '選物', 'Choose', THEME.grey]
    ].forEach(([pt, zh, en, color]) => {
        const [x, z] = toWorld(pt);
        const tex = canvasTexture(300, 620, ctx => {
            ctx.fillStyle = THEME.paper; ctx.fillRect(0, 0, 300, 620);
            ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
            ctx.font = `700 150px ${FONT_SERIF}`;
            verticalText(ctx, zh, 150, 190, 180);
            ctx.fillStyle = color;
            ctx.font = `700 52px ${FONT_SANS}`; ctx.fillText(en, 150, 540);
            ctx.fillRect(100, 570, 100, 8);
        });
        const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.16),
            new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide }));
        const back = banner.clone();
        back.rotation.y = Math.PI;
        const g = new THREE.Group();
        g.add(banner, back);
        g.position.set(x, WALL_HEIGHT - 0.68, z);
        g.rotation.y = 0.5;
        ceilingGroup.add(g);
    });
})();
