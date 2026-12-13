"use strict";

// 溫潤木紋展廳地板
function createWoodFloorTexture() {
    const tex = canvasTexture(1024, 1024, ctx => {
        for (let row = 0; row < 16; row++) {
            for (let k = -1; k < 4; k++) {
                const x = k * 340 + (row % 3) * 113;
                const t = (row * 5 + k * 3 + 16) % 5;
                ctx.fillStyle = ['#df9c6c', '#dc9460', '#e1a376', '#db8f58', '#de9967'][t];
                ctx.fillRect(x, row * 64, 340, 64);
                ctx.fillStyle = 'rgba(77, 41, 28,0.22)';
                ctx.fillRect(x, row * 64, 2, 64);
                ctx.fillRect(x, row * 64, 340, 1.5);
            }
        }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(0.16, 0.16);
    return tex;
}

const floorShape = new THREE.Shape();
floorPolygonPoints.forEach((pt, idx) => {
    const [wx, wz] = toWorld(pt);
    if (idx === 0) floorShape.moveTo(wx, -wz);
    else floorShape.lineTo(wx, -wz);
});
floorShape.closePath();

const floorMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(floorShape),
    new THREE.MeshStandardMaterial({ map: createWoodFloorTexture(), roughness: 0.72, metalness: 0.04 })
);
floorMesh.rotation.x = -Math.PI / 2;
floorMesh.receiveShadow = true;
scene.add(floorMesh);

// 牆面材質產生器：紅磚色 (#a6573b) 或 古早味米白色 (#feebe0)
function createWallMaterial(style) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    if (style === 'brick') {
        ctx.fillStyle = '#a6573b';
        ctx.fillRect(0, 0, 512, 512);
        const rows = 16;
        const cols = 8;
        const rh = 512 / rows;
        const cw = 512 / cols;
        for (let r = 0; r < rows; r++) {
            const ox = (r % 2 === 0) ? 0 : -cw * 0.5;
            for (let col = -1; col <= cols; col++) {
                const shade = ((r * 7 + col * 13) % 5) * 4 - 8;
                ctx.fillStyle = shade > 0 ? 'rgba(253, 224, 207,0.06)' : 'rgba(30, 15, 10,0.09)';
                ctx.fillRect(col * cw + ox + 2, r * rh + 2, cw - 4, rh - 4);
            }
        }
        ctx.strokeStyle = 'rgba(253, 231, 218, 0.28)';
        ctx.lineWidth = 2;
        for (let r = 0; r <= rows; r++) {
            ctx.beginPath();
            ctx.moveTo(0, r * rh);
            ctx.lineTo(512, r * rh);
            ctx.stroke();
        }
        for (let r = 0; r < rows; r++) {
            const ox = (r % 2 === 0) ? 0 : cw * 0.5;
            for (let col = 0; col <= cols; col++) {
                ctx.beginPath();
                ctx.moveTo(col * cw + ox, r * rh);
                ctx.lineTo(col * cw + ox, (r + 1) * rh);
                ctx.stroke();
            }
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2.2, 1.6);
        return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 });
    }

    // 溫潤古早味米白色牆面
    return new THREE.MeshStandardMaterial({ color: 0xfeece1, roughness: 0.84, metalness: 0.02 });
}

const matBrickWall = createWallMaterial('brick');
const matCreamWall = createWallMaterial('cream');
const brickWallIds = new Set(['A5', 'A6', 'A7', 'AB1']);
const paint = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.9 });
const accentWalls = {
    A1: paint(0xfbc8ab), A2: paint(0xfbc8ab), A3: paint(0xfbc8ab),
    B1: paint(0x02aabb), B2: paint(0x3f4648), B3: paint(0x02aabb), B4: paint(0x02aabb), B5: paint(0x02aabb), B6: paint(0x02aabb),
    C1: paint(0xd27430), C2: paint(0x3f4648), C3: paint(0xd27430), 'C3-L': paint(0xd27430), 'C3-R': paint(0xd27430), C4: paint(0xd27430), C5: paint(0xd27430), C6: paint(0x6f797b),
    D1: paint(0x6f797b), D2: paint(0xfbc8ab), D3: paint(0x6f797b), D4: paint(0x6f797b)
};

// B5、B6 為雙面牆：朝 B 區那面維持藍綠，朝 C 區那面（B5-1、B6-1）用 C 區橙色
['B5', 'B6'].forEach(id => {
    const b = accentWalls[id], c = accentWalls.C5;
    accentWalls[id] = [b, b, b, b, c, b];   // +x, -x, +y, -y, +z（C 區側）, -z（B 區側）
});

// 精靈標籤產生器
function createTagSprite(text, isWallId) {
    const c = document.createElement('canvas');
    c.width = isWallId ? 192 : 256;
    c.height = 64;
    const ctx = c.getContext('2d');
    if (isWallId) {
        ctx.fillStyle = 'rgba(251, 200, 171, 0.94)';
        ctx.beginPath();
        ctx.roundRect(16, 8, 160, 48, 14);
        ctx.fill();
        ctx.strokeStyle = '#a6573b';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#252828';
        ctx.font = '800 25px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 96, 33);
    } else {
        ctx.fillStyle = 'rgba(27, 29, 30, 0.84)';
        ctx.beginPath();
        ctx.roundRect(16, 10, 224, 44, 12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(2, 170, 187, 0.7)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#f7fcfd';
        ctx.font = 'bold 21px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 128, 33);
    }
    const tex = new THREE.CanvasTexture(c);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthTest: !isWallId,
        depthWrite: false
    }));
    sprite.renderOrder = isWallId ? 999 : 500;
    sprite.scale.set(isWallId ? 2.1 : 3.2, isWallId ? 0.68 : 0.75, 1);
    return sprite;
}

