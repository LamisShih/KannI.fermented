"use strict";
// 展板插圖：發酵食圖片與早期製作情境（以程式繪製的示意圖，可日後換成實拍照片）

function pic(ctx, kind, x, y, s) {
    const oval = (dx, dy, rx, ry, c, rot = 0) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, rx * s, ry * s, rot, 0, Math.PI * 2); ctx.fill(); };
    const rect = (dx, dy, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x + dx * s, y + dy * s, w * s, h * s); };
    const scatter = (n, rx, ry, w, h, colors, dy = 0) => { for (let i = 0; i < n; i++) { const a = i * 2.4, d = Math.sqrt(i / n); oval(Math.cos(a) * d * rx, dy + Math.sin(a) * d * ry, w, h, colors[i % colors.length], a); } };
    const plate = () => { oval(0, 0.15, 1, 0.62, '#ffffff'); oval(0, 0.12, 0.82, 0.48, '#e9ecec'); };
    const bowl = (soup) => { oval(0, 0.25, 0.9, 0.55, THEME.teal); oval(0, 0, 0.9, 0.3, '#ffffff'); oval(0, 0.02, 0.78, 0.23, soup); };
    const jar = (fill, lid) => { rect(-0.55, -0.55, 1.1, 1.35, 'rgba(255,255,255,0.75)'); rect(-0.48, -0.3, 0.96, 1.02, fill); rect(-0.45, -0.75, 0.9, 0.22, lid); };
    const bottle = (body, label) => { rect(-0.16, -0.95, 0.32, 0.45, body); rect(-0.45, -0.55, 0.9, 1.45, body); rect(-0.45, -0.1, 0.9, 0.6, label); rect(-0.18, -1.05, 0.36, 0.14, THEME.brick); };
    switch (kind) {
        case 'melon': jar('#a9a04c', THEME.brick); scatter(14, 0.36, 0.38, 0.17, 0.09, ['#6f7d35', '#c7c06a'], 0.2); break;
        case 'tofu': plate(); [[-0.35, -0.05], [0.25, -0.12], [0, 0.28], [0.45, 0.22]].forEach(([a, b]) => { rect(a - 0.22, b - 0.17, 0.42, 0.34, '#c99a45'); rect(a - 0.18, b - 0.13, 0.34, 0.1, '#e8c677'); }); scatter(9, 0.6, 0.3, 0.07, 0.04, ['#5c8a3a', '#c0282a'], 0.15); break;
        case 'kaoliang': bottle('#e8eef0', THEME.brick); rect(-0.28, 0.02, 0.56, 0.36, '#fbf6ef'); break;
        case 'millet': jar('#f1e3b0', '#8a6a48'); scatter(40, 0.38, 0.4, 0.04, 0.04, ['#d9a426'], 0.25); break;
        case 'cordia': plate(); scatter(46, 0.55, 0.28, 0.09, 0.09, ['#c9b27a', '#b09357'], 0.08); break;
        case 'redrice': bowl('#8e2a26'); scatter(70, 0.66, 0.18, 0.045, 0.025, ['#c0393a', '#6d1c1a']); break;
        case 'radish': plate(); scatter(20, 0.6, 0.28, 0.24, 0.07, ['#4a3420', '#6b4a2a', '#8a6236'], 0.08); break;
        case 'soy': bottle('#2b140a', '#fbc8ab'); oval(0.75, 0.75, 0.3, 0.14, '#ffffff'); oval(0.75, 0.73, 0.22, 0.09, '#3b1d10'); break;
        case 'furu': jar('#e7cf8d', THEME.orange); [[-0.22, -0.08], [0.2, 0.02], [-0.1, 0.35], [0.24, 0.42]].forEach(([a, b]) => rect(a - 0.16, b - 0.13, 0.32, 0.26, '#f4e2a6')); break;
        case 'citrus': oval(0, 0.1, 0.8, 0.72, '#6b4a2a'); [-0.45, 0, 0.45].forEach(d => rect(d - 0.04, -0.62, 0.07, 1.44, '#e2c27a')); rect(-0.8, 0.06, 1.6, 0.08, '#e2c27a'); oval(0.18, -0.65, 0.3, 0.14, '#5c8a3a', -0.5); break;
        case 'kimchi': plate(); scatter(30, 0.58, 0.3, 0.24, 0.12, ['#c0392b', '#d9632a', '#e8c25a'], 0.05); break;
        case 'miso': bowl('#c98f46'); scatter(6, 0.5, 0.12, 0.13, 0.08, ['#f4efe0', '#2f6b45']); break;
        case 'cheese': plate(); oval(0, 0.02, 0.6, 0.34, '#f3e3a0'); scatter(14, 0.45, 0.24, 0.06, 0.04, ['#5f7f86']); break;
        case 'cacao': oval(0, 0.08, 0.85, 0.48, '#a6573b', -0.3); [-0.22, 0, 0.22].forEach(d => oval(d, 0.08 - d * 0.3, 0.035, 0.42, '#d27430', -0.3)); scatter(5, 0.3, 0.12, 0.13, 0.09, ['#4a2414'], 0.65); break;
        case 'injera': plate(); oval(0, 0.05, 0.68, 0.38, '#c9a06a'); scatter(40, 0.55, 0.28, 0.03, 0.025, ['#8a6236'], 0.05); break;
        case 'sauerkraut': plate(); scatter(80, 0.6, 0.3, 0.2, 0.025, ['#e6e2a8', '#cfd08c', '#f4f0c8'], 0.05); break;
        case 'bread': oval(0, 0.1, 0.85, 0.55, '#b9772f'); [-0.35, 0, 0.35].forEach(d => oval(d, 0, 0.07, 0.3, '#e8c48a', 0.5)); break;
        case 'yogurt': bowl('#fbfaf5'); scatter(7, 0.4, 0.1, 0.09, 0.07, ['#a02c4a']); break;
        case 'tempeh': plate(); [-0.42, 0, 0.42].forEach(d => { rect(d - 0.18, -0.2, 0.36, 0.56, '#d9b978'); for (let i = 0; i < 6; i++) oval(d + Math.cos(i * 2) * 0.1, 0.08 + Math.sin(i * 3) * 0.2, 0.06, 0.05, '#f4ead0'); }); break;
        case 'fishsauce': bottle('#9a5a18', '#fbf6ef'); break;
        case 'natto': bowl('#8a5a22'); scatter(34, 0.6, 0.16, 0.09, 0.07, ['#b07a35', '#d29c52']); break;
        default: plate(); scatter(20, 0.55, 0.28, 0.15, 0.1, [THEME.orange, '#8fae4e'], 0.05);
    }
}

