"use strict";
// B5-1、B6-1、C5：台灣發酵食圖片看板（同一底色），下方搭配黃銅聞香瓶
const SMELL_BOTTLES_DATA = [];
const smellBottles = [];

const TW_FERMENTS = {
    'B5-1': [
        ['kaoliang', '金門高粱酒', '金門', '高粱蒸熟後拌酒麴固態發酵，再蒸餾、陳放。', 0xf1ead8, '穀香清冽，尾韻回甘'],
        ['millet', '原住民小米酒', '部落', '小米蒸熟拌入酒麴，幾天便生出甜香微氣泡。', 0xe9d28a, '米甜微酸，帶花果香']
    ],
    'B6-1': [
        ['tofu', '臭豆腐', '全台夜市', '豆腐浸入發酵菜滷，蛋白質分解出濃香。', 0x8a9a4a, '聞著濃烈，入口回香'],
        ['cordia', '樹子（破布子）', '中南部', '夏季採收煮軟加鹽凝塊，蒸魚最對味。', 0xb99a55, '鹹甘帶果膠香'],
        ['redrice', '紅麴', '客家庄', '米飯接種紅麴菌，做成紅糟醃肉與酒。', 0x9d2f2a, '溫潤酒香帶米甜']
    ],
    C5: [
        ['melon', '澎湖醬瓜', '澎湖', '海島瓜果以鹽與豆麴醃漬，耐放下飯。', 0x9a8c3c, '豆麴鹹香，瓜肉清脆'],
        ['radish', '老菜脯', '美濃・竹北', '蘿蔔反覆日曬鹽漬，陳放多年轉為黑金色。', 0x3a2616, '陳香濃郁似蔘'],
        ['soy', '黑豆蔭油', '西螺', '黑豆製麴後入缸日曬，慢慢熬出甘醇。', 0x2b140a, '焦香豆麥與醬醪甘醇'],
        ['furu', '豆腐乳', '各地家常', '豆腐坯養菌後裹麴入甕，綿密化口。', 0xd9a84a, '麻油香與米麴甜潤'],
        ['citrus', '酸柑茶', '客家庄', '虎頭柑挖空填茶，反覆蒸壓曬製而成。', 0x7a5226, '柑皮辛香帶蜜韻']
    ]
};