const wallsGroup = new THREE.Group();
const dimsGroup = new THREE.Group();
const wallIdsGroup = new THREE.Group();
dimsGroup.visible = false;
scene.add(wallsGroup);
scene.add(dimsGroup);
scene.add(wallIdsGroup);

// 儲存每面牆的正視角觀展站位 (人眼高度 1.72m)
const wallCameraPresets = {};

function registerWallViewPreset(viewKey, p1, p2, sideSign, wallLength) {
    const [x1, z1] = toWorld(p1);
    const [x2, z2] = toWorld(p2);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const nx = (-dz / len) * sideSign;
    const nz = (dx / len) * sideSign;

    // 依據牆面寬度自動計算最佳觀展距離，確保站在牆正前方能完整看見整面牆
    const standDist = Math.max(3.4, Math.min(7.8, wallLength * 0.68 + 1.4));
    wallCameraPresets[viewKey] = {
        camPos: new THREE.Vector3(cx + nx * standDist, 1.72, cz + nz * standDist),
        targetPos: new THREE.Vector3(cx, 1.72, cz)
    };
}

// 建置所有實體牆段與牆號標籤
wallSegments.forEach(([p1, p2, dimLabel, wallId, innerSign, isDoubleSided]) => {
    const [x1, z1] = toWorld(p1);
    const [x2, z2] = toWorld(p2);
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return;

    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(len + WALL_THICKNESS * 0.4, WALL_HEIGHT, WALL_THICKNESS),
        accentWalls[wallId] || (brickWallIds.has(wallId) ? matBrickWall : matCreamWall)
    );
    mesh.position.set((x1 + x2) / 2, WALL_HEIGHT / 2, (z1 + z2) / 2);
    mesh.rotation.y = -Math.atan2(dz, dx);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    wallsGroup.add(mesh);

    // 美術館頂部黑色軌道燈槽示意
    const trackBar = new THREE.Mesh(
        new THREE.BoxGeometry(len, 0.07, 0.09),
        new THREE.MeshStandardMaterial({ color: 0x2a2e2f, roughness: 0.5 })
    );
    trackBar.position.set((x1 + x2) / 2, WALL_HEIGHT + 0.035, (z1 + z2) / 2);
    trackBar.rotation.y = -Math.atan2(dz, dx);
    wallsGroup.add(trackBar);

    if (dimLabel) {
        const dimSprite = createTagSprite(dimLabel, false);
        dimSprite.position.set((x1 + x2) / 2, WALL_HEIGHT + 0.48, (z1 + z2) / 2);
        dimsGroup.add(dimSprite);
    }

    const nx = -dz / len;
    const nz = dx / len;

    if (isDoubleSided) {
        // -1 側為法線 +1 方向 (入口/南/東側)，-2 側為法線 -1 方向 (內側/北/西側)
        const id1 = createTagSprite(`${wallId}-1`, true);
        id1.position.set((x1 + x2) / 2 + nx * 0.95, WALL_HEIGHT + 0.95, (z1 + z2) / 2 + nz * 0.95);
        wallIdsGroup.add(id1);

        const id2 = createTagSprite(`${wallId}-2`, true);
        id2.position.set((x1 + x2) / 2 - nx * 0.95, WALL_HEIGHT + 0.95, (z1 + z2) / 2 - nz * 0.95);
        wallIdsGroup.add(id2);

        registerWallViewPreset(`${wallId}-1`, p1, p2, 1, len);
        registerWallViewPreset(`${wallId}-2`, p1, p2, -1, len);
    } else {
        const idSingle = createTagSprite(wallId, true);
        idSingle.position.set((x1 + x2) / 2 + nx * innerSign * 0.45, WALL_HEIGHT + 0.95, (z1 + z2) / 2 + nz * innerSign * 0.45);
        wallIdsGroup.add(idSingle);

        registerWallViewPreset(wallId, p1, p2, innerSign, len);
    }
});

// 入口 3,680 門檻標示與 D 區 12,480 無牆開放邊界線
const [ed1x, ed1z] = toWorld(rawNodes.A_BOT_DOOR_L);
const [ed2x, ed2z] = toWorld(rawNodes.A_BOT_DOOR_R);
const entryThreshold = new THREE.Mesh(
    new THREE.PlaneGeometry(Math.abs(ed2x - ed1x), 0.36),
    new THREE.MeshBasicMaterial({ color: 0xd27430, transparent: true, opacity: 0.45 })
);
entryThreshold.rotation.x = -Math.PI / 2;
entryThreshold.position.set((ed1x + ed2x) / 2, 0.015, (ed1z + ed2z) / 2);
scene.add(entryThreshold);

const [do1x, do1z] = toWorld(rawNodes.D_BL_OPEN);
const [do2x, do2z] = toWorld(rawNodes.D_BR);
const openThreshold = new THREE.Mesh(
    new THREE.PlaneGeometry(Math.abs(do2x - do1x), 0.28),
    new THREE.MeshBasicMaterial({ color: 0x02aabb, transparent: true, opacity: 0.4 })
);
openThreshold.rotation.x = -Math.PI / 2;
openThreshold.position.set((do1x + do2x) / 2, 0.015, (do1z + do2z) / 2);
scene.add(openThreshold);
