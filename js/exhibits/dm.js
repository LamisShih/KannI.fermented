"use strict";
// 展覽摺頁 DM：在入口 DM 架領取後，才能開啟瀏覽；另含「重新觀展」

let hasDM = false;
try { hasDM = localStorage.getItem('kanni-dm') === '1'; } catch (e) { /* 無法使用儲存空間時，只保留本次紀錄 */ }

const DM_VIEWS = [['cover', '封面'], ['inside', '內頁・展場地圖'], ['outside', '外頁・故事與展覽資訊']];

function updateDMButtons() {
    const top = document.getElementById('dm-btn');
    if (top) {
        top.textContent = hasDM ? '📖 瀏覽 DM' : '🔒 瀏覽 DM';
        top.title = hasDM ? '翻閱展覽摺頁' : '請先到入口旁的 DM 架領取摺頁';
        top.classList.toggle('locked', !hasDM);
    }
    const float = document.getElementById('dm-float');
    if (float) float.classList.toggle('got', hasDM);
}

// 點 DM 架：同時領到摺頁與集章明信片
window.takeDM = function () {
    const first = !hasDM;
    hasDM = true;
    try { localStorage.setItem('kanni-dm', '1'); } catch (e) { /* 忽略 */ }
    window.takeA71Postcard();
    updateDMButtons();
    showExhibitInfo(first ? '已領取展覽摺頁 DM 與集章明信片' : '展覽摺頁 DM', 'A7-1 DM 架',
        '按畫面上的「瀏覽 DM」就能翻閱摺頁；明信片帶到 A、B、C、D 四個蓋章台，一區蓋一層。');
};

window.openDM = function (view) {
    if (!hasDM) {
        showExhibitInfo('還沒有領取 DM', '瀏覽 DM', '請先到入口旁的 DM 架（展覽 DM ＆ 集章明信片）點一下領取，再回來翻閱。');
        return;
    }
    if (document.getElementById('dm-viewer')) return;
    const modal = document.createElement('div');
    modal.id = 'dm-viewer';
    modal.className = 'kn-modal';
    modal.innerHTML = `<div class="dm-box">
        <div class="dm-head">${DM_VIEWS.map(([k, label]) => `<button data-view="${k}">${label}</button>`).join('')}<button data-a="close" class="dm-close">收起 ✕</button></div>
        <div class="dm-page"><img alt="展覽摺頁"></div>
        <div class="dm-foot">點圖片可放大／縮小　｜　<a href="https://lamisshih.github.io/KannI/" target="_blank" rel="noopener">酵憶 KannI 網站</a></div></div>`;
    document.body.appendChild(modal);
    const img = modal.querySelector('img');
    const show = k => {
        img.src = DM_ART[k];
        img.className = k === 'cover' ? 'cover' : '';
        modal.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === k));
    };
    show(view || 'cover');
    modal.onclick = e => {
        const d = (e.target && e.target.dataset) || {};
        if (d.view) show(d.view);
        else if (e.target === img) img.classList.toggle('zoom');
        else if (d.a === 'close' || e.target === modal) modal.remove();
    };
};

window.restartVisit = function () {
    const modal = document.createElement('div');
    modal.className = 'kn-modal';
    modal.innerHTML = `<div class="kn-box"><h3>重新觀展？</h3><p>DM、集章明信片、測驗身份與能力值、購物車都會清除，從入口重新開始。</p>
        <button data-a="yes">清除紀錄並重新開始</button> <button data-a="no" class="ghost">取消</button></div>`;
    document.body.appendChild(modal);
    modal.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (a === 'yes') {
            try { Object.keys(localStorage).filter(k => k.startsWith('kanni-')).forEach(k => localStorage.removeItem(k)); } catch (e2) { /* 忽略 */ }
            location.reload();
        } else if (a === 'no' || e.target === modal) modal.remove();
    };
};

(function buildDMButton() {
    // 走進展場時上方工具列會收起，另外放一顆浮動按鈕（領到 DM 後出現）
    const btn = document.createElement('button');
    btn.id = 'dm-float';
    btn.textContent = '📖 瀏覽 DM';
    btn.onclick = () => window.openDM();
    document.body.appendChild(btn);
    updateDMButtons();
})();
