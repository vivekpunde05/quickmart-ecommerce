// ===== PRODUCTS PAGE JS =====

let maxPrice = 5000;
let currentCat = 'all';

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

function filterProducts() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const cat = document.getElementById('cat-filter').value;
  const sort = document.getElementById('sort-filter').value;

  let results = PRODUCTS.filter(p => {
    const matchCat = cat === 'all' || p.category === cat;
    const matchPrice = p.price <= maxPrice;
    const matchSearch = p.name.toLowerCase().includes(search) || p.category.includes(search);
    return matchCat && matchPrice && matchSearch;
  });

  // Sort
  if (sort === 'price-low') results.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') results.sort((a, b) => b.price - a.price);
  if (sort === 'name') results.sort((a, b) => a.name.localeCompare(b.name));

  const grid = document.getElementById('all-products-grid');
  const count = document.getElementById('result-count');
  count.textContent = `Showing ${results.length} product${results.length !== 1 ? 's' : ''}`;

  if (results.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:#6b7280">
      <span style="font-size:3rem">🔍</span>
      <h3 style="margin:1rem 0;font-family:var(--font-head)">No products found</h3>
      <p>Try adjusting your filters or search term.</p>
    </div>`;
  } else {
    grid.innerHTML = results.map(buildProductCard).join('');
  }
}

function updatePrice(val) {
  maxPrice = parseInt(val);
  document.getElementById('price-display').textContent = val;
  filterProducts();
}

function resetFilters() {
  document.getElementById('search-input').value = '';
  document.getElementById('cat-filter').value = 'all';
  document.getElementById('sort-filter').value = 'default';
  document.getElementById('price-range').value = 5000;
  maxPrice = 5000;
  document.getElementById('price-display').textContent = '5000';
  filterProducts();
}

// Check URL param for category
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    document.getElementById('cat-filter').value = cat;
  }
  filterProducts();
});
