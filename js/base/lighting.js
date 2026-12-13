"use strict";
// 燈光計畫：環境光打底＋軌道投射燈重點照明（色溫 3000K～4000K）
// 為了效能，全場燈具都有燈頭，但只讓離參觀者最近的 8 盞實際發光

const LIGHT_PLAN = {
    A1: [0xfcd0b7, 1.0], A2: [0xfcd0b7, 0.9], A3: [0xf7c5a8, 0.75], A5: [0xf3c2a6, 1.0], A6: [0xf3c2a6, 1.0], A7: [0xf3c2a6, 0.9], AB1: [0xedbda2, 0.85],
    B1: [0xfde9de, 0.7], B2: [0xbfeaee, 0.45], B3: [0xfef2eb, 1.0], B4: [0xfbc9ac, 1.1], B5: [0xfbc9ac, 1.0], B6: [0xfde9de, 0.85],
    C1: [0xfde9de, 0.6], C2: [0xbfeaee, 0.4], 'C3-L': [0xfde9de, 0.8], 'C3-R': [0xfde9de, 0.8], C4: [0xfde9de, 0.7], C5: [0xfbc9ac, 1.15], C6: [0xfde9de, 0.7],
    D1: [0xfcddca, 0.9], D2: [0xfcddca, 1.1], D3: [0xfcddca, 0.9], D4: [0xfcddca, 0.8]
};

const fixtureGroup = new THREE.Group();
fixtureGroup.visible = false;
scene.add(fixtureGroup);
const lightSpots = [];

(function buildTracks() {
    const rail = new THREE.MeshStandardMaterial({ color: 0x252829, roughness: 0.5, metalness: 0.4 });
    const lens = new THREE.MeshBasicMaterial({ color: 0xfde9de });
    const bar = (a, b) => {
        const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 1, 0.025, 6, false), rail);
        fixtureGroup.add(m);
    };
    wallSegments.forEach(([p1, p2, , wallId, inner, double]) => {
        const plan = LIGHT_PLAN[wallId];
        if (!plan) return;
        const [x1, z1] = toWorld(p1), [x2, z2] = toWorld(p2);
        const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
        (double ? [1, -1] : [inner]).forEach(side => {
            const nx = -dz / len * side, nz = dx / len * side;
            const y = WALL_HEIGHT - 0.08, off = 1.25;
            bar(new THREE.Vector3(x1 + nx * off, y, z1 + nz * off), new THREE.Vector3(x2 + nx * off, y, z2 + nz * off));
            const n = Math.max(1, Math.round(len / 2.6));
            for (let i = 0; i < n; i++) {
                const t = (i + 0.5) / n;
                const pos = new THREE.Vector3(x1 + dx * t + nx * off, y - 0.14, z1 + dz * t + nz * off);
                const target = new THREE.Vector3(x1 + dx * t + nx * 0.2, 1.5, z1 + dz * t + nz * 0.2);
                const head = new THREE.Group();
                const can = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.2, 14), rail);
                can.rotation.x = Math.PI / 2;
                const face = new THREE.Mesh(new THREE.CircleGeometry(0.065, 14), lens);
                face.position.z = 0.102;
                head.add(can, face);
                head.position.copy(pos);
                head.lookAt(target);
                fixtureGroup.add(head);
                lightSpots.push({ pos, target, color: plan[0], power: plan[1] });
            }
        });
    });
})();

const spotPool = [];
for (let i = 0; i < 8; i++) {
    const s = new THREE.SpotLight(0xffffff, 0, 7.5, 0.72, 0.65, 1);
    scene.add(s, s.target);
    spotPool.push(s);
}

function updateSpotPool(position, forward) {
    lightSpots.forEach(l => {
        const dx = l.target.x - position.x, dz = l.target.z - position.z;
        const d = Math.hypot(dx, dz);
        // 身後的燈排後面
        l.rank = d + (dx * forward.x + dz * forward.z < 0 ? 4 : 0);
    });
    lightSpots.sort((a, b) => a.rank - b.rank);
    spotPool.forEach((s, i) => {
        const l = lightSpots[i];
        s.position.copy(l.pos);
        s.target.position.copy(l.target);
        s.color.setHex(l.color);
        s.intensity = l.power * 0.45;
    });
}
