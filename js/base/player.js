"use strict";
// 觀展者身份與能力值：行前心理測驗 → 發酵菌／腐敗菌；各互動遊戲累積能力，最後到 C2 對戰

const FACTIONS = {
    ferment: { name: '發酵菌', foe: '腐敗菌', color: THEME.teal },
    spoil: { name: '腐敗菌', foe: '發酵菌', color: THEME.brick }
};
const STAT_LABELS = [['hp', '生命值', 'A2 節氣採收'], ['skills', '技能', 'A7-2 節氣拼圖'], ['atk', '攻擊力', 'B2 蘿蔔飛船'], ['mana', '魔力', 'AB1-2 灶台'], ['def', '防禦力', 'C4-1 放大鏡'], ['luck', '幸運值', 'C1 畫菌']];
const newPlayer = () => ({ faction: null, hp: 100, atk: 10, def: 0, mana: 30, luck: 5, skills: [] });
let player = newPlayer();
try { Object.assign(player, JSON.parse(localStorage.getItem('kanni-player') || '{}')); } catch (e) { /* 忽略 */ }

const factionInfo = () => FACTIONS[player.faction] || FACTIONS.ferment;
const isSpoiler = () => player.faction === 'spoil';

function updatePlayerCard() {
    try { localStorage.setItem('kanni-player', JSON.stringify(player)); } catch (e) { /* 忽略 */ }
    const card = document.getElementById('player-card');
    if (!card) return;
    const who = player.faction ? factionInfo().name : '尚未測驗';
    const rows = STAT_LABELS.map(([k, label, from]) =>
        `<li title="${from}"><span>${label}</span><b>${k === 'skills' ? `${player.skills.length}/4` : player[k]}</b></li>`).join('');
    card.querySelector('.who').textContent = who;
    card.querySelector('.who').style.background = player.faction ? factionInfo().color : THEME.grey;
    card.querySelector('ul').innerHTML = rows;
    playerFermentHP = player.hp;
    playerFermentRank = who;
    const val = document.getElementById('header-hp-val'), title = document.getElementById('header-hp-title');
    if (val) val.textContent = `${player.hp} HP`;
    if (title) title.textContent = who;
}
// 沿用原本的呼叫名稱
updateHeaderHPDisplay = updatePlayerCard;

function awardStat(key, value, from) {
    player[key] = value;
    updatePlayerCard();
    const label = STAT_LABELS.find(s => s[0] === key)[1];
    const shown = key === 'skills' ? value.map(s => s.skillName).join('、') : value;
    showExhibitInfo(`${factionInfo().name}獲得${label}`, from, `目前${label}：${shown}`);
}

function openModal(html) {
    const modal = document.createElement('div');
    modal.className = 'kn-modal';
    modal.innerHTML = `<div class="kn-box">${html}</div>`;
    document.body.appendChild(modal);
    return modal;
}

// 行前心理測驗（模擬手機畫面）
const QUIZ = [
    ['冰箱裡的剩菜，你會？', '撒點鹽或拌成新料理', '先放著，時間會處理它'],
    ['朋友臨時約出門，你？', '先準備好再出發', '說走就走，亂一點沒關係'],
    ['你理想的週末是？', '慢慢燉一鍋湯', '把房間變成靈感垃圾場'],
    ['遇到改變時，你傾向？', '把它轉化成能用的東西', '拆掉重來，回到土裡'],
    ['別人形容你像？', '越陳越香', '自由生長']
];
window.openIdentityQuiz = function (done) {
    let q = 0, score = 0;
    const modal = openModal('');
    const box = modal.querySelector('.kn-box');
    const render = () => {
        if (!box) return;
        if (q < QUIZ.length) {
            box.innerHTML = `<small>行前心理測驗　${q + 1} / ${QUIZ.length}</small><h3>${QUIZ[q][0]}</h3>
                <button data-v="1">${QUIZ[q][1]}</button><button data-v="-1">${QUIZ[q][2]}</button><button data-v="x" class="ghost">稍後再測</button>`;
        } else {
            const f = factionInfo();
            box.innerHTML = `<small>測驗結果</small><h3 style="color:${f.color}">你是「${f.name}」</h3>
                <p>${player.faction === 'ferment' ? '你擅長把盛產變成滋味。任務：守住發酵食，擊退腐敗菌。' : '你讓萬物回歸土壤。任務：分解剩餘、製作堆肥，對抗發酵菌。'}</p><button data-v="ok">帶著身份入場</button>`;
        }
    };
    modal.onclick = e => {
        const v = e.target && e.target.dataset && e.target.dataset.v;
        if (!v) return;
        if (v === 'x') { modal.remove(); return; }
        if (v === 'ok') { modal.remove(); if (done) done(); return; }
        score += Number(v);
        q++;
        if (q === QUIZ.length) {
            Object.assign(player, newPlayer(), { faction: score > 0 ? 'ferment' : 'spoil' });
            updatePlayerCard();
        }
        render();
    };
    render();
};

// 遊戲開始前：掃描身份
let scanning = false;
function requireScan(gameName, start) {
    if (!player.faction) { window.openIdentityQuiz(() => requireScan(gameName, start)); return; }
    if (scanning) return;
    scanning = true;
    const f = factionInfo();
    const modal = openModal(`<small>${gameName}</small><div class="kn-scan"><i></i></div><h3>身份掃描中…</h3>`);
    setTimeout(() => {
        const h = modal.querySelector('h3');
        if (h) { h.textContent = `確認身份：${f.name}`; h.style.color = f.color; }
        const scan = modal.querySelector('.kn-scan');
        if (scan && window.factionAvatar) { scan.className = 'kn-avatar'; scan.innerHTML = `<img alt="${f.name}" src="${window.factionAvatar(player.faction)}">`; }
        setTimeout(() => { modal.remove(); scanning = false; start(); }, 1100);
    }, 900);
}

(function buildPlayerCard() {
    const card = document.createElement('div');
    card.id = 'player-card';
    card.innerHTML = '<div class="who"></div><ul></ul><div class="row"><button data-a="quiz">心理測驗</button><button data-a="battle">丟入對戰</button></div>';
    card.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (a === 'quiz') window.openIdentityQuiz();
        else if (a === 'battle') window.openBattle();
        else card.classList.toggle('closed');
    };
    if (window.innerWidth < 900) card.className = 'closed';
    document.body.appendChild(card);
    updatePlayerCard();
})();
