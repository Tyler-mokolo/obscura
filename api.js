// OBSCURA API CLIENT - Fetches live data from PHP backend
const API_BASE = 'php/api/';

let cachedProducts = [];
let cachedBrands = [];
let cachedTrending = [];
let cachedFeaturedBrands = [];
let dataLoaded = false;

async function loadAllData() {
  if (dataLoaded) return;
  try {
    const [productsRes, brandsRes, trendingRes, featBrandsRes] = await Promise.all([
      fetch(API_BASE + 'products.php'),
      fetch(API_BASE + 'brands.php'),
      fetch(API_BASE + 'trending.php'),
      fetch(API_BASE + 'featured-brands.php')
    ]);
    const productsData = await productsRes.json();
    const brandsData = await brandsRes.json();
    const trendingData = await trendingRes.json();
    const featBrandsData = await featBrandsRes.json();

    cachedProducts = productsData.products || [];
    cachedBrands = brandsData.brands || [];
    cachedTrending = trendingData.trending || [];
    cachedFeaturedBrands = featBrandsData.brands || [];
    dataLoaded = true;
  } catch (e) {
    console.error('Failed to load data:', e);
  }
}

function getAllProducts() { return cachedProducts; }
function getAllBrands() { return cachedBrands; }
function getTrending() { return cachedTrending; }
function getFeaturedBrands() { return cachedFeaturedBrands; }

function getBrand(id) {
  return cachedBrands.find(b => b.id == id || b.slug === id);
}

function getProduct(id) {
  return cachedProducts.find(p => p.id == id);
}

function getProductsByBrand(brandId) {
  return cachedProducts.filter(p => p.brand_id == brandId || p.brand_slug === brandId);
}

function getProductsByCategory(cat) {
  return cat === 'all' ? cachedProducts : cachedProducts.filter(p => p.category === cat);
}

async function fetchProductDetail(id) {
  try {
    const res = await fetch(API_BASE + 'product.php?id=' + id);
    return await res.json();
  } catch (e) {
    console.error(e);
    return null;
  }
}

async function fetchBrandDetail(slug) {
  try {
    const res = await fetch(API_BASE + 'brand.php?slug=' + slug);
    return await res.json();
  } catch (e) {
    console.error(e);
    return null;
  }
}
