"use strict";

// =========================================================================
// 介面控制與 3D 點擊互動事件綁定
// =========================================================================
let isLeftDrawerCollapsed = false;

window.toggleLeftDrawer = function () {
    isLeftDrawerCollapsed = !isLeftDrawerCollapsed;
    const wrapper = document.getElementById('left-drawer-wrapper');
    const triangle = document.getElementById('drawer-triangle');
    if (wrapper) {
        wrapper.classList.toggle('collapsed', isLeftDrawerCollapsed);
    }
    if (triangle) {
        triangle.textContent = isLeftDrawerCollapsed ? '▶' : '◀';
    }
};

window.toggleCatalogModal = function (show) {
    const modal = document.getElementById('catalog-modal');
    if (!modal) return;
    if (show) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};

window.setGlobalView = function (mode) {
    setVisitorMode(false);
    if (mode === 'iso') {
        camera.position.set(-4, 38, 36);
        controls.target.set(0, 1.2, 0);
    } else if (mode === 'top') {
        camera.position.set(0, 56, 0.01);
        controls.target.set(0, 0, 0);
    } else if (mode === 'entrance') {
        const [ex, ez] = toWorld([10.58, 36.8]);
        const [tx, tz] = toWorld([8.5, 28.5]);
        camera.position.set(ex, 1.72, ez);
        controls.target.set(tx, 1.72, tz);
    }
    controls.update();
};

window.focusWallView = function (wallCode) {
    const preset = wallCameraPresets[wallCode];
    if (!preset) return;
    if (visitor.on) {
        // 參觀模式下：走到該牆面前
        const d = preset.targetPos.clone().sub(preset.camPos);
        const len = Math.hypot(d.x, d.z);
        const dist = Math.min(len, 3);
        visitor.x = preset.targetPos.x - d.x / len * dist;
        visitor.z = preset.targetPos.z - d.z / len * dist;
        visitor.yaw = Math.atan2(-d.x, -d.z);
        visitor.pitch = 0;
        return;
    }
    camera.position.copy(preset.camPos);
    controls.target.copy(preset.targetPos);
    controls.update();
    showExhibitInfo(
        `正視角檢視：【${wallCode}】牆面`,
        "人眼高度 1.72m 觀展站位",
        `您目前正站立於 ${wallCode} 牆面正前方。可直接點擊牆面上的展板、開門機關或數位互動裝置進行體驗。`
    );
};

const toggleWallIdsEl = document.getElementById('toggle-wall-ids');
if (toggleWallIdsEl) {
    toggleWallIdsEl.addEventListener('change', (e) => {
        wallIdsGroup.visible = e.target.checked;
    });
}
const toggleDimsEl = document.getElementById('toggle-dims');
if (toggleDimsEl) {
    toggleDimsEl.addEventListener('change', (e) => {
        dimsGroup.visible = e.target.checked;
        gridHelper.visible = e.target.checked;
    });
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
    const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moveDist > 6) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    // 參觀模式下不能隔牆點擊
    const wall = visitor.on ? raycaster.intersectObjects(wallsGroup.children, false)[0] : null;
    if (hits.length > 0 && !(wall && wall.distance < hits[0].distance - 0.3)) {
        const hit = hits[0];
        const info = hit.object.userData.exhibitInfo;
        if (info) {
            showExhibitInfo(info.title, info.zone, info.desc);
            if (typeof info.onClickCallback === 'function') {
                info.onClickCallback(hit.uv);
            }
        }
    }
});
