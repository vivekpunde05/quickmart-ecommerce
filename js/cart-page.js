// ===== CART PAGE JS =====

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

function renderCart() {
  const cart = getCart();
  const container = document.getElementById('cart-items-container');
  const emptyMsg = document.getElementById('empty-cart');
  const summary = document.getElementById('cart-summary');

  if (cart.length === 0) {
    container.innerHTML = '';
    emptyMsg.style.display = 'block';
    summary.style.display = 'none';
    return;
  }

  emptyMsg.style.display = 'none';
  summary.style.display = 'block';

  container.innerHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div>
        <p class="cart-item-cat">${item.category}</p>
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-price">₹${item.price} × ${item.qty} = <strong>₹${item.price * item.qty}</strong></p>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');

  updateSummary();
}

function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeItem(id); return; }
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}

function updateSummary() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.round(subtotal * 0.1);
  const delivery = 49;
  const total = subtotal - discount + delivery;

  document.getElementById('subtotal').textContent = '₹' + subtotal;
  document.getElementById('discount').textContent = '-₹' + discount;
  document.getElementById('total').textContent = '₹' + total;
}

function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const msg = document.getElementById('coupon-msg');
  const valid = ['SAVE10', 'QUICKMART', 'FIRST50'];
  if (valid.includes(code)) {
    msg.style.color = '#2e7d32';
    msg.textContent = '✅ Coupon applied! Extra 10% off added.';
  } else {
    msg.style.color = '#ef4444';
    msg.textContent = '❌ Invalid coupon code.';
  }
}

function checkout() {
  const cart = getCart();
  if (cart.length === 0) return;
  document.getElementById('checkout-modal').style.display = 'flex';
  localStorage.removeItem('qm_cart');
}

function closeModal() {
  document.getElementById('checkout-modal').style.display = 'none';
  window.location.href = 'products.html';
}

document.addEventListener('DOMContentLoaded', renderCart);
