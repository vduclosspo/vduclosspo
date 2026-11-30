const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const addButtons = document.querySelectorAll('.add-to-cart');
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

let cart = [];

menuToggle?.addEventListener('click', () => mainNav.classList.toggle('open'));

function openCart() {
  cartDrawer.classList.add('open');
  overlay.classList.add('show');
  cartDrawer.setAttribute('aria-hidden', 'false');
}
function closeCartDrawer() {
  cartDrawer.classList.remove('open');
  overlay.classList.remove('show');
  cartDrawer.setAttribute('aria-hidden', 'true');
}
cartToggle?.addEventListener('click', openCart);
closeCart?.addEventListener('click', closeCartDrawer);
overlay?.addEventListener('click', closeCartDrawer);

addButtons.forEach(button => {
  button.addEventListener('click', () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    renderCart();
    openCart();
  });
});

function renderCart() {
  cartCount.textContent = cart.length;
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    cartTotal.textContent = '$0';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>Premium Sports Product</p>
      </div>
      <div><strong>$${item.price}</strong></div>
    </div>
  `).join('');
  cartTotal.textContent = '$' + cart.reduce((sum, item) => sum + item.price, 0);
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    productCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});
