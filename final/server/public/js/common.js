function readCart() {
  try { return JSON.parse(localStorage.getItem('cocoCart')) || []; }
  catch (error) { localStorage.removeItem('cocoCart'); return []; }
}
function writeCart(cart) {
  localStorage.setItem('cocoCart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const countElement = document.getElementById('cart-count');
  if (!countElement) return;
  const count = readCart().reduce((sum, item) => sum + item.quantity, 0);
  countElement.textContent = count;
}
function addProductToCart(product, quantity = 1) {
  const cart = readCart();
  const existing = cart.find(item => item.productId === product._id);
  if (existing) existing.quantity += quantity;
  else cart.push({ productId: product._id, name: product.name, price: product.price, image: product.image, quantity });
  writeCart(cart);
}
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  const logout = document.getElementById('logout-button');
  if (logout) logout.addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  });
});
