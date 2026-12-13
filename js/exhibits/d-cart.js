"use strict";
// D 區購物：點商品加入購物車 → 到櫃台找店員結帳；沒結帳就走出 D 區會響紅色警報，直到找店員處理

const D_AREA = { x1: 38.71, x2: 51.71, y1: 2.27, y2: 15.71 };   // 平面圖座標
const CLERK_SPOT = [47.6, 13.8];                                 // 櫃台前（面向東）
let cart = [], cartAlarm = false, cartWasInside = false;
try {
    const saved = JSON.parse(localStorage.getItem('kanni-cart') || 'null');
    if (saved) { cart = saved.items || []; cartAlarm = !!saved.alarm; }
} catch (e) { /* 無法使用儲存空間時，只保留本次紀錄 */ }

const cartCount = () => cart.reduce((n, i) => n + i.qty, 0);
const cartTotal = () => cart.reduce((n, i) => n + i.qty * i.price, 0);
const isInDArea = (x, z) => x + CENTER_X > D_AREA.x1 && z + CENTER_Z < D_AREA.y2 && z + CENTER_Z > D_AREA.y1;

function saveCart() {
    try { localStorage.setItem('kanni-cart', JSON.stringify({ items: cart, alarm: cartAlarm })); } catch (e) { /* 忽略 */ }
    const btn = document.getElementById('cart-btn');
    if (btn) btn.textContent = `🛒 購物車（${cartCount()}）`;
    renderCart();
}

// ---- 購物車 ----
window.addToCart = function (name, price, type) {
    const hit = cart.find(i => i.name === name);
    if (hit) hit.qty++;
    else cart.push({ name, price, qty: 1, type: type || 'goods' });
    saveCart();
    unlockSiren();
    const toast = document.getElementById('cart-toast');
    if (toast) {
        toast.textContent = `已加入購物車：${name}　NT$ ${price}`;
        toast.classList.add('show');
        clearTimeout(window.cartToastTimer);
        window.cartToastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
    }
};
window.removeFromCart = function (index) {
    const item = cart[index];
    if (!item) return;
    if (--item.qty <= 0) cart.splice(index, 1);
    saveCart();
};

function cartRows(removable) {
    return cart.map((i, k) => `<li><span>${i.name} × ${i.qty}</span><b>NT$ ${i.price * i.qty}</b>${removable ? `<button data-remove="${k}">移除</button>` : ''}</li>`).join('');
}
function renderCart() {
    const panel = document.getElementById('cart-panel');
    if (!panel) return;
    panel.innerHTML = `<h4>購物車</h4>${cart.length ? `<ul>${cartRows(true)}</ul><p>合計 <b>NT$ ${cartTotal()}</b></p><small>請到櫃台找店員結帳</small>` : '<small>還沒有商品。點架上的商品就會放進來。</small>'}`;
}

// ---- 找店員結帳 ----
window.openCheckout = function () {
    if (visitor.on) {
        const [cx, cz] = toWorld(CLERK_SPOT);
        if (Math.hypot(visitor.x - cx, visitor.z - cz) > 4) {
            showExhibitInfo('離櫃台太遠了', 'D 區｜結帳櫃台', '請走到櫃台前，再點店員結帳。');
            return;
        }
    }
    let html;
    if (cart.length) html = `<small>店員：您好，這些要結帳嗎？</small><h3>結帳明細</h3><ul class="kn-bill">${cartRows(false)}</ul><h3>合計 NT$ ${cartTotal()}</h3><button data-a="pay">確認付款</button><button data-a="close" class="ghost">再逛一下</button>`;
    else if (cartAlarm) html = '<small>店員：商品都放回架上了嗎？</small><h3>確認沒有未結帳商品</h3><button data-a="clear">向店員確認，解除警報</button>';
    else html = '<small>店員</small><h3>購物車是空的，慢慢逛！</h3><button data-a="close">好的</button>';
    const modal = openModal(html);
    modal.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (!a && e.target !== modal) return;
        modal.remove();
        if (a === 'pay') payCart();
        if (a === 'clear') { setCartAlarm(false); saveCart(); }
    };
};
function payCart() {
    const total = cartTotal();
    const boxes = cart.filter(i => i.type === 'blind').reduce((n, i) => n + i.qty, 0);
    cart = [];
    setCartAlarm(false);
    saveCart();
    showExhibitInfo('結帳完成', 'D 區｜結帳櫃台', `收您 NT$ ${total}，謝謝光臨！`);
    if (boxes) window.openBlindBoxes(boxes);
}

