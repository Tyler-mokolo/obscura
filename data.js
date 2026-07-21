// OBSCURA DATA - South African Underground Streetwear Marketplace
const BRANDS = [
  { id: 'bornfast', name: 'Born Fast', city: 'Johannesburg', desc: 'Speed-inspired streetwear born in the city of gold.', logo: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop' },
  { id: 'cptcollective', name: 'CPT Collective', city: 'Cape Town', desc: 'Coastal grit meets urban edge. Cape Town's finest underground label.', logo: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&h=200&fit=crop' },
  { id: 'durbanheat', name: 'Durban Heat', city: 'Durban', desc: 'Tropical street culture with raw Durban energy.', logo: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=200&h=200&fit=crop' },
  { id: 'townshipt', name: 'Township Threads', city: 'Soweto', desc: 'Heritage meets modern street. Authentic township narratives.', logo: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=200&h=200&fit=crop' },
  { id: 'joziunder', name: 'Jozi Underground', city: 'Johannesburg', desc: 'Deep cuts from the underground. Limited runs only.', logo: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop' },
  { id: 'kasistyle', name: 'Kasi Style', city: 'Tembisa', desc: 'Kasi flavour reimagined for the global stage.', logo: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=200&fit=crop' }
];

const PRODUCTS = [
  { id: 1, name: 'Velocity Hoodie', brand: 'bornfast', price: 899, category: 'hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a5?w=600&h=750&fit=crop', sizes: ['S','M','L','XL','XXL'], badge: 'Best Seller', rating: 4.8, reviews: 124 },
  { id: 2, name: 'Ghost Tee', brand: 'joziunder', price: 450, category: 'tees', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop', sizes: ['S','M','L','XL'], badge: 'New Drop', rating: 4.9, reviews: 89 },
  { id: 3, name: 'Table Mountain Cargo', brand: 'cptcollective', price: 1200, category: 'bottoms', image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&h=750&fit=crop', sizes: ['28','30','32','34','36'], badge: null, rating: 4.7, reviews: 56 },
  { id: 4, name: 'Heat Wave Cap', brand: 'durbanheat', price: 350, category: 'accessories', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=750&fit=crop', sizes: ['One Size'], badge: 'Limited', rating: 4.6, reviews: 203 },
  { id: 5, name: 'Soweto Legacy Jacket', brand: 'townshipt', price: 1850, category: 'outerwear', image: 'https://images.unsplash.com/photo-1551028919-ac66c5f801a9?w=600&h=750&fit=crop', sizes: ['S','M','L','XL','XXL'], badge: 'Premium', rating: 5.0, reviews: 42 },
  { id: 6, name: 'Kasi Drip Tee', brand: 'kasistyle', price: 399, category: 'tees', image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=750&fit=crop', sizes: ['S','M','L','XL'], badge: null, rating: 4.5, reviews: 78 },
  { id: 7, name: 'Night Runner Sneakers', brand: 'bornfast', price: 2200, category: 'footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop', sizes: ['6','7','8','9','10','11'], badge: 'Hot', rating: 4.9, reviews: 312 },
  { id: 8, name: 'Underground Vest', brand: 'joziunder', price: 650, category: 'outerwear', image: 'https://images.unsplash.com/photo-1504194921103-f8b80cadd5e4?w=600&h=750&fit=crop', sizes: ['S','M','L','XL'], badge: null, rating: 4.4, reviews: 34 },
  { id: 9, name: 'Atlantic Beanie', brand: 'cptcollective', price: 280, category: 'accessories', image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=750&fit=crop', sizes: ['One Size'], badge: null, rating: 4.7, reviews: 91 },
  { id: 10, name: 'Tropical Shorts', brand: 'durbanheat', price: 550, category: 'bottoms', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=750&fit=crop', sizes: ['S','M','L','XL'], badge: 'Summer', rating: 4.3, reviews: 67 },
  { id: 11, name: 'Heritage Hoodie', brand: 'townshipt', price: 950, category: 'hoodies', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=750&fit=crop', sizes: ['S','M','L','XL','XXL'], badge: null, rating: 4.8, reviews: 156 },
  { id: 12, name: 'Tembisa Tracksuit', brand: 'kasistyle', price: 1400, category: 'bottoms', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&h=750&fit=crop', sizes: ['S','M','L','XL'], badge: 'Set', rating: 4.6, reviews: 45 },
  { id: 13, name: 'Redline Tee', brand: 'bornfast', price: 420, category: 'tees', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop', sizes: ['S','M','L','XL','XXL'], badge: null, rating: 4.7, reviews: 198 },
  { id: 14, name: 'Shadow Bomber', brand: 'joziunder', price: 1600, category: 'outerwear', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=750&fit=crop', sizes: ['S','M','L','XL'], badge: 'Limited', rating: 4.8, reviews: 73 },
  { id: 15, name: 'Signal Backpack', brand: 'cptcollective', price: 780, category: 'accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop', sizes: ['One Size'], badge: null, rating: 4.5, reviews: 112 },
  { id: 16, name: 'Wave Runners', brand: 'durbanheat', price: 1950, category: 'footwear', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=750&fit=crop', sizes: ['6','7','8','9','10','11'], badge: 'New', rating: 4.7, reviews: 88 }
];

const CATEGORIES = [
  { id: 'all', name: 'All', icon: 'fa-border-all' },
  { id: 'tees', name: 'T-Shirts', icon: 'fa-shirt' },
  { id: 'hoodies', name: 'Hoodies', icon: 'fa-fire' },
  { id: 'outerwear', name: 'Outerwear', icon: 'fa-vest' },
  { id: 'bottoms', name: 'Bottoms', icon: 'fa-layer-group' },
  { id: 'footwear', name: 'Footwear', icon: 'fa-shoe-prints' },
  { id: 'accessories', name: 'Accessories', icon: 'fa-hat-cowboy' }
];

function getBrand(id) { return BRANDS.find(b => b.id === id); }
function getProduct(id) { return PRODUCTS.find(p => p.id == id); }
function getProductsByBrand(brandId) { return PRODUCTS.filter(p => p.brand === brandId); }
function getProductsByCategory(cat) { return cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === cat); }
