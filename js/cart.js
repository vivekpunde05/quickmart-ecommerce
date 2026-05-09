// ===== CART MANAGEMENT =====

function getCart() {
  try { return JSON.parse(localStorage.getItem('qm_cart')) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('qm_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'inline-flex' : 'none';
  });
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, emoji: product.emoji, category: product.category, price: product.price, qty: 1 });
  }

  saveCart(cart);

  // Button feedback
  const btn = document.querySelector(`.product-card[data-id="${productId}"] .add-to-cart`);
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    btn.classList.add('added');
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('added'); }, 1500);
  }

  showToast(`${product.emoji} ${product.name} added to cart!`);
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; background:#2e7d32; color:white;
    padding:12px 20px; border-radius:12px; font-weight:600; font-size:0.9rem;
    box-shadow:0 8px 24px rgba(0,0,0,0.2); z-index:9999;
    animation: slideUp 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

// Init badge on page load
document.addEventListener('DOMContentLoaded', updateCartBadge);
