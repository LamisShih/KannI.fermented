"use strict";
// 參觀者視角：↑↓ 前後走、←→ 轉向、Shift＋←→ 側移、滑鼠拖曳環顧

const EYE_HEIGHT = 1.62;
const visitor = { on: false, x: 0, z: 0, yaw: 0, pitch: 0, keys: new Set() };

// 以平面圖座標判斷是否在展場範圍內
function isInsideGallery(px, py) {
    let inside = false;
    const P = floorPolygonPoints;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
        if ((P[i][1] > py) !== (P[j][1] > py) && px < (P[j][0] - P[i][0]) * (py - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) inside = !inside;
    }
    return inside;
}

function canStand(x, z) {
    const px = x + CENTER_X, py = z + CENTER_Z;
    if (!isInsideGallery(px, py)) return false;
    if (obstacles.some(([ox, oz, w, d]) => Math.abs(x - ox) < w / 2 + 0.2 && Math.abs(z - oz) < d / 2 + 0.2)) return false;
    return wallSegments.every(([a, b]) => {
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy)));
        return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t) > 0.45;
    });
}

const savedView = { pos: new THREE.Vector3(), target: new THREE.Vector3() };

function setVisitorMode(on) {
    if (on === visitor.on) return;
    visitor.on = on;
    visitor.keys.clear();
    controls.enabled = !on;
    ceilingGroup.visible = fixtureGroup.visible = on;
    document.body.classList.toggle('visiting', on);
    camera.fov = on ? 68 : 46;
    camera.near = 0.08;
    camera.updateProjectionMatrix();
    dirLight.intensity = on ? 0 : 0.38;
    hemiLight.intensity = on ? 0.62 : 0.66;
    spotPool.forEach(s => { if (!on) s.intensity = 0; });
    if (on) {
        savedView.pos.copy(camera.position);
        savedView.target.copy(controls.target);
        [visitor.x, visitor.z] = toWorld([10.6, 33.3]);
        visitor.yaw = 0.25;
        visitor.pitch = 0;
        wallIdsGroup.visible = dimsGroup.visible = false;
    } else {
        camera.rotation.set(0, 0, 0);
        camera.position.copy(savedView.pos);
        controls.target.copy(savedView.target);
        const ids = document.getElementById('toggle-wall-ids');
        wallIdsGroup.visible = ids ? ids.checked : true;
        const dims = document.getElementById('toggle-dims');
        dimsGroup.visible = !!(dims && dims.checked);
    }
}

// 遊戲進行中，方向鍵交給遊戲使用
function keysBusy() {
    if (typeof a2GameState !== 'undefined' && a2GameState.active) return true;
    if (typeof b2BarrageState !== 'undefined' && b2BarrageState.active) {
        const [x, z] = toWorld([19.3, 16.5]);
        return Math.hypot(visitor.x - x, visitor.z - z) < 5;
    }
    return false;
}

window.addEventListener('keydown', e => {
    if (!visitor.on) return;
    if (e.key === 'Escape') { setVisitorMode(false); return; }
    if (e.key.startsWith('Arrow') || e.key === 'Shift') { visitor.keys.add(e.key); e.preventDefault(); }
});
window.addEventListener('keyup', e => visitor.keys.delete(e.key));
window.addEventListener('blur', () => visitor.keys.clear());

let dragFrom = null;
renderer.domElement.addEventListener('pointerdown', e => { dragFrom = [e.clientX, e.clientY]; });
window.addEventListener('pointerup', () => { dragFrom = null; });
window.addEventListener('pointermove', e => {
    if (!visitor.on || !dragFrom) return;
    visitor.yaw += (e.clientX - dragFrom[0]) * 0.004;
    visitor.pitch = Math.max(-0.7, Math.min(0.7, visitor.pitch + (e.clientY - dragFrom[1]) * 0.003));
    dragFrom = [e.clientX, e.clientY];
});

// 螢幕上的方向鈕（觸控裝置用）
document.querySelectorAll('[data-walk]').forEach(btn => {
    const key = btn.dataset.walk;
    btn.addEventListener('pointerdown', () => visitor.keys.add(key));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => btn.addEventListener(t, () => visitor.keys.delete(key)));
});

function updateVisitor(dt) {
    const k = visitor.keys;
    const fx = -Math.sin(visitor.yaw), fz = -Math.cos(visitor.yaw);
    if (!keysBusy()) {
        let move = (k.has('ArrowUp') ? 1 : 0) - (k.has('ArrowDown') ? 1 : 0);
        let turn = (k.has('ArrowLeft') ? 1 : 0) - (k.has('ArrowRight') ? 1 : 0);
        let side = 0;
        if (k.has('Shift')) { side = -turn; turn = 0; }
        visitor.yaw += turn * dt * 1.9;
        const step = dt * 3.2;
        const nx = visitor.x + (fx * move - fz * side) * step;
        const nz = visitor.z + (fz * move + fx * side) * step;
        // 分軸判斷，撞牆時沿著牆滑行
        if (canStand(nx, visitor.z)) visitor.x = nx;
        if (canStand(visitor.x, nz)) visitor.z = nz;
    }
    camera.position.set(visitor.x, EYE_HEIGHT, visitor.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(visitor.pitch, visitor.yaw, 0);
    updateSpotPool(camera.position, { x: fx, z: fz });
}

window.toggleVisitorMode = function () { setVisitorMode(!visitor.on); };
onFrame(dt => { if (visitor.on) updateVisitor(dt); });
