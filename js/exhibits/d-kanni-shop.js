/**
 * D 區：商品販售區（《酵憶 KannI》日系木作職人選物商店）
 * 
 * 空間規格：完整覆蓋 D 區右上主廳（約 12.6m × 13.0m）
 * 設計重點：
 * 1. 移除木棧板與紙箱，改以溫潤原木雙層陳列桌（木托盤分區陳列）、實木格櫃背牆與懸吊和紙提燈打造日系選物店氛圍。
 * 2. 依《酵憶 KannI》商品分類規劃四大區域：
 *    - 【常溫發酵調味區】：雙層原木中島桌（蒜語麴、鳳韻噌、古法黑豆蔭油、純釀糙米醋、酒釀豆腐乳）
 *    - 【節氣器皿與禮盒背牆】：實木格櫃背牆＋「酵憶 KannI 商店」木匾（手工陶甕、發酵禮盒、木匙組）
 *    - 【冷藏生鮮發酵區】：雙門透明玻璃冷藏櫃 4°C（時光活茶・康普茶、手作酸白菜、黃金泡菜、生鹽麴）
 *    - 【冷凍風土保存食區】：臥式玻璃滑門冷凍櫃 -18°C（淬時肉・古法風乾臘肉、節氣酸菜白肉鍋組）
 * 3. 完整收銀結帳與試飲吧台（L 型原木櫃檯、POS 收銀機、購物籃、品牌立牌）與身穿圍裙的 3D 收銀員。
 */

