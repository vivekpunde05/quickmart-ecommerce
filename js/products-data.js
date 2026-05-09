// ===== PRODUCTS DATABASE =====
const PRODUCTS = [
  // GROCERIES
  { id: 1, name: "Fresh Apples", emoji: "🍎", category: "groceries", price: 120, oldPrice: 150, rating: 4.8, badge: "Fresh", reviews: 245 },
  { id: 2, name: "Organic Milk", emoji: "🥛", category: "groceries", price: 65, oldPrice: 75, rating: 4.6, badge: "Organic", reviews: 189 },
  { id: 3, name: "Brown Bread", emoji: "🍞", category: "groceries", price: 45, oldPrice: 55, rating: 4.5, badge: null, reviews: 312 },
  { id: 4, name: "Basmati Rice 5kg", emoji: "🍚", category: "groceries", price: 380, oldPrice: 420, rating: 4.9, badge: "Best Seller", reviews: 520 },
  { id: 5, name: "Desi Eggs (12)", emoji: "🥚", category: "groceries", price: 90, oldPrice: 110, rating: 4.7, badge: "Farm Fresh", reviews: 200 },
  { id: 6, name: "Olive Oil 500ml", emoji: "🫒", category: "groceries", price: 480, oldPrice: 550, rating: 4.5, badge: "Sale", reviews: 98 },

  // ELECTRONICS
  { id: 7, name: "Wireless Earbuds", emoji: "🎧", category: "electronics", price: 1299, oldPrice: 1799, rating: 4.4, badge: "Hot", reviews: 890 },
  { id: 8, name: "Smartphone Stand", emoji: "📱", category: "electronics", price: 299, oldPrice: 399, rating: 4.3, badge: null, reviews: 156 },
  { id: 9, name: "USB-C Charger", emoji: "🔌", category: "electronics", price: 499, oldPrice: 699, rating: 4.6, badge: "Sale", reviews: 440 },
  { id: 10, name: "Bluetooth Speaker", emoji: "🔊", category: "electronics", price: 1899, oldPrice: 2499, rating: 4.7, badge: "Popular", reviews: 670 },
  { id: 11, name: "Smart Watch", emoji: "⌚", category: "electronics", price: 3499, oldPrice: 4200, rating: 4.5, badge: null, reviews: 320 },
  { id: 12, name: "Power Bank 20000mAh", emoji: "🔋", category: "electronics", price: 1099, oldPrice: 1399, rating: 4.8, badge: "Best Value", reviews: 750 },

  // CLOTHING
  { id: 13, name: "Cotton T-Shirt", emoji: "👕", category: "clothing", price: 349, oldPrice: 499, rating: 4.4, badge: "New", reviews: 234 },
  { id: 14, name: "Denim Jeans", emoji: "👖", category: "clothing", price: 899, oldPrice: 1299, rating: 4.5, badge: "Sale", reviews: 186 },
  { id: 15, name: "Sneakers", emoji: "👟", category: "clothing", price: 1499, oldPrice: 1999, rating: 4.6, badge: null, reviews: 290 },
  { id: 16, name: "Winter Jacket", emoji: "🧥", category: "clothing", price: 1999, oldPrice: 2799, rating: 4.7, badge: "Hot", reviews: 145 },

  // HOME & KITCHEN
  { id: 17, name: "Non-Stick Pan", emoji: "🍳", category: "home", price: 799, oldPrice: 999, rating: 4.6, badge: "Best Seller", reviews: 430 },
  { id: 18, name: "Coffee Mug", emoji: "☕", category: "home", price: 199, oldPrice: 249, rating: 4.4, badge: null, reviews: 678 },
  { id: 19, name: "Chopping Board", emoji: "🔪", category: "home", price: 349, oldPrice: 449, rating: 4.3, badge: null, reviews: 234 },
  { id: 20, name: "Dinner Set 12pcs", emoji: "🍽️", category: "home", price: 1499, oldPrice: 1999, rating: 4.8, badge: "Popular", reviews: 189 },

  // BEAUTY
  { id: 21, name: "Moisturizer SPF50", emoji: "🧴", category: "beauty", price: 449, oldPrice: 599, rating: 4.7, badge: "Top Pick", reviews: 560 },
  { id: 22, name: "Lipstick Set", emoji: "💄", category: "beauty", price: 599, oldPrice: 799, rating: 4.5, badge: "New", reviews: 345 },
  { id: 23, name: "Hair Serum", emoji: "💆", category: "beauty", price: 299, oldPrice: 399, rating: 4.4, badge: null, reviews: 280 },

  // SPORTS
  { id: 24, name: "Yoga Mat", emoji: "🧘", category: "sports", price: 699, oldPrice: 999, rating: 4.7, badge: "Popular", reviews: 460 },
  { id: 25, name: "Dumbbell Set", emoji: "🏋️", category: "sports", price: 1299, oldPrice: 1699, rating: 4.8, badge: "Best Value", reviews: 310 },
  { id: 26, name: "Water Bottle 1L", emoji: "🍶", category: "sports", price: 349, oldPrice: 449, rating: 4.5, badge: null, reviews: 590 },
];

// Build a product card HTML string
function buildProductCard(product) {
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return `
    <div class="product-card" data-id="${product.id}">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      <div class="product-emoji">${product.emoji}</div>
      <div class="product-info">
        <p class="product-cat">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <div>
          <span class="product-price">₹${product.price}</span>
          ${product.oldPrice ? `<span class="product-old-price">₹${product.oldPrice}</span>` : ''}
        </div>
        <div class="product-rating">${'★'.repeat(Math.round(product.rating))}${'☆'.repeat(5 - Math.round(product.rating))} (${product.reviews})</div>
        <button class="add-to-cart" onclick="addToCart(${product.id})">
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `;
}
