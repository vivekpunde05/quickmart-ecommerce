// ===== HOME PAGE JS =====

// Load featured products (first 8)
document.addEventListener('DOMContentLoaded', () => {
  const featured = PRODUCTS.slice(0, 8);
  const grid = document.getElementById('featured-grid');
  if (grid) grid.innerHTML = featured.map(buildProductCard).join('');
});

// Mobile nav toggle
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.cat-card, .product-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
});
