// OBSCURA MAIN JS - Cart, Favorites, UI, API Integration

// ================= STORAGE =================
function getCart() {
  return JSON.parse(localStorage.getItem('obscura_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('obscura_cart', JSON.stringify(cart));
  updateCartCount();
  renderCartItems();
}

function getFavorites() {
  return JSON.parse(localStorage.getItem('obscura_favorites') || '[]');
}

function saveFavorites(favs) {
  localStorage.setItem('obscura_favorites', JSON.stringify(favs));
  updateFavCount();
}

// ================= CART =================
function addToCart(productId, size, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id == productId && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, size, qty });
  }
  saveCart(cart);
  showToast('Added to cart', 'success');
  openCart();
}

function removeFromCart(productId, size) {
  let cart = getCart();
  cart = cart.filter(item => !(item.id == productId && item.size === size));
  saveCart(cart);
}

function updateCartQty(productId, size, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id == productId && i.size === size);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productId, size);
      return;
    }
  }
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem('obscura_cart');
  updateCartCount();
  renderCartItems();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const p = getProduct(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// ================= FAVORITES =================
function toggleFavorite(productId) {
  let favs = getFavorites();
  const idx = favs.indexOf(parseInt(productId));
  if (idx > -1) {
    favs.splice(idx, 1);
    saveFavorites(favs);
    showToast('Removed from favorites', 'success');
    return false;
  } else {
    favs.push(parseInt(productId));
    saveFavorites(favs);
    showToast('Added to favorites', 'success');
    return true;
  }
}

function isFavorited(productId) {
  return getFavorites().includes(parseInt(productId));
}

// ================= UI UPDATES =================
function updateCartCount() {
  const badges = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

function updateFavCount() {
  const badges = document.querySelectorAll('.fav-count');
  const count = getFavorites().length;
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'flex' : 'none';
  });
}

function renderCartItems() {
  const container = document.getElementById('cart-items-container');
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Your cart is empty</p>
        <a href="shop.html" class="btn btn-outline" style="margin-top:1rem">Start Shopping</a>
      </div>`;
    updateCartSummary(0);
    return;
  }

  let html = '';
  let total = 0;
  cart.forEach(item => {
    const p = getProduct(item.id);
    if (!p) return;
    const subtotal = p.price * item.qty;
    total += subtotal;
    const img = p.images && p.images[0] ? p.images[0] : '';
    html += `
      <div class="cart-item">
        <img src="${img}" alt="${p.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-meta">${p.brand_name} / Size: ${item.size}</div>
          <div class="cart-item-actions">
            <button class="qty-btn" onclick="updateCartQty(${item.id}, '${item.size}', -1)">-</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${item.id}, '${item.size}', 1)">+</button>
            <span class="cart-item-price">R${subtotal}</span>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}')">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>`;
  });

  container.innerHTML = html;
  updateCartSummary(total);
}

function updateCartSummary(total) {
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  const shipping = total >= 1000 ? 0 : 100;
  if (subtotalEl) subtotalEl.textContent = 'R' + total;
  if (totalEl) totalEl.textContent = 'R' + (total + shipping);

  const checkoutSub = document.getElementById('checkout-subtotal');
  const checkoutShip = document.getElementById('checkout-shipping');
  const checkoutTotal = document.getElementById('checkout-total');
  if (checkoutSub) checkoutSub.textContent = 'R' + total;
  if (checkoutShip) checkoutShip.textContent = shipping === 0 ? 'FREE' : 'R' + shipping;
  if (checkoutTotal) checkoutTotal.textContent = 'R' + (total + shipping);
}

