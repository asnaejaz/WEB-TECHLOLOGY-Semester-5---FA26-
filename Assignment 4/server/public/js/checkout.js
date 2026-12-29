document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('checkout-form');
  const message = document.getElementById('checkout-message');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const cart = readCart();
    const address = document.getElementById('address').value.trim();
    if (!cart.length) { message.className = 'text-danger mt-3'; message.textContent = 'Your cart is empty.'; return; }
    if (address.length < 8) { message.className = 'text-danger mt-3'; message.textContent = 'Please enter a complete delivery address.'; return; }
    try {
      const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart.map(item => ({ productId: item.productId, quantity: item.quantity })), address }) });
      const result = await response.json();
      if (!response.ok) { if (response.status === 401) window.location.href = '/login'; throw new Error(result.message || 'Could not place order.'); }
      writeCart([]); form.reset(); message.className = 'text-success mt-3'; message.textContent = `Order placed successfully! Order ID: ${result.orderId}. Total: Rs. ${result.total}.`;
    } catch (error) { message.className = 'text-danger mt-3'; message.textContent = error.message; }
  });
});