(function () {
    'use strict';

    // 依 KannI 選物商城分類整理之完整商品資料庫
    const KANNI_CATEGORIES = {
        condiments: {
            title: '常溫發酵調味',
            enTitle: 'ARTISANAL CONDIMENTS',
            storage: '常溫保存',
            items: [
                {
                    id: 'garlic-koji',
                    category: '常溫發酵調味',
                    name: '蒜語麴',
                    subtitle: '蒜頭鹽麴',
                    price: 280,
                    weight: '250g / 玻璃瓶裝',
                    storage: '常溫陰涼處（開封後冷藏）',
                    tag: '給家人的安心守護',
                    desc: '嚴選台灣雲林在地蒜頭與花蓮有機米麴，經 14 天低溫熟成。天然酵素能軟化肉質，取代化學味精，讓家常菜自然回甘。',
                    color: '#e6d7bd',
                    capColor: '#4a3b2c',
                    shape: 'jar'
                },
                {
                    id: 'pineapple-miso',
                    category: '常溫發酵調味',
                    name: '鳳韻噌',
                    subtitle: '鳳梨辣味噌',
                    price: 320,
                    weight: '220g / 寬口玻璃瓶',
                    storage: '常溫陰涼處（開封後冷藏）',
                    tag: '10 分鐘料理提案',
                    desc: '結合台南關廟金鑽鳳梨的果香酸甜、朝天椒微辣與非基改黃豆赤味噌。拌麵、沾蔬果或醃漬肉品，十分鐘輕鬆上桌。',
                    color: '#d98a2b',
                    capColor: '#5c4328',
                    shape: 'jar'
                },
                {
                    id: 'black-bean-soy',
                    category: '常溫發酵調味',
                    name: '日曝黑豆蔭油',
                    subtitle: '180天古法甕釀',
                    price: 360,
                    weight: '420ml / 玻璃瓶裝',
                    storage: '常溫保存',
                    tag: '台灣風土經典',
                    desc: '選用台灣本土青仁黑豆，經製麴、洗麴後入陶甕日曝 180 天，滴釀出甘醇厚實的頭抽蔭油，無焦糖色素與防腐劑。',
                    color: '#2b1810',
                    capColor: '#a6573b',
                    shape: 'bottle'
                },
                {
                    id: 'rice-vinegar',
                    category: '常溫發酵調味',
                    name: '醇釀糙米醋',
                    subtitle: '靜置陶缸發酵',
                    price: 290,
                    weight: '500ml / 玻璃瓶裝',
                    storage: '常溫保存',
                    tag: '減脂期的風味推手',
                    desc: '以花東有機糙米為基底，歷經糖化、酒化與醋酸菌自然發酵，酸香溫潤不嗆喉，適合涼拌時蔬或調製氣泡飲。',
                    color: '#c99649',
                    capColor: '#3d352e',
                    shape: 'bottle'
                },
                {
                    id: 'fermented-tofu',
                    category: '常溫發酵調味',
                    name: '甘醇酒釀腐乳',
                    subtitle: '古法米麴熟成',
                    price: 250,
                    weight: '300g / 玻璃罐裝',
                    storage: '常溫保存',
                    tag: '懷舊餐桌記憶',
                    desc: '非基改板豆腐日曬脫水後接入毛黴與米麴發酵，綿密細緻、入口即化，佐粥或炒空心菜皆能提振食慾。',
                    color: '#cfa063',
                    capColor: '#6e472b',
                    shape: 'jar'
                }
            ]
        },
        chilled: {
            title: '冷藏生鮮發酵',
            enTitle: 'CHILLED FERMENTS (4°C)',
            storage: '需冷藏 0~7°C',
            items: [
                {
                    id: 'kombucha',
                    category: '冷藏生鮮發酵',
                    name: '時光活茶',
                    subtitle: '台灣紅玉康普茶',
                    price: 160,
                    weight: '330ml / 琥珀玻璃瓶',
                    storage: '冷藏 4°C 保存（活菌發酵）',
                    tag: '減脂期的風味推手',
                    desc: '以日月潭台茶 18 號紅玉為基底，加入紅茶菌母（SCOBY）自然發酵。微酸氣泡感清爽解膩，富含天然有機酸與益生菌。',
                    color: '#b85d28',
                    capColor: '#242424',
                    shape: 'bottle'
                },
                {
                    id: 'sauerkraut',
                    category: '冷藏生鮮發酵',
                    name: '節氣手作酸白菜',
                    subtitle: '天然乳酸菌發酵',
                    price: 240,
                    weight: '600g / 冷藏立袋',
                    storage: '冷藏 4°C 保存',
                    tag: '10 分鐘料理提案',
                    desc: '嚴選冬季霜降大白菜，僅以海鹽與冷開水自然乳酸發酵 28 天，無添加醋酸，酸爽清脆、湯頭甘甜。',
                    color: '#e5e2b8',
                    capColor: '#6f797b',
                    shape: 'pouch'
                },
                {
                    id: 'golden-kimchi',
                    category: '冷藏生鮮發酵',
                    name: '南瓜黃金泡菜',
                    subtitle: '低溫活菌熟成',
                    price: 260,
                    weight: '450g / 冷藏密封罐',
                    storage: '冷藏 4°C 保存',
                    tag: '開胃爽口首選',
                    desc: '山東白菜搭配台灣栗子南瓜泥、蒜末與蘋果醋低溫發酵，口感脆嫩、金黃濃郁，富含膳食纖維與乳酸菌。',
                    color: '#e3962d',
                    capColor: '#3a3530',
                    shape: 'jar'
                },
                {
                    id: 'raw-shio-koji',
                    category: '冷藏生鮮發酵',
                    name: '鮮活生鹽麴',
                    subtitle: '未經高溫殺菌・保留完整酵素',
                    price: 260,
                    weight: '280g / 冷藏瓶裝',
                    storage: '冷藏 4°C 保存',
                    tag: '給家人的安心守護',
                    desc: '保留米麴菌最活躍的蛋白酶與澱粉酶，醃漬魚肉或雞胸肉 30 分鐘即可鎖住肉汁，讓水煮餐也能鮮嫩多汁。',
                    color: '#f2ece1',
                    capColor: '#8c6d46',
                    shape: 'jar'
                }
            ]
        },
        frozen: {
            title: '冷凍風土保存食',
            enTitle: 'FROZEN HERITAGE (-18°C)',
            storage: '需冷凍 -18°C 以下',
            items: [
                {
                    id: 'cured-meat',
                    category: '冷凍風土保存食',
                    name: '淬時肉',
                    subtitle: '古法風乾煙燻臘肉',
                    price: 450,
                    weight: '300g / 真空保鮮包裝',
                    storage: '冷凍 -18°C 保存',
                    tag: '節氣風土保存食',
                    desc: '遵循冬至前後低溫乾燥氣候，以高粱酒、花椒與海鹽醃漬台灣黑毛豬五花，經自然風乾與稻殼煙燻，脂香醇厚不死鹹。',
                    color: '#8f3d2e',
                    capColor: '#d8c3a5',
                    shape: 'pack'
                },
                {
                    id: 'hotpot-set',
                    category: '冷凍風土保存食',
                    name: '冬至酸菜白肉鍋組',
                    subtitle: '含發酵酸白菜湯底與黑毛豬五花',
                    price: 680,
                    weight: '1200g / 冷凍禮盒裝',
                    storage: '冷凍 -18°C 保存',
                    tag: '團圓圍爐提案',
                    desc: '完整封存古法發酵酸白菜高湯與台灣黑毛豬五花肉片，退冰加熱 10 分鐘即可重現眷村圍爐的酸香暖胃滋味。',
                    color: '#a6573b',
                    capColor: '#f5efe6',
                    shape: 'box'
                }
            ]
        },
        giftsets: {
            title: '職人禮盒與發酵器皿',
            enTitle: 'GIFT SETS & CRAFTS',
            storage: '常溫選物',
            items: [
                {
                    id: 'trio-gift-box',
                    category: '職人禮盒與發酵器皿',
                    name: '四季風土發酵三入禮盒',
                    subtitle: '蒜語麴＋鳳韻噌＋日曝黑豆蔭油',
                    price: 880,
                    weight: '精裝桐木紋禮盒',
                    storage: '常溫禮盒',
                    tag: '年節伴手禮推薦',
                    desc: '集結《酵憶 KannI》三款人氣發酵調味，搭配專屬節氣食譜小卡，將台灣土地的慢食心意送給重要的人。',
                    color: '#d4b48c',
                    capColor: '#a6573b',
                    shape: 'box'
                },
                {
                    id: 'ferment-crock',
                    category: '職人禮盒與發酵器皿',
                    name: '鶯歌窯燒水封發酵陶甕',
                    subtitle: '職人手作・透氣不滲水',
                    price: 1280,
                    weight: '容量 2.5L / 附木匙',
                    storage: '居家發酵器皿',
                    tag: '在家自釀提案',
                    desc: '與鶯歌陶藝師合作開發，水槽式密封蓋設計能阻絕雜菌並排出發酵氣體，輕鬆在家自製泡菜、酸白菜與米麴。',
                    color: '#6e5239',
                    capColor: '#4a3525',
                    shape: 'crock'
                }
            ]
        },
        plushies: {
            title: '菌物精靈・限定絨毛娃娃',
            enTitle: 'FERMENTATION MASCOT PLUSHIES',
            storage: '展覽限定周邊',
            items: [
                {
                    id: 'plush-koji',
                    category: '菌物精靈・限定絨毛娃娃',
                    name: '米麴寶寶絨毛娃娃',
                    subtitle: '溫柔發酵守護神・22cm',
                    price: 420,
                    weight: '高約 22cm / 親膚短毛絨',
                    storage: '展覽限定文創周邊',
                    tag: '人氣 NO.1 吉祥物',
                    desc: '以釀造甘酒、味噌與鹽麴的靈魂「米麴菌」為原型設計，頭頂蓬鬆白色菌絲孢子球，手感柔軟療癒，陪伴你的每日餐桌時光。',
                    color: '#f5ebd6',
                    capColor: '#d27430',
                    shape: 'plush_koji'
                },
                {
                    id: 'plush-lacto',
                    category: '菌物精靈・限定絨毛娃娃',
                    name: '乳酸君絨毛娃娃',
                    subtitle: '腸道元氣小幫手・20cm',
                    price: 390,
                    weight: '高約 20cm / 親膚短毛絨',
                    storage: '展覽限定文創周邊',
                    tag: '親子最愛推薦',
                    desc: '象徵守護酸白菜、泡菜與優格的活力乳酸菌精靈！圓滾滾的晴空藍身軀搭配可愛小觸角，把滿滿益生菌好心情帶回家。',
                    color: '#5cc2d1',
                    capColor: '#02aabb',
                    shape: 'plush_lacto'
                },
                {
                    id: 'plush-yeast',
                    category: '菌物精靈・限定絨毛娃娃',
                    name: '酵母小圓絨毛娃娃',
                    subtitle: '蓬鬆氣泡魔法師・18cm',
                    price: 380,
                    weight: '高約 18cm / 親膚短毛絨',
                    storage: '展覽限定文創周邊',
                    tag: '烘焙與釀造夥伴',
                    desc: '負責吐出綿密二氧化碳氣泡、讓麵包蓬鬆與酒香四溢的「酵母菌」寶寶，肚皮上還有萌萌的出芽生殖小圓球！',
                    color: '#f2b866',
                    capColor: '#a6573b',
                    shape: 'plush_yeast'
                },
                {
                    id: 'plush-aceto',
                    category: '菌物精靈・限定絨毛娃娃',
                    name: '醋酸精靈絨毛娃娃',
                    subtitle: '琥珀醇酸小精靈・20cm',
                    price: 390,
                    weight: '高約 20cm / 親膚短毛絨',
                    storage: '展覽限定文創周邊',
                    tag: '康普茶與果醋守護者',
                    desc: '在時光活茶與陳年果醋中默默耕耘的「醋酸菌」精靈，換上展覽主題磚紅圍巾，是擺在書桌與床頭的療癒小物。',
                    color: '#e8a87c',
                    capColor: '#a6573b',
                    shape: 'plush_aceto'
                },
                {
                    id: 'plush-monascus',
                    category: '菌物精靈・限定絨毛娃娃',
                    name: '紅麴團子絨毛吊飾',
                    subtitle: '喜氣紅潤随身掛件・12cm',
                    price: 260,
                    weight: '高約 12cm / 附黃銅鑰匙圈',
                    storage: '展覽限定文創周邊',
                    tag: '背包掛飾首選',
                    desc: '取自台灣傳統紅糟與紅麴醬的紅磚色「紅麴菌」團子，附有古銅色金屬扣環，可掛在帆布袋或鑰匙上隨身攜帶。',
                    color: '#b85d43',
                    capColor: '#fbc8ab',
                    shape: 'plush_monascus'
                }
            ]
        }
    };

    /**
     * 繪製店舖木匾招牌貼圖（「酵憶 KannI 商店」，仿參考圖伊勢ゑびや商店風格）
     */
    function createShopPlaqueTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 768;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // 溫潤原木底色
        ctx.fillStyle = '#e3a97f';
        ctx.fillRect(0, 0, 768, 512);

        // 細木紋線條
        ctx.fillStyle = 'rgba(129, 68, 46, 0.08)';
        for (let y = 0; y < 512; y += 5) {
            ctx.fillRect(0, y, 768, 2);
        }

        // 深墨色外框線
        ctx.strokeStyle = '#351c13';
        ctx.lineWidth = 18;
        ctx.strokeRect(22, 22, 724, 468);

        ctx.strokeStyle = '#a6573b';
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, 688, 432);

        // 頂部紅磚色小徽章（發酵甕剪影）
        ctx.fillStyle = '#a6573b';
        ctx.beginPath();
        ctx.arc(384, 105, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef1ea';
        ctx.font = 'bold 26px "Noto Sans TC", serif';
        ctx.textAlign = 'center';
        ctx.fillText('酵', 384, 115);

        // 主標字樣
        ctx.fillStyle = '#2c1710';
        ctx.font = 'bold 42px "Noto Sans TC", serif';
        ctx.fillText('台灣風土發酵選物', 384, 195);

        ctx.font = 'bold 84px "Noto Sans TC", serif';
        ctx.fillText('酵 憶 商 店', 384, 305);

        ctx.fillStyle = '#723c29';
        ctx.font = 'bold 30px "Helvetica Neue", Arial, sans-serif';
        ctx.fillText('KANNI FERMENTATION STORE', 384, 385);

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }

    /**
     * 繪製木桌分類立牌貼圖
     */
    function createCategorySignTexture(title, enTitle, storageText, accentColor = '#a6573b') {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');

        // 米白和紙底色
        ctx.fillStyle = '#fef1ea';
        ctx.fillRect(0, 0, 512, 256);

        // 頂部色帶
        ctx.fillStyle = accentColor;
        ctx.fillRect(0, 0, 512, 22);

        ctx.strokeStyle = '#e9ba9f';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, 500, 244);

        ctx.fillStyle = '#351c13';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px "Noto Sans TC", sans-serif';
        ctx.fillText(title, 256, 105);

        ctx.fillStyle = '#9c5238';
        ctx.font = 'bold 22px Arial, sans-serif';
        ctx.fillText(enTitle, 256, 150);

        // 保存方式膠囊標籤
        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.roundRect(146, 178, 220, 42, 21);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px "Noto Sans TC", sans-serif';
        ctx.fillText(storageText, 256, 206);

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }

    /**
     * 繪製和紙提燈貼圖（仿參考圖懸吊和紙提燈，繪有發酵甕、稻穗與節氣紋樣）
     */
    function createLanternTexture(motifType) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');

        // 暖白和紙底色
        ctx.fillStyle = '#feefe7';
        ctx.fillRect(0, 0, 512, 256);

        // 提燈竹骨橫紋
        ctx.strokeStyle = 'rgba(208, 115, 47, 0.28)';
        ctx.lineWidth = 2;
        for (let y = 16; y < 256; y += 18) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(512, y);
            ctx.stroke();
        }

        // 在提燈正反兩面繪製手繪風圖騰
        [128, 384].forEach(cx => {
            ctx.save();
            ctx.translate(cx, 128);
            if (motifType === 'crock') {
                // 紅磚色傳統發酵甕圖騰
                ctx.fillStyle = 'rgba(166, 87, 59, 0.78)';
                ctx.beginPath();
                ctx.ellipse(0, 8, 36, 44, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(-26, -42, 52, 14);
            } else if (motifType === 'grain') {
                // 暖橘色稻穗與米麴圖騰
                ctx.strokeStyle = 'rgba(210, 116, 48, 0.8)';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(-25, 40);
                ctx.quadraticCurveTo(0, 0, 25, -40);
                ctx.stroke();
                ctx.fillStyle = 'rgba(210, 116, 48, 0.8)';
                for (let i = -2; i <= 2; i++) {
                    ctx.beginPath();
                    ctx.ellipse(i * 10 - 6, -i * 12, 8, 4, -0.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            } else {
                // 品牌印章「酵憶」
                ctx.strokeStyle = 'rgba(166, 87, 59, 0.75)';
                ctx.lineWidth = 4;
                ctx.strokeRect(-32, -32, 64, 64);
                ctx.fillStyle = 'rgba(166, 87, 59, 0.85)';
                ctx.font = 'bold 28px "Noto Sans TC", serif';
                ctx.textAlign = 'center';
                ctx.fillText('酵憶', 0, 10);
            }
            ctx.restore();
        });

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }

    /**
     * 繪製冰箱頂部燈箱與溫度顯示貼圖
     */
    function createCoolerHeaderTexture(title, tempText, bgColor) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 512, 128);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 34px "Noto Sans TC", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(title, 28, 76);

        // 電子溫度計顯示框
        ctx.fillStyle = '#161818';
        ctx.beginPath();
        ctx.roundRect(350, 26, 136, 76, 10);
        ctx.fill();

        ctx.fillStyle = '#61cad5';
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(tempText, 418, 76);

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }

    /**
     * 建立和紙吊燈（Japanese Paper Lantern，仿參考圖上方懸吊燈籠）
     */
    function createJapaneseLantern(motifType = 'crock') {
        const lantern = new THREE.Group();

        // 吊線
        const cord = new THREE.Mesh(
            new THREE.CylinderGeometry(0.006, 0.006, 0.9, 8),
            new THREE.MeshStandardMaterial({ color: 0x202324 })
        );
        cord.position.y = 0.65;
        lantern.add(cord);

        // 上下黑漆木環
        const capMat = new THREE.MeshStandardMaterial({ color: 0x1a1c1d, roughness: 0.4 });
        const topRing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.04, 24), capMat);
        topRing.position.y = 0.21;
        const bottomRing = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.10, 0.04, 24), capMat);
        bottomRing.position.y = -0.21;
        lantern.add(topRing, bottomRing);

        // 燈籠主體（微發光暖白和紙質感）
        // 紙燈籠自發光：不受場景光影響，永遠是亮的
        const lanternMat = new THREE.MeshBasicMaterial({ map: createLanternTexture(motifType), color: 0xffe3bd });
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 20), lanternMat);
        body.scale.set(0.92, 1.05, 0.92);
        lantern.add(body);

        // 光暈
        const glow = canvasTexture(128, 128, ctx => {
            const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 64);
            g.addColorStop(0, 'rgba(255,205,130,0.85)');
            g.addColorStop(0.45, 'rgba(255,170,80,0.28)');
            g.addColorStop(1, 'rgba(255,150,60,0)');
            ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
        });
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
        halo.scale.set(1.25, 1.25, 1);
        lantern.add(halo);

        return lantern;
    }

    /**
     * 建立單一精緻商品模型（依不同包裝型態建立立體物件並綁定互動資訊）
     */
    function createProductMesh(product) {
        const group = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({
            color: product.color,
            roughness: 0.26,
            metalness: 0.06
        });
        const capMat = new THREE.MeshStandardMaterial({
            color: product.capColor,
            roughness: 0.52
        });
        const labelMat = new THREE.MeshStandardMaterial({
            color: 0xfbf7ef,
            roughness: 0.85
        });

        if (product.shape === 'jar') {
            const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.125, 20), bodyMat);
            jar.position.y = 0.0625;
            jar.castShadow = true;
            group.add(jar);

            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.051, 0.022, 20), capMat);
            cap.position.y = 0.135;
            group.add(cap);

            const label = new THREE.Mesh(
                new THREE.CylinderGeometry(0.0495, 0.0495, 0.062, 20, 1, true, -Math.PI / 3, (Math.PI * 2) / 3),
                labelMat
            );
            label.position.y = 0.065;
            group.add(label);
        } else if (product.shape === 'bottle') {
            const body = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.041, 0.145, 20), bodyMat);
            body.position.y = 0.0725;
            body.castShadow = true;
            group.add(body);

            const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.038, 0.055, 20), bodyMat);
            neck.position.y = 0.172;
            group.add(neck);

            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.018, 16), capMat);
            cap.position.y = 0.206;
            group.add(cap);

            const label = new THREE.Mesh(
                new THREE.CylinderGeometry(0.0415, 0.0415, 0.072, 20, 1, true, -Math.PI / 3, (Math.PI * 2) / 3),
                labelMat
            );
            label.position.y = 0.075;
            group.add(label);
        } else if (product.shape === 'pouch' || product.shape === 'pack') {
            const pack = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.155, 0.046), bodyMat);
            pack.position.y = 0.0775;
            pack.castShadow = true;
            group.add(pack);

            const band = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.055, 0.049), labelMat);
            band.position.y = 0.08;
            group.add(band);
        } else if (product.shape === 'crock') {
            // 傳統水封發酵陶甕
            const pot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 18), bodyMat);
            pot.scale.set(1, 1.15, 1);
            pot.position.y = 0.12;
            pot.castShadow = true;
            group.add(pot);

            const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.092, 0.04, 24), capMat);
            rim.position.y = 0.23;
            group.add(rim);

            const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.025, 24), bodyMat);
            lid.position.y = 0.255;
            group.add(lid);
        } else if (product.shape && product.shape.startsWith('plush_')) {
            // Q 版菌物精靈絨毛娃娃立體模型
            const plushMat = new THREE.MeshStandardMaterial({
                color: product.color,
                roughness: 0.92,
                metalness: 0.0
            });
            const accentMat = new THREE.MeshStandardMaterial({
                color: product.capColor,
                roughness: 0.88
            });
            const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e1815, roughness: 0.4 });
            const blushMat = new THREE.MeshStandardMaterial({ color: 0xf28b82, roughness: 0.8 });

            // 圓滾滾絨毛身體
            const body = new THREE.Mesh(new THREE.SphereGeometry(0.085, 22, 18), plushMat);
            body.scale.set(1.0, 1.12, 0.92);
            body.position.y = 0.092;
            body.castShadow = true;
            group.add(body);

            // 兩隻短短小手與小腳
            [-0.082, 0.082].forEach(xSide => {
                const arm = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), plushMat);
                arm.position.set(xSide, 0.095, 0.02);
                group.add(arm);

                const foot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), accentMat);
                foot.scale.set(1, 0.7, 1.2);
                foot.position.set(xSide * 0.55, 0.018, 0.025);
                group.add(foot);
            });

            // 豆豆眼與粉紅腮紅
            [-0.028, 0.028].forEach(ex => {
                const eye = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 10), eyeMat);
                eye.position.set(ex, 0.115, 0.074);
                group.add(eye);

                const blush = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 10), blushMat);
                blush.scale.set(1.2, 0.7, 0.4);
                blush.position.set(ex * 1.65, 0.098, 0.072);
                group.add(blush);
            });

            // 依不同菌種精靈加上專屬造型特徵
            if (product.shape === 'plush_koji') {
                // 米麴寶寶：頭頂蓬鬆菌絲孢子球與小圍巾
                [-0.03, 0, 0.03].forEach((sx, idx) => {
                    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }));
                    puff.position.set(sx, 0.188 + (idx === 1 ? 0.01 : 0), 0);
                    group.add(puff);
                });
                const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.014, 10, 20), accentMat);
                scarf.rotation.x = Math.PI / 2;
                scarf.position.y = 0.065;
                group.add(scarf);
            } else if (product.shape === 'plush_lacto') {
                // 乳酸君：頭頂兩根可愛小觸角
                [-0.032, 0.032].forEach(ax => {
                    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.04, 8), accentMat);
                    antenna.position.set(ax, 0.195, 0);
                    antenna.rotation.z = ax < 0 ? 0.25 : -0.25;
                    group.add(antenna);
                    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 10), accentMat);
                    tip.position.set(ax * 1.3, 0.215, 0);
                    group.add(tip);
                });
            } else if (product.shape === 'plush_yeast') {
                // 酵母小圓：側邊出芽小圓球
                const bud = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 14), plushMat);
                bud.position.set(0.075, 0.145, 0);
                group.add(bud);
            } else if (product.shape === 'plush_aceto') {
                // 醋酸精靈：葉片小帽與主題圍巾
                const leafHat = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.05, 14), accentMat);
                leafHat.position.set(0, 0.195, 0);
                group.add(leafHat);
            } else if (product.shape === 'plush_monascus') {
                // 紅麴團子吊飾：頭頂古銅金屬掛環
                const ring = new THREE.Mesh(
                    new THREE.TorusGeometry(0.018, 0.004, 8, 16),
                    new THREE.MeshStandardMaterial({ color: 0xc29b57, metalness: 0.8, roughness: 0.25 })
                );
                ring.position.set(0, 0.198, 0);
                group.add(ring);
            }
        } else {
            // 精裝禮盒
            const box = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.18), bodyMat);
            box.position.y = 0.04;
            box.castShadow = true;
            group.add(box);

            const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.084, 0.184), capMat);
            ribbon.position.y = 0.04;
            group.add(ribbon);
        }

        group.traverse(child => {
            if (child.isMesh) {
                child.userData = {
                    isProduct: true,
                    productId: product.id,
                    productData: product
                };
            }
        });

        return group;
    }

    /**
     * 建立獨立「菌物精靈絨毛娃娃專屬販售區」（階梯式原木展示島＋主題拱門招牌＋迎賓大娃娃）
     */
    function createPlushieBoutiqueZone(plushieCategory, clickableObjects) {
        const zoneGroup = new THREE.Group();
        zoneGroup.name = 'KannI_Plushie_Boutique_Zone';

        const oakMat = new THREE.MeshStandardMaterial({ color: 0xe2a67b, roughness: 0.72 });
        const warmWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfef2ec, roughness: 0.65 });
        const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xa6573b, roughness: 0.75 });
        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd68143, roughness: 0.35, metalness: 0.75 });

        // 1. 專屬圓角地毯區（柔和暖杏色地墊區隔出絨毛娃娃專區）
        const rugMat = new THREE.MeshStandardMaterial({ color: 0xfcdbc9, roughness: 0.9 });
        const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.012, 36), rugMat);
        rug.position.y = 0.006;
        rug.receiveShadow = true;
        zoneGroup.add(rug);

        const rugBorder = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.018, 10, 48), terracottaMat);
        rugBorder.rotation.x = Math.PI / 2;
        rugBorder.position.y = 0.012;
        zoneGroup.add(rugBorder);

        // 2. 四層階梯式原木絨毛娃娃展示島（讓娃娃像選物店一樣排排站好）
        const W = 2.35;
        const D = 1.35;
        const baseH = 0.62;

        // 底座櫃體（含下方原木收納櫃與黃銅腳座）
        const cabinet = new THREE.Mesh(new THREE.BoxGeometry(W, baseH - 0.06, D), oakMat);
        cabinet.position.y = (baseH - 0.06) / 2 + 0.06;
        cabinet.castShadow = true;
        cabinet.receiveShadow = true;
        zoneGroup.add(cabinet);

        // 四角黃銅腳套
        [[-W / 2 + 0.1, -D / 2 + 0.1], [W / 2 - 0.1, -D / 2 + 0.1], [-W / 2 + 0.1, D / 2 - 0.1], [W / 2 - 0.1, D / 2 - 0.1]].forEach(([lx, lz]) => {
            const foot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), brassMat);
            foot.position.set(lx, 0.03, lz);
            zoneGroup.add(foot);
        });

        // 階梯式三層展示階台（從前到後逐步升高，視野無遮擋）
        const tiers = [
            { y: baseH + 0.04, d: 0.42, z: 0.42, prodIdx: [0, 1] },
            { y: baseH + 0.24, d: 0.42, z: 0.00, prodIdx: [2, 3] },
            { y: baseH + 0.44, d: 0.42, z: -0.42, prodIdx: [4, 0] }
        ];

        const items = plushieCategory.items;
        tiers.forEach((tier, tIdx) => {
            const stepBlock = new THREE.Mesh(
                new THREE.BoxGeometry(W - 0.08, 0.20 * (tIdx + 1), tier.d),
                tIdx % 2 === 0 ? warmWhiteMat : oakMat
            );
            stepBlock.position.set(0, baseH + (0.20 * (tIdx + 1)) / 2 - 0.16, tier.z);
            stepBlock.castShadow = true;
            stepBlock.receiveShadow = true;
            zoneGroup.add(stepBlock);

            const surfaceY = baseH + 0.20 * (tIdx + 1) - 0.16;

            // 每層擺放 8 隻可愛菌物精靈娃娃
            for (let col = 0; col < 8; col++) {
                const pItem = items[tier.prodIdx[col < 4 ? 0 : 1]];
                const doll = createProductMesh(pItem);
                doll.scale.setScalar(1.22);
                doll.position.set(-W / 2 + 0.24 + col * 0.265, surfaceY, tier.z);
                // 微微左右交錯朝向，更顯生動可愛
                doll.rotation.y = (col % 2 === 0 ? 0.12 : -0.12);
                zoneGroup.add(doll);
                if (Array.isArray(clickableObjects)) {
                    doll.traverse(m => { if (m.isMesh) clickableObjects.push(m); });
                }
            }
        });

        // 3. 展示島後方木作支柱與「菌物精靈・限定絨毛娃娃專區」主題招牌
        [-0.85, 0.85].forEach(px => {
            const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.55, 16), oakMat);
            pole.position.set(px, baseH + 0.75, -0.58);
            zoneGroup.add(pole);
        });

        const bannerTex = createCategorySignTexture(
            '菌物精靈・限定絨毛娃娃專區',
            'KANNI MASCOT PLUSHIE COLLECTION',
            '展覽限定・把發酵精靈帶回家',
            '#d27430'
        );
        const topSign = new THREE.Mesh(
            new THREE.BoxGeometry(1.85, 0.56, 0.04),
            new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.65 })
        );
        topSign.position.set(0, baseH + 1.42, -0.58);
        topSign.castShadow = true;
        zoneGroup.add(topSign);

        // 4. 專區入口側邊放置一尊放大版「米麴寶寶」迎賓展示公仔（吸引參觀者拍照與選購）
        const mascotPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.52, 24), oakMat);
        mascotPedestal.position.set(-1.38, 0.26, 0.35);
        mascotPedestal.castShadow = true;
        zoneGroup.add(mascotPedestal);

        const giantMascot = createProductMesh(items[0]);
        giantMascot.scale.setScalar(2.65);
        giantMascot.position.set(-1.38, 0.52, 0.35);
        giantMascot.rotation.y = 0.25;
        zoneGroup.add(giantMascot);
        if (Array.isArray(clickableObjects)) {
            giantMascot.traverse(m => { if (m.isMesh) clickableObjects.push(m); });
        }

        return zoneGroup;
    }

    /**
     * 建立日系雙層原木陳列中島桌（仿參考圖 image_801d37.jpg 的雙層原木桌＋木托盤擺設）
     */
    function createJapaneseDoubleTierTable(productsList, categoryInfo, clickableObjects) {
        const tableGroup = new THREE.Group();
        const oakMat = new THREE.MeshStandardMaterial({
            color: 0xe1a377,
            roughness: 0.72,
            metalness: 0.04
        });
        const brassFootMat = new THREE.MeshStandardMaterial({
            color: 0xd68143,
            roughness: 0.35,
            metalness: 0.75
        });
        const trayMat = new THREE.MeshStandardMaterial({
            color: 0xd9894f,
            roughness: 0.68
        });

        const W = 2.4;
        const D = 1.25;
        const H1 = 0.78; // 下層桌面高度
        const H2 = 1.18; // 上層層板高度

        // 下層主桌面
        const mainTop = new THREE.Mesh(new THREE.BoxGeometry(W, 0.04, D), oakMat);
        mainTop.position.y = H1;
        mainTop.castShadow = true;
        mainTop.receiveShadow = true;
        tableGroup.add(mainTop);

        // 四支細緻原木桌腳＋黃銅腳套（還原參考圖精緻木作細節）
        const legCoords = [
            [-W / 2 + 0.12, -D / 2 + 0.12],
            [W / 2 - 0.12, -D / 2 + 0.12],
            [-W / 2 + 0.12, D / 2 - 0.12],
            [W / 2 - 0.12, D / 2 - 0.12]
        ];
        legCoords.forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, H1 - 0.08, 0.045), oakMat);
            leg.position.set(lx, (H1 - 0.08) / 2 + 0.08, lz);
            leg.castShadow = true;
            tableGroup.add(leg);

            const brassFoot = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.08, 0.048), brassFootMat);
            brassFoot.position.set(lx, 0.04, lz);
            tableGroup.add(brassFoot);
        });

        // 桌腳下方橫撐結構
        [-W / 2 + 0.12, W / 2 - 0.12].forEach(lx => {
            const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, D - 0.24), oakMat);
            sideBar.position.set(lx, 0.18, 0);
            tableGroup.add(sideBar);
        });
        const centerTie = new THREE.Mesh(new THREE.BoxGeometry(W - 0.24, 0.032, 0.032), oakMat);
        centerTie.position.set(0, 0.18, 0);
        tableGroup.add(centerTie);

        // 上層懸浮展示層板與細木支柱
        const upperTop = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.034, D * 0.56), oakMat);
        upperTop.position.set(0, H2, 0);
        upperTop.castShadow = true;
        upperTop.receiveShadow = true;
        tableGroup.add(upperTop);

        [-W * 0.36, W * 0.36].forEach(ux => {
            [-D * 0.2, D * 0.2].forEach(uz => {
                const post = new THREE.Mesh(new THREE.BoxGeometry(0.032, H2 - H1, 0.032), oakMat);
                post.position.set(ux, H1 + (H2 - H1) / 2, uz);
                tableGroup.add(post);
            });
        });

        // 分類桌牌立於上層中央
        const signTex = createCategorySignTexture(
            categoryInfo.title,
            categoryInfo.enTitle,
            categoryInfo.storage,
            '#a6573b'
        );
        const signBoard = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.28, 0.02),
            new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.7 })
        );
        signBoard.position.set(0, H2 + 0.16, -0.18);
        tableGroup.add(signBoard);

        // 於上下層擺放原木托盤與精緻商品陳列
        productsList.forEach((prod, idx) => {
            const isUpper = idx < 2;
            const trayY = isUpper ? H2 + 0.025 : H1 + 0.028;
            const trayX = isUpper
                ? (idx === 0 ? -0.55 : 0.55)
                : (-0.75 + (idx - 2) * 0.75);
            const trayZ = isUpper ? 0.05 : 0.22;

            // 原木展示托盤
            const tray = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.018, 0.42), trayMat);
            tray.position.set(trayX, trayY, trayZ);
            tray.receiveShadow = true;
            tableGroup.add(tray);

            // 托盤內整齊排列 6 瓶/罐商品 (2排 x 3列)
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 3; c++) {
                    const item = createProductMesh(prod);
                    item.position.set(
                        trayX - 0.18 + c * 0.18,
                        trayY + 0.009,
                        trayZ - 0.09 + r * 0.18
                    );
                    tableGroup.add(item);
                    if (Array.isArray(clickableObjects)) {
                        item.traverse(m => { if (m.isMesh) clickableObjects.push(m); });
                    }
                }
            }
        });

        return tableGroup;
    }

    /**
     * 建立背牆實木格櫃＋「酵憶商店」木匾招牌（仿參考圖背景格櫃設計）
     */
    function createWoodenFeatureBackWall(clickableObjects) {
        const wallUnit = new THREE.Group();
        const oakMat = new THREE.MeshStandardMaterial({ color: 0xdf9b6a, roughness: 0.72 });
        const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x452418, roughness: 0.55 });
        const warmBackMat = new THREE.MeshStandardMaterial({
            color: 0xf8c6a9,
            emissive: 0xfbccb1,
            emissiveIntensity: 0.18,
            roughness: 0.8
        });

        const totalW = 4.6;
        const totalH = 2.35;
        const depth = 0.48;

        // 背板（帶柔和間接照明質感）
        const backPanel = new THREE.Mesh(new THREE.BoxGeometry(totalW, totalH, 0.04), warmBackMat);
        backPanel.position.set(0, totalH / 2, -depth / 2);
        backPanel.receiveShadow = true;
        wallUnit.add(backPanel);

        // 垂直隔板（分為 4 欄）
        for (let i = 0; i <= 4; i++) {
            const x = -totalW / 2 + (totalW / 4) * i;
            const divider = new THREE.Mesh(new THREE.BoxGeometry(0.04, totalH, depth), oakMat);
            divider.position.set(x, totalH / 2, 0);
            divider.castShadow = true;
            divider.receiveShadow = true;
            wallUnit.add(divider);
        }

        // 水平層板（4 層）
        [0.08, 0.78, 1.38, 1.92, totalH].forEach(y => {
            const shelf = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.04, 0.04, depth + 0.02), oakMat);
            shelf.position.set(0, y, 0);
            shelf.castShadow = true;
            shelf.receiveShadow = true;
            wallUnit.add(shelf);
        });

        // 底部收納抽屜門板
        for (let col = 0; col < 4; col++) {
            const cx = -totalW / 2 + (totalW / 4) * (col + 0.5);
            const drawer = new THREE.Mesh(new THREE.BoxGeometry(totalW / 4 - 0.06, 0.64, depth - 0.04), oakMat);
            drawer.position.set(cx, 0.42, 0.01);
            wallUnit.add(drawer);
        }

        // 格櫃內擺放「職人禮盒與發酵器皿」及精選商品
        const giftItems = KANNI_CATEGORIES.giftsets.items;
        const shelfLevels = [0.80, 1.40, 1.94];
        shelfLevels.forEach((sy, sIdx) => {
            for (let col = 0; col < 4; col++) {
                const cx = -totalW / 2 + (totalW / 4) * (col + 0.5);
                const targetProd = (col % 2 === 0) ? giftItems[1] : giftItems[0];
                const item = createProductMesh(targetProd);
                item.scale.setScalar(sIdx === 1 ? 1.25 : 1.05);
                item.position.set(cx, sy, 0.04);
                wallUnit.add(item);
                if (Array.isArray(clickableObjects)) {
                    item.traverse(m => { if (m.isMesh) clickableObjects.push(m); });
                }
            }
        });

        // 頂部中央「酵憶商店」傳統日系木匾招牌
        const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.05, 0.08), darkWoodMat);
        plaqueFrame.position.set(0, totalH + 0.62, -0.05);
        plaqueFrame.castShadow = true;
        wallUnit.add(plaqueFrame);

        const plaqueFace = new THREE.Mesh(
            new THREE.PlaneGeometry(1.56, 0.96),
            new THREE.MeshStandardMaterial({ map: createShopPlaqueTexture(), roughness: 0.65 })
        );
        plaqueFace.position.set(0, totalH + 0.62, 0.002);
        wallUnit.add(plaqueFace);

        return wallUnit;
    }

    /**
     * 建立透明玻璃門直立式冷藏櫃（4°C 冷藏生鮮發酵區：康普茶、黃金泡菜、酸白菜、生鹽麴）
     */
    function createUprightGlassRefrigerator(chilledProducts, clickableObjects) {
        const fridge = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0xfeede3,
            roughness: 0.35,
            metalness: 0.25
        });
        const trimMat = new THREE.MeshStandardMaterial({
            color: 0x2d3131,
            roughness: 0.4,
            metalness: 0.6
        });
        const interiorMat = new THREE.MeshStandardMaterial({
            color: 0xe7f7f9,
            emissive: 0xd7f1f4,
            emissiveIntensity: 0.35,
            roughness: 0.3
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0xe6f7f8,
            transparent: true,
            opacity: 0.28,
            roughness: 0.08,
            metalness: 0.1,
            transmission: 0.6
        });

        const W = 1.65;
        const H = 2.15;
        const D = 0.72;

        // 機身外殼（後背板、左右側板、底座、頂蓋）
        const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.06), bodyMat);
        back.position.set(0, H / 2, -D / 2 + 0.03);
        back.castShadow = true;
        fridge.add(back);

        // 發光內背板（模擬冰箱內部冷白 LED 照明）
        const innerBack = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.14, H - 0.48), interiorMat);
        innerBack.position.set(0, H / 2 - 0.02, -D / 2 + 0.065);
        fridge.add(innerBack);

        [-W / 2 + 0.04, W / 2 - 0.04].forEach(sx => {
            const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, H, D), bodyMat);
            side.position.set(sx, H / 2, 0);
            side.castShadow = true;
            fridge.add(side);
        });

        // 底部散熱柵欄座
        const bottomUnit = new THREE.Mesh(new THREE.BoxGeometry(W, 0.28, D), trimMat);
        bottomUnit.position.set(0, 0.14, 0);
        fridge.add(bottomUnit);

        // 頂部燈箱招牌（「冷藏生鮮發酵 ｜ 4°C」）
        const topHeader = new THREE.Mesh(new THREE.BoxGeometry(W, 0.26, D), bodyMat);
        topHeader.position.set(0, H - 0.13, 0);
        fridge.add(topHeader);

        const headerSign = new THREE.Mesh(
            new THREE.PlaneGeometry(W - 0.08, 0.22),
            new THREE.MeshStandardMaterial({
                map: createCoolerHeaderTexture('冷藏生鮮發酵區', '4.0°C', '#028b99'),
                emissive: 0xffffff,
                emissiveMap: createCoolerHeaderTexture('冷藏生鮮發酵區', '4.0°C', '#028b99'),
                emissiveIntensity: 0.25
            })
        );
        headerSign.position.set(0, H - 0.13, D / 2 + 0.004);
        fridge.add(headerSign);

        // 內部 4 層金屬層架與冷藏商品陳列
        const shelfHeights = [0.34, 0.72, 1.10, 1.48];
        shelfHeights.forEach((sy, idx) => {
            const rack = new THREE.Mesh(
                new THREE.BoxGeometry(W - 0.14, 0.02, D - 0.16),
                new THREE.MeshStandardMaterial({ color: 0xfcd8c3, metalness: 0.5, roughness: 0.3 })
            );
            rack.position.set(0, sy, 0);
            fridge.add(rack);

            const prod = chilledProducts[idx % chilledProducts.length];
            for (let col = 0; col < 6; col++) {
                const px = -W / 2 + 0.22 + col * 0.24;
                const item = createProductMesh(prod);
                item.position.set(px, sy + 0.01, 0.06);
                fridge.add(item);
                if (Array.isArray(clickableObjects)) {
                    item.traverse(m => { if (m.isMesh) clickableObjects.push(m); });
                }
            }
        });

        // 雙開透明玻璃門框與把手間隙
        [-W / 4, W / 4].forEach((dx, dIdx) => {
            const doorW = W / 2 - 0.06;
            const doorH = H - 0.58;
            const doorY = 0.28 + doorH / 2;

            const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(doorW - 0.08, doorH - 0.08), glassMat);
            glassPane.position.set(dx, doorY, D / 2 - 0.01);
            fridge.add(glassPane);

            // 門框與直立把手
            const handleX = dIdx === 0 ? dx + doorW / 2 - 0.05 : dx - doorW / 2 + 0.05;
            const handle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.42, 0.035), trimMat);
            handle.position.set(handleX, doorY, D / 2 + 0.02);
            fridge.add(handle);
        });

        return fridge;
    }

    /**
     * 建立臥式玻璃滑門冷凍櫃（-18°C 冷凍風土保存食：淬時肉、冬至酸菜白肉鍋組）
     */
    function createChestGlassFreezer(frozenProducts, clickableObjects) {
        const freezer = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({
            color: 0xfeede3,
            roughness: 0.38,
            metalness: 0.2
        });
        const trimMat = new THREE.MeshStandardMaterial({
            color: 0x3d4344,
            roughness: 0.45
        });
        const frostInnerMat = new THREE.MeshStandardMaterial({
            color: 0xe1f5f7,
            emissive: 0xc2eaee,
            emissiveIntensity: 0.25
        });
        const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0xe1f5f7,
            transparent: true,
            opacity: 0.3,
            roughness: 0.1
        });

        const W = 1.65;
        const H = 0.92;
        const D = 0.78;

        // 冷凍櫃主箱體（中空結構讓內部商品透過上方玻璃清晰可見）
        const base = new THREE.Mesh(new THREE.BoxGeometry(W, 0.38, D), bodyMat);
        base.position.y = 0.19;
        base.castShadow = true;
        freezer.add(base);

        const innerFloor = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.14, D - 0.14), frostInnerMat);
        innerFloor.rotation.x = -Math.PI / 2;
        innerFloor.position.y = 0.385;
        freezer.add(innerFloor);

        // 四周保溫櫃壁
        const frontWall = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.38, 0.07), bodyMat);
        frontWall.position.set(0, 0.38 + (H - 0.38) / 2, D / 2 - 0.035);
        const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H - 0.38, 0.07), bodyMat);
        backWall.position.set(0, 0.38 + (H - 0.38) / 2, -D / 2 + 0.035);
        const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.07, H - 0.38, D), bodyMat);
        leftWall.position.set(-W / 2 + 0.035, 0.38 + (H - 0.38) / 2, 0);
        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.07, H - 0.38, D), bodyMat);
        rightWall.position.set(W / 2 - 0.035, 0.38 + (H - 0.38) / 2, 0);
        freezer.add(frontWall, backWall, leftWall, rightWall);

        // 前方溫度與分類標示牌（「冷凍風土保存食 -18.0°C」）
        const frontSign = new THREE.Mesh(
            new THREE.PlaneGeometry(W - 0.16, 0.24),
            new THREE.MeshStandardMaterial({
                map: createCoolerHeaderTexture('冷凍風土保存食', '-18.0°C', '#4f5657'),
                emissive: 0xffffff,
                emissiveMap: createCoolerHeaderTexture('冷凍風土保存食', '-18.0°C', '#4f5657'),
                emissiveIntensity: 0.2
            })
        );
        frontSign.position.set(0, 0.62, D / 2 + 0.004);
        freezer.add(frontSign);

        // 櫃內籃架與冷凍商品陳列
        for (let side = 0; side < 2; side++) {
            const prod = frozenProducts[side % frozenProducts.length];
            const centerX = side === 0 ? -0.38 : 0.38;
            for (let r = 0; r < 2; r++) {
                for (let c = 0; c < 3; c++) {
                    const item = createProductMesh(prod);
                    item.scale.setScalar(1.15);
                    item.position.set(
                        centerX - 0.22 + c * 0.22,
                        0.42,
                        -0.16 + r * 0.28
                    );
                    freezer.add(item);
                    if (Array.isArray(clickableObjects)) {
                        item.traverse(m => { if (m.isMesh) clickableObjects.push(m); });
                    }
                }
            }
        }

        // 上方玻璃滑門與邊框
        const topRim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.04, D + 0.02), trimMat);
        topRim.position.y = H;
        freezer.add(topRim);

        const topGlass = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.12, D - 0.12), glassMat);
        topGlass.rotation.x = -Math.PI / 2;
        topGlass.position.y = H + 0.021;
        freezer.add(topGlass);

        return freezer;
    }

    /**
     * 建立穿著品牌圍裙的 3D 收銀員角色（Cashier NPC）
     */
    function createShopCashierNPC() {
        const npc = new THREE.Group();
        npc.name = 'KannI_Shop_Cashier';

        const skinMat = new THREE.MeshStandardMaterial({ color: 0xf2c1a5, roughness: 0.65 });
        const hairMat = new THREE.MeshStandardMaterial({ color: 0x331b12, roughness: 0.8 });
        const shirtMat = new THREE.MeshStandardMaterial({ color: 0xfeefe6, roughness: 0.75 }); // 米白棉麻襯衫
        const apronMat = new THREE.MeshStandardMaterial({ color: 0xa6573b, roughness: 0.82 }); // 展覽主題紅磚色職人圍裙
        const pantsMat = new THREE.MeshStandardMaterial({ color: 0x35393a, roughness: 0.8 });

        // 雙腿
        [-0.09, 0.09].forEach(lx => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.78, 16), pantsMat);
            leg.position.set(lx, 0.39, 0);
            leg.castShadow = true;
            npc.add(leg);
        });

        // 軀幹（米白襯衫＋紅磚色圍裙）
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.56, 20), shirtMat);
        torso.scale.set(1.15, 1, 0.72);
        torso.position.y = 1.04;
        torso.castShadow = true;
        npc.add(torso);

        const apron = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.68, 0.24), apronMat);
        apron.position.set(0, 0.96, 0.015);
        apron.castShadow = true;
        npc.add(apron);

        // 圍裙胸口白色品牌小名牌
        const badge = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.032, 0.01),
            new THREE.MeshStandardMaterial({ color: 0xffffff })
        );
        badge.position.set(0.08, 1.18, 0.138);
        npc.add(badge);

        // 雙臂（自然微彎呈歡迎服務姿態）
        [-0.22, 0.22].forEach((ax, idx) => {
            const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.48, 14), shirtMat);
            arm.position.set(ax, 1.05, 0.06);
            arm.rotation.z = idx === 0 ? 0.14 : -0.14;
            arm.rotation.x = -0.35;
            arm.castShadow = true;
            npc.add(arm);

            const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 14), skinMat);
            hand.position.set(ax * 1.08, 0.84, 0.15);
            npc.add(hand);
        });

        // 頭部與微笑五官
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 24), skinMat);
        head.position.y = 1.48;
        head.castShadow = true;
        npc.add(head);

        // 頭髮與店員工作帽（無印風棉麻報童帽/工作帽）
        const hairBack = new THREE.Mesh(
            new THREE.SphereGeometry(0.152, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.65),
            hairMat
        );
        hairBack.position.set(0, 1.49, -0.015);
        hairBack.rotation.x = -0.25;
        npc.add(hairBack);

        const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.155, 0.09, 24), apronMat);
        capCrown.position.set(0, 1.59, 0);
        npc.add(capCrown);

        const capVisor = new THREE.Mesh(
            new THREE.CylinderGeometry(0.15, 0.15, 0.012, 24, 1, false, -Math.PI / 3, (Math.PI * 2) / 3),
            apronMat
        );
        capVisor.position.set(0, 1.55, 0.05);
        npc.add(capVisor);

        // 友善雙眼
        const eyeMat = new THREE.MeshStandardMaterial({ color: 0x26140d });
        [-0.048, 0.048].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 10), eyeMat);
            eye.position.set(ex, 1.48, 0.135);
            npc.add(eye);
        });

        return npc;
    }

    /**
     * 建立完整收銀結帳與試飲吧台（L 型原木櫃檯＋POS 收銀機＋購物籃＋收銀員）
     */
    function createCheckoutCounterWithStaff() {
        const counterUnit = new THREE.Group();
        const oakMat = new THREE.MeshStandardMaterial({ color: 0xdb915b, roughness: 0.72 });
        const slatMat = new THREE.MeshStandardMaterial({ color: 0xd47937, roughness: 0.78 });
        const topMat = new THREE.MeshStandardMaterial({ color: 0xfef0e8, roughness: 0.45 });
        const posMat = new THREE.MeshStandardMaterial({ color: 0x242728, roughness: 0.35, metalness: 0.4 });

        // 主收銀櫃檯（寬 2.8m，高 0.94m，深 0.78m）
        const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.90, 0.76), oakMat);
        mainBody.position.set(0, 0.45, 0);
        mainBody.castShadow = true;
        mainBody.receiveShadow = true;
        counterUnit.add(mainBody);

        // 櫃檯前方垂直木格柵裝飾（增添日系工藝質感）
        for (let x = -1.28; x <= 1.28; x += 0.12) {
            const slat = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.76, 0.025), slatMat);
            slat.position.set(x, 0.45, 0.39);
            counterUnit.add(slat);
        }

        // 米白石英石檯面
        const mainTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.045, 0.84), topMat);
        mainTop.position.set(0, 0.9225, 0);
        mainTop.castShadow = true;
        counterUnit.add(mainTop);

        // L 型側翼延伸吧台（康普茶試飲＆禮盒打包區）
        const sideWing = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.90, 1.6), oakMat);
        sideWing.position.set(1.02, 0.45, -1.15);
        sideWing.castShadow = true;
        counterUnit.add(sideWing);

        const sideTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.045, 1.68), topMat);
        sideTop.position.set(1.02, 0.9225, -1.15);
        counterUnit.add(sideTop);

        // 檯面上方設備：觸控 POS 收銀機、條碼掃描器、結帳立牌
        const posStand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.14), posMat);
        posStand.position.set(-0.35, 1.05, 0.02);
        counterUnit.add(posStand);

        const posScreen = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.03), posMat);
        posScreen.position.set(-0.35, 1.20, 0.04);
        posScreen.rotation.x = -0.22;
        counterUnit.add(posScreen);

        // 客顯螢幕（面向顧客顯示結帳金額）
        const custScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(0.32, 0.20),
            new THREE.MeshStandardMaterial({
                map: createCoolerHeaderTexture('結帳櫃檯', '歡迎選購', '#a6573b')
            })
        );
        custScreen.position.set(-0.35, 1.20, 0.058);
        custScreen.rotation.x = -0.22;
        counterUnit.add(custScreen);

        // 檯面結帳指引立牌（「結帳・禮盒包裝處」）
        const checkoutSign = new THREE.Mesh(
            new THREE.BoxGeometry(0.46, 0.24, 0.02),
            new THREE.MeshStandardMaterial({
                map: createCategorySignTexture('結帳・禮盒包裝', 'CHECKOUT & GIFT WRAP', '提供保冷袋加購', '#a6573b')
            })
        );
        checkoutSign.position.set(0.45, 1.06, 0.12);
        counterUnit.add(checkoutSign);

        // 櫃檯旁疊放日系米白手提購物籃
        const basketMat = new THREE.MeshStandardMaterial({ color: 0xfcddca, roughness: 0.65 });
        for (let b = 0; b < 4; b++) {
            const basket = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.30), basketMat);
            basket.position.set(-1.72, 0.11 + b * 0.06, 0.15);
            basket.castShadow = true;
            counterUnit.add(basket);
        }

        // 配置收銀員站立於櫃檯後方（面向顧客）
        const cashier = createShopCashierNPC();
        cashier.position.set(-0.15, 0, -0.68);
        counterUnit.add(cashier);

        return counterUnit;
    }

    /**
     * 主建構函式：將整個 D 區（13.0m × 13.44m）規劃為完整的《酵憶 KannI》日系選物商店
     */
    function buildDKanniShop(scene, clickableObjects) {
        const shopGroup = new THREE.Group();
        shopGroup.name = 'D_Zone_Muji_Kanni_Shop';

        // D 區右上大廳中心座標（對齊平面圖 13.00m × 13.44m 主廳）
        // D 區平面範圍 x 38.71~51.71、y 2.27~15.71（換算世界座標中心）
        const baseX = 19.36;
        const baseZ = -8.22;
        shopGroup.position.set(baseX, 0, baseZ);

        // 1. 鋪設覆蓋整個 D 區大廳的溫潤原木與水磨石分區地坪（12.4m × 12.8m）
        const mainFloorMat = new THREE.MeshStandardMaterial({
            color: 0xfcd4be, // 淺灰米水磨石步道地坪（主環狀走道）
            roughness: 0.75
        });
        const woodZoneMat = new THREE.MeshStandardMaterial({
            color: 0xe4ac84, // 中央展售島溫潤淺橡木地板
            roughness: 0.72
        });

        const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(12.4, 0.01, 12.8), mainFloorMat);
        baseFloor.position.set(0, 0.005, 0);
        baseFloor.receiveShadow = true;
        shopGroup.add(baseFloor);

        // 中央展售木地板區（四周保留 2.0m ~ 2.6m 寬敞環狀動線走道）
        const centerWoodFloor = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.014, 6.2), woodZoneMat);
        centerWoodFloor.position.set(-0.5, 0.007, 0.1);
        centerWoodFloor.receiveShadow = true;
        shopGroup.add(centerWoodFloor);

        // 2. 北側背牆（上方實牆）：實木格櫃背牆＋「酵憶商店」木匾招牌（貼牆放置不佔走道）
        const featureBackWall = createWoodenFeatureBackWall(clickableObjects);
        featureBackWall.position.set(-3.61, 0, -6.24);
        shopGroup.add(featureBackWall);

        // 3. 東側實牆（右側牆面）：冷鏈專區沿牆一字排開，前方保留 2.2m 寬敞挑選走道
        const coldChainZone = new THREE.Group();
        coldChainZone.position.set(5.84, 0, -3.39);
        coldChainZone.rotation.y = -Math.PI / 2; // 面向西側中央走道

        // 雙門玻璃冷藏櫃（4°C：時光活茶康普茶、手作酸白菜、黃金泡菜、生鹽麴）
        const uprightFridge = createUprightGlassRefrigerator(
            KANNI_CATEGORIES.chilled.items,
            clickableObjects
        );
        uprightFridge.position.set(-0.95, 0, 0);
        coldChainZone.add(uprightFridge);

        // 臥式玻璃滑門冷凍櫃（-18°C：淬時肉風乾臘肉、冬至酸菜白肉鍋組）
        const chestFreezer = createChestGlassFreezer(
            KANNI_CATEGORIES.frozen.items,
            clickableObjects
        );
        chestFreezer.position.set(0.95, 0, 0.04);
        coldChainZone.add(chestFreezer);

        shopGroup.add(coldChainZone);

        // 4. 中央展售島 A（偏西北）：常溫發酵調味雙層原木桌（與左側 C 區入口保持 2.4m 寬敞緩衝區）
        const condimentsList = KANNI_CATEGORIES.condiments.items;
        const leftTable = createJapaneseDoubleTierTable(
            condimentsList.slice(0, 3),
            {
                title: '常溫發酵調味・醬麴系列',
                enTitle: 'KOJI & MISO CONDIMENTS',
                storage: '常溫陰涼處保存'
            },
            clickableObjects
        );
        leftTable.position.set(-2.31, 0, -1.79);
        shopGroup.add(leftTable);

        // 5. 中央展售島 B（偏西南）：古法釀造醋・腐乳與禮盒雙層原木桌（與展售島 A 間距 2.6m 走道）
        const rightTable = createJapaneseDoubleTierTable(
            [condimentsList[3], condimentsList[4], KANNI_CATEGORIES.giftsets.items[0]],
            {
                title: '古法釀造醋・腐乳與禮盒',
                enTitle: 'VINEGAR, TOFU & GIFT SETS',
                storage: '常溫保存'
            },
            clickableObjects
        );
        rightTable.position.set(-2.31, 0, 1.41);
        shopGroup.add(rightTable);

        // 6. 娃娃販售與盲盒改在 d-dolls.js

        // 7. 東南側（右下方出口前）：L 型原木收銀結帳櫃檯與 3D 收銀員（引導結帳後順暢步出 12,480 開放出口）
        const checkoutCounter = createCheckoutCounterWithStaff();
        checkoutCounter.position.set(3.79, 0, 4.8);
        checkoutCounter.rotation.y = -Math.PI / 2;   // 收銀員面向西（入口動線），不背對出口
        shopGroup.add(checkoutCounter);

        // 8. 天花板懸吊日系和紙提燈陣列（沿主要動線與展桌上方懸掛）
        const lanternConfigs = [
            { x: -2.31, z: -1.79, motif: 'crock' },
            { x: -2.31, z: 1.41, motif: 'grain' },
            { x: 1.39, z: -1.69, motif: 'brand' },
            { x: 1.39, z: 2.01, motif: 'crock' },
            { x: -3.61, z: -4.9, motif: 'brand' },
            { x: 2.69, z: -4.9, motif: 'grain' },
            { x: 4.3, z: 4.6, motif: 'crock' }
        ];

        lanternConfigs.forEach(cfg => {
            const lantern = createJapaneseLantern(cfg.motif);
            lantern.position.set(cfg.x, 3.05, cfg.z);
            shopGroup.add(lantern);
        });

        // 燈籠的實際照明（分三處，避免燈源太多拖慢畫面）
        [[-2.3, -0.2], [1.4, 0.2], [0, -4.6]].forEach(([x, z]) => {
            const light = new THREE.PointLight(0xffc27a, 0.5, 6.5, 1.5);
            light.position.set(x, 2.7, z);
            shopGroup.add(light);
        });

        // 商品櫃台不可穿越（世界座標）
        [[-3.61, -6.24, 4.7, 0.6], [5.84, -3.39, 0.85, 3.6], [-2.31, -1.79, 2.4, 1.25], [-2.31, 1.41, 2.4, 1.25], [4.57, 4.57, 2.45, 3.35]]
            .forEach(([x, z, w, d]) => addObstacle(baseX + x, baseZ + z, w, d));

        scene.add(shopGroup);
        return shopGroup;
    }

    // 掛載至全域命名空間，兼容主程式呼叫方式
    window.KannIExhibits = window.KannIExhibits || {};
    window.KannIExhibits.buildDKanniShop = buildDKanniShop;
    window.buildDKanniShop = buildDKanniShop;

    // 自動偵測專案的全域 scene 並執行建構
    function autoInitShop() {
        const targetScene = (typeof scene !== 'undefined' && scene) ? scene : window.scene;
        const targetClickables = (typeof clickableObjects !== 'undefined' && Array.isArray(clickableObjects))
            ? clickableObjects
            : (Array.isArray(window.clickableObjects) ? window.clickableObjects : []);

        if (targetScene) {
            const existing = targetScene.getObjectByName('D_Zone_Muji_Kanni_Shop');
            if (existing) targetScene.remove(existing);

            const shop = buildDKanniShop(targetScene, targetClickables);

            // 商品留在原本的展架上，只登記可點擊的說明
            shop.traverse(child => {
                if (child.isMesh && child.userData && child.userData.isProduct) {
                    const p = child.userData.productData;
                    child.userData.exhibitInfo = {
                        title: `【${p.category}】${p.name}（${p.subtitle}）`,
                        zone: `NT$ ${p.price} ｜ ${p.weight} ｜ ${p.storage}`,
                        desc: p.desc,
                        onClickCallback: () => window.addToCart(p.name, p.price)
                    };
                    interactiveMeshes.push(child);
                }
            });

            // 點櫃台或店員＝找店員結帳
            const cashier = shop.getObjectByName('KannI_Shop_Cashier');
            if (cashier && cashier.parent) cashier.parent.traverse(child => {
                if (!child.isMesh) return;
                child.userData.exhibitInfo = { title: '找店員結帳', zone: 'D 區｜結帳櫃台', desc: '選好的商品在這裡付款。', onClickCallback: () => window.openCheckout() };
                interactiveMeshes.push(child);
            });
        }
    }

    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', () => setTimeout(autoInitShop, 100));
    } else {
        setTimeout(autoInitShop, 100);
    }
})();