"use strict";

let lastTime = performance.now();
function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, ((now || performance.now()) - lastTime) / 1000);
    lastTime = now || performance.now();
    const timeSec = lastTime / 1000;

    for (let i = frameTasks.length - 1; i >= 0; i--) {
        try {
            frameTasks[i](dt, timeSec);
        } catch (e) {
            console.error('某個展品的動畫出錯，已停用', e);
            frameTasks.splice(i, 1);
        }
    }

    if (!visitor.on) controls.update();
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

window.onload = function () {
    animate();
};
