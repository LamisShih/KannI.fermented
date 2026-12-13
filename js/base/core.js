"use strict";

// =========================================================================
// 三、 互動展件註冊與滑鼠點擊檢測系統 (固定鎖定不可拖曳)
// =========================================================================
const interactiveMeshes = [];

function registerInteractive(object3D, title, zone, desc, onClickCallback = null) {
    object3D.traverse(child => {
        if (child.isMesh) {
            child.userData.exhibitInfo = { title, zone, desc, onClickCallback };
            interactiveMeshes.push(child);
        }
    });
    scene.add(object3D);
    return object3D;
}

function showExhibitInfo(title, zone, desc) {
    document.getElementById('info-zone').textContent = zone;
    document.getElementById('info-title').textContent = title;
    document.getElementById('info-desc').textContent = desc;
    const caption = document.getElementById('visit-caption');
    if (caption) {
        caption.querySelector('b').textContent = title;
        caption.querySelector('p').textContent = desc;
        caption.hidden = false;
    }
}

window.resetExhibitInfo = function () {
    showExhibitInfo(
        "歡迎來到《時光發酵所》",
        "導覽提示",
        "所有展牆與中島位置皆已 1:1 固定鎖定。點擊場內任意展品、節氣小門、菌種培養皿、聞味瓶或選物櫃，即可查看導覽故事並觸發互動效果。"
    );
};

// 輔助函式：將一個 Group 精準貼齊某面牆的指定側表面
function mountGroupOnWall(group, p1, p2, sideSign, offsetAlong = 0, offsetOut = 0.03) {
    const [x1, z1] = toWorld(p1);
    const [x2, z2] = toWorld(p2);
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const nx = (-dz / len) * sideSign;
    const nz = (dx / len) * sideSign;

    const cx = (x1 + x2) / 2 + ux * offsetAlong;
    const cz = (z1 + z2) / 2 + uz * offsetAlong;

    group.position.set(
        cx + nx * (WALL_THICKNESS * 0.5 + offsetOut),
        0,
        cz + nz * (WALL_THICKNESS * 0.5 + offsetOut)
    );
    group.rotation.y = Math.atan2(nx, nz);
    return group;
}


// 跨展品共用的玩家狀態
let playerFermentHP = 100;
let playerFermentRank = "初階芽菌";

function updateHeaderHPDisplay() {
    const valEl = document.getElementById('header-hp-val');
    const titleEl = document.getElementById('header-hp-title');
    if (valEl) valEl.textContent = `${playerFermentHP} HP`;
    if (titleEl) titleEl.textContent = playerFermentRank;
}

function computeFermentRank(hp) {
    if (hp >= 350) return "宗師級活菌守護神";
    if (hp >= 240) return "黃金乳酸菌大師";
    if (hp >= 160) return "活力雙歧桿菌";
    return "初階芽菌";
}
let hasVisitorPostcard = false;
let ab11StampCount = 0;

// 各展品用 onFrame 登記動畫；某一個出錯只會停掉它自己
const obstacles = [];   // 參觀者不能穿過的家具 [x, z, 寬, 深]
function addObstacle(x, z, w, d) { obstacles.push([x, z, w, d]); }
const frameTasks = [];
function onFrame(fn) { frameTasks.push(fn); }
let playerAwakenedSkills = [];
