// Static sample data for UI display only.
// Replace with data from the Laravel API when integrating.

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const categories = [
  { id: 1, name: 'Audio', slug: 'audio', description: 'Headphones and sound gear', image: img('photo-1505740420928-5e560c06d30e') },
  { id: 2, name: 'Wearables', slug: 'wearables', description: 'Watches and smart wearables', image: img('photo-1523275335684-37898b6baf30') },
  { id: 3, name: 'Footwear', slug: 'footwear', description: 'Sneakers for every day', image: img('photo-1542291026-7eec264c27ff') },
  { id: 4, name: 'Accessories', slug: 'accessories', description: 'Bags, eyewear and more', image: img('photo-1553062407-98eeb64c6a62') },
  { id: 5, name: 'Home', slug: 'home', description: 'Comfort for your space', image: img('photo-1555041469-a586c61ea9bc') },
  { id: 6, name: 'Tech', slug: 'tech', description: 'Laptops and cameras', image: img('photo-1517336714731-489689fd1ca8') },
];

export const products = [
  {
    id: 1, name: 'Aurora Wireless Headphones', price: 149, comparePrice: 189, stock: 24,
    categoryIds: [1, 6], featured: true, rating: 4.8, reviews: 214,
    image: img('photo-1505740420928-5e560c06d30e'),
    description: 'Over-ear wireless headphones with active noise cancelling, 40-hour battery life and soft memory-foam cushions for all-day listening.',
  },
  {
    id: 2, name: 'Classic Minimal Watch', price: 129, stock: 12,
    categoryIds: [2], featured: true, rating: 4.6, reviews: 98,
    image: img('photo-1523275335684-37898b6baf30'),
    description: 'A clean, timeless watch with a stainless steel case, sapphire-coated glass and a genuine leather strap.',
  },
  {
    id: 3, name: 'Velocity Running Sneakers', price: 99, comparePrice: 120, stock: 3,
    categoryIds: [3], featured: true, rating: 4.7, reviews: 342,
    image: img('photo-1542291026-7eec264c27ff'),
    description: 'Lightweight running sneakers with a responsive foam sole and breathable mesh upper.',
  },
  {
    id: 4, name: 'Instant Film Camera', price: 89, stock: 0,
    categoryIds: [6], featured: false, rating: 4.4, reviews: 61,
    image: img('photo-1526170375885-4d8ecf77b99f'),
    description: 'Capture moments and print them instantly. Built-in flash, selfie mirror and easy point-and-shoot controls.',
  },
  {
    id: 5, name: 'Horizon Sunglasses', price: 59, stock: 40,
    categoryIds: [4], featured: true, rating: 4.5, reviews: 77,
    image: img('photo-1572635196237-14b3f281503f'),
    description: 'Polarized lenses with UV400 protection in a lightweight acetate frame.',
  },
  {
    id: 6, name: 'Pulse Smartwatch', price: 199, comparePrice: 249, stock: 15,
    categoryIds: [2, 6], featured: true, rating: 4.6, reviews: 156,
    image: img('photo-1546868871-7041f2a55e12'),
    description: 'Track workouts, sleep and heart rate. Water resistant up to 50m with a 7-day battery.',
  },
  {
    id: 7, name: 'Studio Laptop 14"', price: 1199, stock: 7,
    categoryIds: [6], featured: true, rating: 4.9, reviews: 48,
    image: img('photo-1517336714731-489689fd1ca8'),
    description: 'A thin and powerful 14-inch laptop with a brilliant display, all-day battery and a silent fanless design.',
  },
  {
    id: 8, name: 'Bass Pro Headphones', price: 119, stock: 18,
    categoryIds: [1], featured: true, rating: 4.3, reviews: 129,
    image: img('photo-1583394838336-acd977736f90'),
    description: 'Deep, punchy bass with a foldable design and a detachable cable for wired listening.',
  },
  {
    id: 9, name: 'Daily Care Skincare Set', price: 45, stock: 60,
    categoryIds: [4], featured: false, rating: 4.7, reviews: 203,
    image: img('photo-1556228578-8c89e6adf883'),
    description: 'A gentle three-step routine: cleanser, serum and moisturizer, made with natural ingredients.',
  },
  {
    id: 10, name: 'Urban Commuter Backpack', price: 79, stock: 22,
    categoryIds: [4], featured: true, rating: 4.8, reviews: 187,
    image: img('photo-1553062407-98eeb64c6a62'),
    description: 'Water-resistant backpack with a padded laptop sleeve, hidden pockets and comfortable straps.',
  },
  {
    id: 11, name: 'Lounge Fabric Sofa', price: 649, stock: 4,
    categoryIds: [5], featured: false, rating: 4.5, reviews: 34,
    image: img('photo-1555041469-a586c61ea9bc'),
    description: 'A modern three-seater sofa with deep cushions and durable, easy-clean fabric.',
  },
  {
    id: 12, name: 'Accent Armchair', price: 289, stock: 9,
    categoryIds: [5], featured: false, rating: 4.4, reviews: 29,
    image: img('photo-1586023492125-27b2c045efd7'),
    description: 'A cozy accent chair that brings warmth and style to any living room or reading corner.',
  },
];

export const getProduct = (id) => products.find((p) => p.id === Number(id));
export const getCategory = (id) => categories.find((c) => c.id === Number(id));
export const productsInCategory = (categoryId) =>
  products.filter((p) => p.categoryIds.includes(Number(categoryId)));