(function buildTaiwanFermentBoards() {
    const walls = [['B5-1', 'B_INNER_STEP', 'WALL_5470_BOT', 1, 2.05], ['B6-1', 'WALL_5470_BOT', 'WALL_5470_TOP', 1, 5.1], ['C5', 'C_BOT_L', 'C_RIGHT_BOT', -1, 9.8]];
    const brass = mat(0xc9a24e, 0.28, { metalness: 0.85, side: THREE.DoubleSide });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.03, side: THREE.DoubleSide, depthWrite: false });
    const rubber = mat(0x151515, 0.45);
    const profile = pts => pts.map(([r, y]) => new THREE.Vector2(r, y));

    walls.forEach(([code, p1, p2, side, width]) => {
        const g = new THREE.Group();
        const list = TW_FERMENTS[code];
        const step = width / list.length;
        const bw = Math.min(1.15, step - 0.12);

        list.forEach(([kind, name, place, text, liquid, aroma], i) => {
            const x = (i + 0.5) * step - width / 2;
            const board = flatPanel(bw, 1.45, 500, Math.round(500 * 1.45 / bw), (ctx, w, h) => {
                ctx.fillStyle = THEME.peach; ctx.fillRect(0, 0, w, h);
                pic(ctx, kind, w / 2, h * 0.27, Math.min(w * 0.33, h * 0.21));
                ctx.fillStyle = THEME.ink; ctx.textAlign = 'center';
                ctx.font = `700 52px ${FONT_SERIF}`; ctx.fillText(name, w / 2, h * 0.58, w - 30);
                ctx.fillStyle = THEME.brick; ctx.font = `600 30px ${FONT_SANS}`; ctx.fillText(place, w / 2, h * 0.65);
                ctx.fillStyle = THEME.ink; ctx.textAlign = 'left'; ctx.font = `400 30px ${FONT_SANS}`;
                wrapText(ctx, text, 36, h * 0.74, w - 72, 46);
            });
            board.position.set(x, 2.55, 0.02);
            board.userData.exhibitInfo = { title: name, zone: '台灣發酵食', desc: `${place}。${text}` };
            interactiveMeshes.push(board);
            g.add(board);

            // 對應氣味的聞香瓶
            const unit = new THREE.Group();
            unit.position.set(x, 0.98, 0);
            part(unit, new THREE.BoxGeometry(0.07, 0.15, 0.012), brass, 0, 0.55, 0.008);
            part(unit, new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0.55, 0.01), new THREE.Vector3(0, 0.2, 0.3)), 1, 0.007, 8, false), brass);
            const flask = new THREE.Group();
            flask.position.set(0, 0.2, 0.3);
            flask.rotation.x = 0.7;
            part(flask, new THREE.LatheGeometry(profile([[0.001, -0.3], [0.13, -0.3], [0.165, -0.27], [0.035, -0.05], [0.035, 0]]), 32), glass);
            part(flask, new THREE.LatheGeometry(profile([[0.001, -0.292], [0.128, -0.292], [0.156, -0.268], [0.108, -0.19], [0.001, -0.19]]), 32), mat(liquid, 0.12, { transparent: true, opacity: 0.92 }));
            part(flask, cyl(0.046, 0.046, 0.045, 20), brass, 0, 0.012, 0);
            part(flask, cyl(0.009, 0.009, 0.16, 10), brass, 0, 0.11, 0);
            part(flask, new THREE.CylinderGeometry(0.075, 0.009, 0.12, 24, 1, true), brass, 0, 0.245, 0);
            unit.add(flask);
            const hose = new THREE.CatmullRomCurve3([[0, 0.3, 0.4], [0.06, 0.24, 0.46], [0.07, 0.05, 0.48], [0.07, -0.14, 0.48]].map(v => new THREE.Vector3(...v)));
            part(unit, new THREE.TubeGeometry(hose, 20, 0.008, 8, false), rubber);
            const bulb = part(unit, new THREE.SphereGeometry(0.05, 18, 14), rubber, 0.07, -0.21, 0.48);
            bulb.scale.set(1, 1.4, 1);
            const puff = part(unit, ball(0.06), new THREE.MeshBasicMaterial({ color: 0xfbe7c6, transparent: true, opacity: 0 }), 0, 0.56, 0.55);
            puff.visible = false;

            const item = { name, note: aroma };
            const record = { bulb, puff, anim: 0, item, wallLabel: code };
            SMELL_BOTTLES_DATA.push(item);
            smellBottles.push(record);
            unit.traverse(ch => {
                if (ch.isMesh) {
                    ch.userData.exhibitInfo = { title: `${name}的氣味`, zone: '聞香', desc: aroma, onClickCallback: () => { record.anim = 1.0; } };
                    interactiveMeshes.push(ch);
                }
            });
            g.add(unit);
        });
        mountGroupOnWall(g, rawNodes[p1], rawNodes[p2], side, 0, 0.02);
        scene.add(g);
    });
})();

window.testB4B5Smell = function () {
    const sb = smellBottles[Math.floor(Math.random() * smellBottles.length)];
    if (!sb) return;
    sb.anim = 1.0;
    focusWallView(sb.wallLabel);
    showExhibitInfo(`${sb.item.name}的氣味`, '聞香', sb.item.note);
};

onFrame((dt) => {
    smellBottles.forEach(sb => {
        if (sb.anim > 0.01) {
            sb.anim = Math.max(0, sb.anim - dt * 1.4);
            const squeeze = Math.sin(sb.anim * Math.PI);
            sb.bulb.scale.set(1 - squeeze * 0.3, 1.4 + squeeze * 0.14, 1 - squeeze * 0.3);
            sb.puff.visible = true;
            sb.puff.position.y = 0.56 + (1 - sb.anim) * 0.35;
            sb.puff.scale.setScalar(0.8 + (1 - sb.anim) * 1.5);
            sb.puff.material.opacity = sb.anim * 0.7;
        } else {
            sb.bulb.scale.set(1, 1.4, 1);
            sb.puff.visible = false;
        }
    });
});