// ---- 警報 ----
let sirenCtx = null, sirenOsc = null, sirenGain = null, sirenMuted = false;
function unlockSiren() {   // 瀏覽器規定：要先有一次點擊才能發出聲音
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx && !sirenCtx) sirenCtx = new Ctx();
        if (sirenCtx && sirenCtx.state === 'suspended') sirenCtx.resume();
    } catch (e) { /* 沒有聲音也照常運作 */ }
}
function siren(on) {
    if (on && !sirenMuted && sirenCtx && !sirenOsc) {
        sirenOsc = sirenCtx.createOscillator();
        sirenGain = sirenCtx.createGain();
        sirenOsc.type = 'square';
        sirenGain.gain.value = 0.04;
        sirenOsc.connect(sirenGain);
        sirenGain.connect(sirenCtx.destination);
        sirenOsc.start();
    } else if ((!on || sirenMuted) && sirenOsc) {
        sirenOsc.stop();
        sirenOsc = null;
    }
}
function setCartAlarm(on) {
    cartAlarm = on;
    const el = document.getElementById('cart-alarm');
    if (el) el.classList.toggle('on', on);
    siren(on);
}
function triggerAlarm() {
    if (cartAlarm || !cart.length) return;
    setCartAlarm(true);
    saveCart();
}

(function buildCartUI() {
    const add = (tag, id, html) => { const el = document.createElement(tag); el.id = id; el.innerHTML = html || ''; document.body.appendChild(el); return el; };
    const btn = add('button', 'cart-btn');
    const panel = add('div', 'cart-panel');
    add('div', 'cart-toast');
    const alarm = add('div', 'cart-alarm', `<div class="box"><strong>⚠ 有商品尚未結帳！</strong><p>請回 D 區櫃台找店員</p>
        <button data-a="go">帶我回櫃台</button><button data-a="mute">關閉聲音</button></div>`);
    btn.onclick = () => panel.classList.toggle('open');
    panel.onclick = e => {
        const k = e.target && e.target.dataset && e.target.dataset.remove;
        if (k !== undefined) window.removeFromCart(Number(k));
    };
    alarm.onclick = e => {
        const a = e.target && e.target.dataset && e.target.dataset.a;
        if (a === 'mute') { sirenMuted = !sirenMuted; e.target.textContent = sirenMuted ? '開啟聲音' : '關閉聲音'; unlockSiren(); siren(cartAlarm); }
        if (a === 'go') {
            const [cx, cz] = toWorld(CLERK_SPOT);
            if (visitor.on) Object.assign(visitor, { x: cx, z: cz, yaw: -Math.PI / 2, pitch: -0.12 });
            else { camera.position.set(cx - 2.5, 3.2, cz + 1.5); controls.target.set(cx + 1.4, 0.9, cz); controls.update(); }
        }
    };
    saveCart();
    if (cartAlarm) setCartAlarm(true);
})();

// 俯視模式下按「看別區牆面」也算離開 D 區
window.addEventListener('load', function guardViewJump() {   // focusWallView 在本檔之後才定義，載入完再包裝
    const jump = window.focusWallView;
    window.focusWallView = function (code) {
        if (!visitor.on && !String(code).startsWith('D')) triggerAlarm();
        return jump && jump.apply(this, arguments);
    };
});

onFrame((dt, timeSec) => {
    if (visitor.on) {
        const inside = isInDArea(visitor.x, visitor.z);
        if (cartWasInside && !inside) triggerAlarm();
        cartWasInside = inside;
    }
    if (cartAlarm && sirenOsc) sirenOsc.frequency.value = Math.floor(timeSec * 2.5) % 2 ? 880 : 660;
});
