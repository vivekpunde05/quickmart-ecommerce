<?php
/**
 * QuickMart - Products API (PHP Backend)
 * File: php/products_api.php
 *
 * A simple REST-style API endpoint that returns product data from the server.
 * In a real project, this would query a MySQL database.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// ===== SIMULATED DATABASE (would be MySQL in production) =====
$products = [
    ['id'=>1,  'name'=>'Fresh Apples',       'category'=>'groceries',   'price'=>120,  'old_price'=>150,  'rating'=>4.8, 'badge'=>'Fresh'],
    ['id'=>2,  'name'=>'Organic Milk',        'category'=>'groceries',   'price'=>65,   'old_price'=>75,   'rating'=>4.6, 'badge'=>'Organic'],
    ['id'=>3,  'name'=>'Basmati Rice 5kg',    'category'=>'groceries',   'price'=>380,  'old_price'=>420,  'rating'=>4.9, 'badge'=>'Best Seller'],
    ['id'=>4,  'name'=>'Wireless Earbuds',    'category'=>'electronics', 'price'=>1299, 'old_price'=>1799, 'rating'=>4.4, 'badge'=>'Hot'],
    ['id'=>5,  'name'=>'Bluetooth Speaker',   'category'=>'electronics', 'price'=>1899, 'old_price'=>2499, 'rating'=>4.7, 'badge'=>'Popular'],
    ['id'=>6,  'name'=>'Power Bank 20000mAh', 'category'=>'electronics', 'price'=>1099, 'old_price'=>1399, 'rating'=>4.8, 'badge'=>'Best Value'],
    ['id'=>7,  'name'=>'Cotton T-Shirt',      'category'=>'clothing',    'price'=>349,  'old_price'=>499,  'rating'=>4.4, 'badge'=>'New'],
    ['id'=>8,  'name'=>'Denim Jeans',         'category'=>'clothing',    'price'=>899,  'old_price'=>1299, 'rating'=>4.5, 'badge'=>'Sale'],
    ['id'=>9,  'name'=>'Non-Stick Pan',       'category'=>'home',        'price'=>799,  'old_price'=>999,  'rating'=>4.6, 'badge'=>'Best Seller'],
    ['id'=>10, 'name'=>'Dinner Set 12pcs',    'category'=>'home',        'price'=>1499, 'old_price'=>1999, 'rating'=>4.8, 'badge'=>'Popular'],
    ['id'=>11, 'name'=>'Moisturizer SPF50',   'category'=>'beauty',      'price'=>449,  'old_price'=>599,  'rating'=>4.7, 'badge'=>'Top Pick'],
    ['id'=>12, 'name'=>'Yoga Mat',            'category'=>'sports',      'price'=>699,  'old_price'=>999,  'rating'=>4.7, 'badge'=>'Popular'],
];

// ===== FILTER BY CATEGORY =====
$category = $_GET['category'] ?? 'all';
$search   = strtolower($_GET['search'] ?? '');
$sort     = $_GET['sort'] ?? 'default';

$result = array_filter($products, function($p) use ($category, $search) {
    $matchCat    = ($category === 'all') || ($p['category'] === $category);
    $matchSearch = empty($search) || str_contains(strtolower($p['name']), $search);
    return $matchCat && $matchSearch;
});

// ===== SORT =====
usort($result, function($a, $b) use ($sort) {
    if ($sort === 'price-low')  return $a['price'] - $b['price'];
    if ($sort === 'price-high') return $b['price'] - $a['price'];
    if ($sort === 'name')       return strcmp($a['name'], $b['name']);
    return 0;
});

// ===== RETURN JSON =====
echo json_encode([
    'success' => true,
    'count'   => count($result),
    'products'=> array_values($result)
]);
?>