// 早期製作情境：0 清洗日曬、1 蒸煮揉鹽、2 拌麴、3 入甕
function drawMakingScene(ctx, w, h, step, sway = 0) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#e2d2b4'); g.addColorStop(1, '#8f7050');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.scale(w / 480, h / 360);
    const dark = '#3f2a17', mid = '#7a5a38', light = '#d9c092';
    const oval = (x, y, rx, ry, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); };
    const rect = (x, y, a, b, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, a, b); };
    const line = (a, b, c, d, color, lw) => { ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); };
    rect(0, 250, 480, 110, mid);
    rect(20, 60, 110, 90, mid); rect(46, 82, 58, 68, dark);
    const px = 160 + sway * 6;
    line(px - 6, 205, px - 20, 290, dark, 18); line(px + 8, 205, px + 26, 290, dark, 18);
    ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(px - 30, 125); ctx.lineTo(px + 28, 130); ctx.lineTo(px + 20, 215); ctx.lineTo(px - 20, 215); ctx.fill();
    oval(px + 8, 100, 20, 23, dark);
    ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(px - 45, 92); ctx.lineTo(px + 8, 52); ctx.lineTo(px + 62, 94); ctx.fill();
    line(px + 10, 145, px + 100 + sway * 18, 195 + sway * 6, dark, 14);
    if (step === 0) {
        oval(330, 265, 110, 34, dark); oval(330, 258, 100, 27, light);
        for (let i = 0; i < 34; i++) oval(330 + Math.cos(i * 2.4) * i * 2.6, 256 + Math.sin(i * 2.4) * i * 0.65, 13, 8, i % 2 ? mid : '#a98a5e');
        oval(420, 60, 30, 30, '#f3e6c4');
    } else if (step === 1) {
        rect(255, 235, 150, 80, '#5c3d1e'); oval(330, 235, 75, 20, dark); rect(285, 175, 90, 55, '#a98a5e'); oval(330, 175, 45, 12, light);
        for (let i = 0; i < 5; i++) oval(305 + i * 13, 140 - i * 17 + sway * 8, 16 + i * 3, 11 + i * 2, 'rgba(255,250,240,0.45)');
        oval(330, 290, 22, 16, '#e0a552');
    } else if (step === 2) {
        rect(230, 255, 220, 16, dark); line(245, 270, 245, 320, dark, 10); line(435, 270, 435, 320, dark, 10);
        oval(340, 245, 100, 26, light);
        for (let i = 0; i < 90; i++) oval(340 + Math.cos(i * 2.4) * i, 243 + Math.sin(i * 2.4) * i * 0.22, 4, 3, '#f8f0d8');
    } else {
        [[290, 280, 1], [385, 268, 1.2]].forEach(([x, y, s]) => { oval(x, y, 44 * s, 52 * s, dark); oval(x, y - 46 * s, 30 * s, 10 * s, mid); oval(x, y - 50 * s, 34 * s, 11 * s, light); });
    }
    ctx.restore();
}
