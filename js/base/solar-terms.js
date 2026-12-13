"use strict";

const SOLAR_TERMS_24 = [
    { term: "立春", date: "2/4", season: "spring", produce: "高麗菜・春筍", ferment: "台式黃金泡菜", desc: "初春高麗菜鮮甜盛產，鹽漬發酵保留爽脆口感。" },
    { term: "雨水", date: "2/19", season: "spring", produce: "青梅・春芥菜", ferment: "脆梅・雪裡紅", desc: "春雨滋潤青梅結實，鹽揉去澀後轉化為開胃脆梅。" },
    { term: "驚蟄", date: "3/5", season: "spring", produce: "春韭・嫩薑", ferment: "醃嫩薑・韭菜花醬", desc: "春雷驚醒大地，嫩薑與韭菜花以鹽糖漬出辛香。" },
    { term: "春分", date: "3/20", season: "spring", produce: "黃熟青梅・桑椹", ferment: "紫蘇梅・桑椹酵素", desc: "青梅轉黃搭配紫蘇葉與粗糖，陳釀出酸甜紫蘇梅。" },
    { term: "清明", date: "4/5", season: "spring", produce: "桂竹筍・青梅", ferment: "客家桶筍・陳年梅醋", desc: "清明雨後桂竹筍破土，鹽漬封桶成為客家料理靈魂。" },
    { term: "穀雨", date: "4/20", season: "spring", produce: "春茶・鳳梨初熟", ferment: "時光活茶（康普茶）", desc: "穀雨春茶接種紅茶菌（SCOBY），發酵出微氣泡活茶。" },
    { term: "立夏", date: "5/5", season: "summer", produce: "金鑽鳳梨・紅蔥頭", ferment: "古法鳳梨豆醬", desc: "初夏陽光熾熱，金鑽鳳梨與米麴黑豆日曬發酵出甘醇豆醬。" },
    { term: "小滿", date: "5/21", season: "summer", produce: "芒果青・小黃瓜", ferment: "情人果・醬瓜", desc: "果實漸滿未熟之際，土芒果青與小黃瓜糖漬最清脆。" },
    { term: "芒種", date: "6/6", season: "summer", produce: "破布子・愛文芒果", ferment: "樹子丸・芒果醋", desc: "破布子採收熬煮凝結成塊後鹽漬，蒸魚炒蛋皆宜。" },
    { term: "夏至", date: "6/21", season: "summer", produce: "台灣黑豆・黃豆", ferment: "壺底黑豆蔭油", desc: "夏至烈日最適合製麴日曬，180 天曝曬淬鍊出黑豆蔭油。" },
    { term: "小暑", date: "7/7", season: "summer", produce: "綠竹筍・冬瓜", ferment: "酸筍絲・醃冬瓜", desc: "盛夏綠竹筍與冬瓜水分豐沛，天然乳酸發酵煮湯最消暑。" },
    { term: "大暑", date: "7/23", season: "summer", produce: "紅麴米・龍眼", ferment: "紅糟醬・桂圓酒釀", desc: "高溫利於紅麴菌發酵，將糯米染成深紅並散發脂香。" },
    { term: "立秋", date: "8/7", season: "autumn", produce: "麻竹筍・朝天椒", ferment: "醬筍・蒜蓉辣椒醬", desc: "立秋竹筍纖維轉厚，搭配鹽巴與朝天椒封甕熟成。" },
    { term: "處暑", date: "8/23", season: "autumn", produce: "文旦柚・百香果", ferment: "蜂蜜柚子釀・百香果醋", desc: "暑氣漸退秋果飄香，以天然蜂蜜與醋酸菌封存果香。" },
    { term: "白露", date: "9/8", season: "autumn", produce: "台灣蒜頭・老薑", ferment: "蒜語麴（蒜頭鹽麴）", desc: "白露秋風起，雲林蒜頭與米麴低溫熟成，化為百搭鮮味。" },
    { term: "秋分", date: "9/23", season: "autumn", produce: "非基改黃豆・米麴", ferment: "鳳韻噌（鳳梨辣味噌）", desc: "秋分燥爽宜釀味噌，結合鳳梨果香與黃豆麴韻味。" },
    { term: "寒露", date: "10/8", season: "autumn", produce: "甜柿・洛神花", ferment: "洛神花蜜餞・柿醋", desc: "寒露台東洛神花盛開，糖漬與醋釀呈現寶石般紅澤。" },
    { term: "霜降", date: "10/23", season: "autumn", produce: "芋頭・地瓜・糯米", ferment: "古法甜酒釀", desc: "霜降轉涼五穀歸倉，圓糯米拌入酒麴發酵出溫潤甜酒釀。" },
    { term: "立冬", date: "11/7", season: "winter", produce: "白蘿蔔・包心白菜", ferment: "老菜脯・東北酸白菜", desc: "冬季白蘿蔔與大白菜盛產，日曬與乳酸菌發酵越陳越香。" },
    { term: "小雪", date: "11/22", season: "winter", produce: "黃豆豆腐坯", ferment: "古法麻油豆腐乳", desc: "東北季風吹拂最適合毛黴菌生長，熟成綿滑豆腐乳。" },
    { term: "大雪", date: "12/7", season: "winter", produce: "黑豬五花肉・高粱", ferment: "淬時肉（古法臘肉）", desc: "歲末冷風乾燥，黑豬肉以醬油高粱醃漬風乾熟成。" },
    { term: "冬至", date: "12/22", season: "winter", produce: "大芥菜（長年菜）", ferment: "客家酸菜・福菜", desc: "冬至大芥菜盛產，層層踩鹽壓石、日曬轉化為酸菜與福菜。" },
    { term: "小寒", date: "1/5", season: "winter", produce: "結球甘藍・紅蘿蔔", ferment: "台式脆泡菜", desc: "小寒霜冷讓高麗菜更甜脆，鹽殺青後加糖醋乳酸發酵。" },
    { term: "大寒", date: "1/20", season: "winter", produce: "芥菜心・蘿蔔乾", ferment: "陳年梅干菜・黑金脯", desc: "歲末大寒反覆日曬收乾，把整年風土精華封存進陶甕。" }
];