// ================= MOBILE MENU & CART =================
function openCart() {
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.getElementById('cart-backdrop')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.getElementById('cart-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
}

function openMobileMenu() {
  document.getElementById('mobile-menu')?.classList.add('open');
  document.getElementById('mobile-backdrop')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  document.getElementById('mobile-menu')?.classList.remove('open');
  document.getElementById('mobile-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ================= TOAST =================
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ================= NAVBAR SCROLL =================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ================= PRODUCT RENDERING =================
function renderProductCard(p) {
  const img = p.images && p.images[0] ? p.images[0] : '';
  const fav = isFavorited(p.id);
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <img src="${img}" alt="${p.name}" class="product-img" loading="lazy">
        <div class="product-actions">
          <button class="product-action-btn ${fav ? 'favorited' : ''}" onclick="event.stopPropagation(); toggleFavCard(this, ${p.id})">
            <i class="fa-${fav ? 'solid' : 'regular'} fa-heart"></i>
          </button>
          <a href="product.html?id=${p.id}" class="product-action-btn">View</a>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand_name}</div>
        <div class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></div>
        <div class="product-price">R${p.price}</div>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <span>${p.rating}</span>
          <span>(${p.reviews})</span>
        </div>
      </div>
    </div>`;
}

function toggleFavCard(btn, productId) {
  const isFav = toggleFavorite(productId);
  btn.classList.toggle('favorited', isFav);
  const icon = btn.querySelector('i');
  icon.className = isFav ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
}

// ================= SHOP PAGE =================
function initShopPage() {
  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  const searchInput = document.getElementById('shop-search');
  const pills = document.querySelectorAll('.category-pill');
  let currentCategory = 'all';
  let searchQuery = '';

  function render() {
    let filtered = getProductsByCategory(currentCategory);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        (p.brand_name && p.brand_name.toLowerCase().includes(q))
      );
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--gray)">
        <i class="fa-solid fa-search" style="font-size:3rem;margin-bottom:1rem;opacity:.3"></i>
        <p>No products found</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map(renderProductCard).join('');
  }

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.dataset.category;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });
  }

  render();
}

// ================= PRODUCT PAGE =================
async function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) return;

  const data = await fetchProductDetail(id);
  if (!data || !data.product) {
    document.querySelector('.product-detail')?.insertAdjacentHTML('afterbegin', 
      '<div style="text-align:center;padding:4rem;"><h2>Product not found</h2></div>');
    return;
  }

  const p = data.product;
  const images = p.images || [];

  // Populate product detail
  const img = document.getElementById('pd-img');
  if (img && images[0]) img.src = images[0];

  const name = document.getElementById('pd-name');
  if (name) name.textContent = p.name;

  const brandEl = document.getElementById('pd-brand');
  if (brandEl) brandEl.textContent = p.brand_name;

  const price = document.getElementById('pd-price');
  if (price) price.textContent = 'R' + p.price;

  const desc = document.getElementById('pd-desc');
  if (desc) desc.textContent = p.description || 'Premium quality streetwear piece crafted for the underground culture. Designed and produced by local South African creators. Limited quantities available.';

  const sizes = document.getElementById('pd-sizes');
  if (sizes && p.sizes) {
    const sizeArr = Array.isArray(p.sizes) ? p.sizes : p.sizes.split(',');
    sizes.innerHTML = sizeArr.map((s, i) => 
      `<button class="size-option ${i===0?'selected':''}" onclick="selectSize(this, '${s.trim()}')">${s.trim()}</button>`
    ).join('');
  }

  // Multi-image gallery
  const gallery = document.getElementById('pd-gallery');
  if (gallery && images.length > 1) {
    gallery.innerHTML = images.map((img, i) => `
      <button class="gallery-thumb ${i===0?'active':''}" onclick="swapMainImage('${img}', this)">
        <img src="${img}" alt="">
      </button>
    `).join('');
    gallery.style.display = 'flex';
  }

  // Favorite button
  const favBtn = document.getElementById('pd-fav-btn');
  if (favBtn) {
    const isFav = isFavorited(p.id);
    favBtn.innerHTML = `<i class="fa-${isFav?'solid':'regular'} fa-heart"></i> ${isFav?'Saved':'Add to Favorites'}`;
    favBtn.classList.toggle('favorited', isFav);
    favBtn.onclick = () => {
      const nowFav = toggleFavorite(p.id);
      favBtn.innerHTML = `<i class="fa-${nowFav?'solid':'regular'} fa-heart"></i> ${nowFav?'Saved':'Add to Favorites'}`;
      favBtn.classList.toggle('favorited', nowFav);
    };
  }

  // Add to cart
  const addBtn = document.getElementById('pd-add-cart');
  if (addBtn) {
    addBtn.onclick = () => {
      const selected = document.querySelector('.size-option.selected');
      const size = selected ? selected.textContent : (p.sizes[0] || 'M');
      addToCart(p.id, size);
    };
  }

  // Related products
  const related = document.getElementById('related-products');
  if (related && data.related) {
    if (data.related.length === 0) {
      related.closest('.section')?.style.setProperty('display', 'none');
    } else {
      related.innerHTML = data.related.map(r => {
        const img = r.image || (r.images && r.images[0]) || '';
        const fav = isFavorited(r.id);
        return `
          <div class="product-card" data-id="${r.id}">
            <div class="product-img-wrap">
              ${r.badge ? `<span class="product-badge">${r.badge}</span>` : ''}
              <img src="${img}" alt="${r.name}" class="product-img" loading="lazy">
              <div class="product-actions">
                <button class="product-action-btn ${fav ? 'favorited' : ''}" onclick="event.stopPropagation(); toggleFavCard(this, ${r.id})">
                  <i class="fa-${fav ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <a href="product.html?id=${r.id}" class="product-action-btn">View</a>
              </div>
            </div>
            <div class="product-info">
              <div class="product-brand">${r.brand_name}</div>
              <div class="product-name"><a href="product.html?id=${r.id}">${r.name}</a></div>
              <div class="product-price">R${r.price}</div>
            </div>
          </div>`;
      }).join('');
    }
  }
}

let selectedSize = '';
function selectSize(btn, size) {
  document.querySelectorAll('.size-option').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedSize = size;
}

function swapMainImage(src, thumb) {
  const mainImg = document.getElementById('pd-img');
  if (mainImg) {
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = '1';
    }, 200);
  }
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

// ================= FAVORITES PAGE =================
function initFavoritesPage() {
  const grid = document.getElementById('favorites-grid');
  if (!grid) return;

  const favs = getFavorites();
  if (favs.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:4rem;">
        <i class="fa-regular fa-heart" style="font-size:3rem;margin-bottom:1rem;color:var(--gray)"></i>
        <p style="color:var(--gray);margin-bottom:1.5rem;">No favorites yet. Start exploring and save what you love.</p>
        <a href="shop.html" class="btn btn-primary" style="width:auto;display:inline-flex">Explore Shop</a>
      </div>`;
    return;
  }

  const favProducts = favs.map(id => getProduct(id)).filter(Boolean);
  grid.innerHTML = favProducts.map(renderProductCard).join('');
}

// ================= CART PAGE =================
function initCartPage() {
  const container = document.getElementById('cart-page-items');
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:4rem;">
        <i class="fa-solid fa-bag-shopping" style="font-size:3rem;margin-bottom:1rem;color:var(--gray)"></i>
        <p style="color:var(--gray);margin-bottom:1.5rem;">Your cart is empty</p>
        <a href="shop.html" class="btn btn-primary" style="width:auto;display:inline-flex">Continue Shopping</a>
      </div>`;
    document.getElementById('cart-summary')?.style.setProperty('display', 'none');
    return;
  }

  let html = '';
  let total = 0;
  cart.forEach(item => {
    const p = getProduct(item.id);
    if (!p) return;
    const subtotal = p.price * item.qty;
    total += subtotal;
    const img = p.images && p.images[0] ? p.images[0] : '';
    html += `
      <div class="cart-item" style="padding:1.5rem 0;">
        <img src="${img}" alt="${p.name}" class="cart-item-img" style="width:100px;height:120px;">
        <div class="cart-item-info" style="flex:1;">
          <div style="display:flex;justify-content:space-between;align-items:start;">
            <div>
              <div class="cart-item-name" style="font-size:1.1rem;">${p.name}</div>
              <div class="cart-item-meta">${p.brand_name}</div>
              <div class="cart-item-meta">Size: ${item.size}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}');initCartPage();">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem;">
            <div class="cart-item-actions">
              <button class="qty-btn" onclick="updateCartQty(${item.id}, '${item.size}', -1);initCartPage();">-</button>
              <span class="cart-item-qty">${item.qty}</span>
              <button class="qty-btn" onclick="updateCartQty(${item.id}, '${item.size}', 1);initCartPage();">+</button>
            </div>
            <span class="cart-item-price" style="font-size:1.2rem;">R${subtotal}</span>
          </div>
        </div>
      </div>`;
  });

  container.innerHTML = html;

  const shipping = total >= 1000 ? 0 : 100;
  const subEl = document.getElementById('page-subtotal');
  const shipEl = document.getElementById('page-shipping');
  const totEl = document.getElementById('page-total');
  if (subEl) subEl.textContent = 'R' + total;
  if (shipEl) shipEl.textContent = shipping === 0 ? 'FREE' : 'R' + shipping;
  if (totEl) totEl.textContent = 'R' + (total + shipping);
}

// ================= CHECKOUT PAGE =================
// AFTER (fixed):
function initCheckoutPage() {
  // Only run checkout logic if we're actually on the checkout page
  if (!document.querySelector('.checkout-page') && !document.getElementById('checkout-form')) {
    return;  // ← Exit early on index.html, shop.html, etc.
  }
  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const total = getCartTotal();
  const shipping = total >= 1000 ? 0 : 100;

  const subEl = document.getElementById('checkout-subtotal');
  const shipEl = document.getElementById('checkout-shipping');
  const totEl = document.getElementById('checkout-total');
  if (subEl) subEl.textContent = 'R' + total;
  if (shipEl) shipEl.textContent = shipping === 0 ? 'FREE' : 'R' + shipping;
  if (totEl) totEl.textContent = 'R' + (total + shipping);

  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });

  const form = document.getElementById('checkout-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Order placed successfully! Thank you for shopping with Obscura.', 'success');
      clearCart();
      setTimeout(() => window.location.href = 'index.html', 2000);
    });
  }
}

// ================= BRANDS PAGE =================
function initBrandsPage() {
  const grid = document.getElementById('brands-grid');
  if (!grid) return;

  const brands = getAllBrands();
  grid.innerHTML = brands.map(b => `
    <a href="shop.html?brand=${b.id}" class="brand-card">
      <div class="brand-card-img-wrap">
        <img src="${b.logo_url}" alt="${b.name}" class="brand-card-img">
      </div>
      <div class="brand-card-info">
        <div class="brand-card-name">${b.name}</div>
        <div class="brand-card-city">${b.city}</div>
        <div class="brand-card-desc">${b.description}</div>
        <div style="color: var(--red); font-size: 0.75rem; margin-top: 0.75rem; font-weight: 600;">${b.product_count || 0} Products</div>
      </div>
    </a>
  `).join('');
}

// ================= HOME PAGE - FEATURED BRANDS + TRENDING =================
function initHomePage() {
  // Featured brands (you control these)
  const brandsGrid = document.getElementById('home-brands');
  if (brandsGrid) {
    const brands = getFeaturedBrands();
    brandsGrid.innerHTML = brands.map(b => `
      <a href="shop.html?brand=${b.id}" class="brand-card">
        <div class="brand-card-img-wrap">
          <img src="${b.logo_url}" alt="${b.name}" class="brand-card-img">
        </div>
        <div class="brand-card-info">
          <div class="brand-card-name">${b.name}</div>
          <div class="brand-card-city">${b.city}</div>
          <div class="brand-card-desc">${b.description}</div>
        </div>
      </a>
    `).join('');
  }

  // Trending Now (paid + organic)
  const trendingGrid = document.getElementById('home-products');
  if (trendingGrid) {
    const trending = getTrending();
    trendingGrid.innerHTML = trending.map(p => {
      const img = p.images && p.images[0] ? p.images[0] : '';
      const fav = isFavorited(p.id);
      const paidBadge = p.is_paid ? '<span class="product-badge" style="background:gold;color:var(--black);">FEATURED</span>' : '';
      return `
        <div class="product-card" data-id="${p.id}">
          <div class="product-img-wrap">
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            ${paidBadge}
            <img src="${img}" alt="${p.name}" class="product-img" loading="lazy">
            <div class="product-actions">
              <button class="product-action-btn ${fav ? 'favorited' : ''}" onclick="event.stopPropagation(); toggleFavCard(this, ${p.id})">
                <i class="fa-${fav ? 'solid' : 'regular'} fa-heart"></i>
              </button>
              <a href="product.html?id=${p.id}" class="product-action-btn">View</a>
            </div>
          </div>
          <div class="product-info">
            <div class="product-brand">${p.brand_name}</div>
            <div class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></div>
            <div class="product-price">R${p.price}</div>
            <div class="product-rating">
              <i class="fa-solid fa-star"></i>
              <span>${p.rating}</span>
              <span>(${p.reviews})</span>
            </div>
          </div>
        </div>`;
    }).join('');
  }
}

// ================= INIT =================
document.addEventListener('DOMContentLoaded', async () => {
  await loadAllData();

  initNavbar();
  updateCartCount();
  updateFavCount();
  renderCartItems();
  initShopPage();
  initProductPage();
  initFavoritesPage();
  initCartPage();
  initCheckoutPage();
  initBrandsPage();
  initHomePage();

  document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);
  document.getElementById('mobile-backdrop')?.addEventListener('click', closeMobileMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); closeMobileMenu(); }
  });
});
