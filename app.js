// Product Data
const products = [
  {
    id: 1,
    name: 'Bodo Dokhona Set',
    price: 3499,
    category: 'saree',
    image: 'Bodos-Dokhona-Set-18-1600x1600.webp',
    description: 'Traditional Bodo tribal attire with intricate patterns',
    inStock: true,
    tags: ['handwoven', 'tribal']
  },
  {
    id: 2,
    name: 'Naga Scarf',
    price: 1299,
    category: 'accessory',
    image: 'Naga-Scarf-MultiFaced_-Mao-Tribe-600x800.jpeg',
    description: 'Vibrant Naga tribal scarf',
    inStock: true,
    tags: ['handwoven', 'tribal']
  },
  {
    id: 3,
    name: 'Tribal Shawl',
    price: 2499,
    category: 'stole',
    image: 'images.jpeg',
    description: 'Handwoven tribal shawl',
    inStock: true,
    tags: ['handmade', 'tribal']
  },
  {
    id: 4,
    name: 'Traditional Dress',
    price: 2799,
    category: 'dress',
    image: 'po3gt_512.webp',
    description: 'Elegant tribal dress',
    inStock: true,
    tags: ['handmade', 'tribal']
  }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();
  setupEventListeners();
});

// Render products
function renderProducts() {
  const container = document.querySelector('#products .row');
  container.innerHTML = products.map(product => `
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="card product-card h-100 border-0 shadow">
        <div class="position-relative">
          <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 250px; object-fit: cover;">
          <div class="position-absolute top-0 start-0 p-2">
            ${product.category === 'saree' ? '<span class="badge bg-tribal-orange">New</span>' : ''}
            ${product.category === 'dress' ? '<span class="badge bg-tribal-red">Sale</span>' : ''}
          </div>
        </div>
        <div class="card-body">
          <h5 class="card-title text-tribal-brown">${product.name}</h5>
          <p class="text-tribal-green fw-bold">â‚¹${product.price.toLocaleString()}</p>
          <p class="small text-muted">${product.description}</p>
          <button class="btn btn-tribal add-to-cart w-100" data-id="${product.id}">
            <i class="fas fa-shopping-cart me-2"></i>Add to Cart
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Update cart UI
function updateCartUI() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector('.cart-count').textContent = count;
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Event Listeners
function setupEventListeners() {
  // Add to cart
  document.addEventListener('click', (e) => {
    if (e.target.closest('.add-to-cart')) {
      const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
      addToCart(productId);
    }
  });
}

// Add to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  showToast(`${product.name} added to cart!`);
}

// Show toast notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast show position-fixed bottom-0 end-0 m-3';
  toast.innerHTML = `
    <div class="toast-body bg-tribal-green text-white rounded">
      <i class="fas fa-check-circle me-2"></i>${message}
    </div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}