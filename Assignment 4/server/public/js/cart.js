document.addEventListener('DOMContentLoaded', () => {
  const cartItems = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  const cartTotal = document.getElementById('cart-total');
  function renderCart() {
    const cart = readCart();
    if (!cart.length) {
      cartItems.innerHTML = '<div class="text-center py-5"><h3>Your cart is empty!</h3><a href="/" class="btn checkout-btn">Start Shopping</a></div>';
      cartSummary.style.display = 'none'; updateCartCount(); return;
    }
    cartSummary.style.display = 'block';
    cartItems.innerHTML = cart.map(item => `<div class="cart-item row align-items-center g-3 mb-3 p-3"><div class="col-3 col-md-2"><img src="/images/${encodeURIComponent(item.image)}" alt="${item.name}" class="cart-image"></div><div class="col-9 col-md-4"><h5>${item.name}</h5><p>Rs. ${item.price} each</p></div><div class="col-6 col-md-3"><button class="quantity-btn" data-action="decrease" data-id="${item.productId}">-</button> <span>${item.quantity}</span> <button class="quantity-btn" data-action="increase" data-id="${item.productId}">+</button></div><div class="col-6 col-md-3"><strong>Rs. ${item.price * item.quantity}</strong><button class="remove-btn d-block mt-2" data-action="remove" data-id="${item.productId}">Remove</button></div></div>`).join('');
    cartTotal.textContent = 'Rs. ' + cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    updateCartCount();
  }
  cartItems.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]'); if (!button) return;
    let cart = readCart(); const id = button.dataset.id; const action = button.dataset.action;
    if (action === 'remove') cart = cart.filter(item => item.productId !== id);
    else cart = cart.map(item => item.productId === id ? { ...item, quantity: action === 'increase' ? item.quantity + 1 : Math.max(1, item.quantity - 1) } : item);
    writeCart(cart); renderCart();
  });
  renderCart();
});
