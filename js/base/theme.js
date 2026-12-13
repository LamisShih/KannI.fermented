"use strict";
// 展覽主題色與共用的版面工具
const THEME = { teal: '#02aabb', grey: '#6f797b', brick: '#a6573b', orange: '#d27430', peach: '#fbc8ab', paper: '#f7f1ec', ink: '#33393a' };
const FONT_SERIF = '"Noto Serif TC", "Source Han Serif TC", "PMingLiU", serif';
const FONT_SANS = '"Noto Sans TC", "Microsoft JhengHei", sans-serif';

function canvasTexture(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    return t;
}
function flatPanel(w, h, pw, ph, draw, opts = {}) {
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h),
        new THREE.MeshStandardMaterial(Object.assign({ map: canvasTexture(pw, ph, draw), roughness: 0.85 }, opts)));
}
// 依寬度自動換行，回傳下一行的 y
function wrapText(ctx, text, x, y, maxW, lh) {
    let line = '';
    for (const ch of text) {
        if (ctx.measureText(line + ch).width > maxW && line) { ctx.fillText(line, x, y); line = ''; y += lh; }
        line += ch;
    }
    ctx.fillText(line, x, y);
    return y + lh;
}
function verticalText(ctx, text, x, y, step) { for (const ch of text) { ctx.fillText(ch, x, y); y += step; } }
