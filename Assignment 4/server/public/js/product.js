document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('product-container');
  const productId = container.dataset.productId;
  try {
    const response = await fetch(`/api/products/${encodeURIComponent(productId)}`);
    const product = await response.json();
    if (!response.ok) throw new Error(product.message || 'Product not found.');
    container.innerHTML = `<div class="row g-4 align-items-center"><div class="col-12 col-md-6"><img src="/images/${encodeURIComponent(product.image)}" alt="${product.name}" class="img-fluid rounded"></div><div class="col-12 col-md-6"><h2>${product.name}</h2><p class="price">Rs. ${product.price}</p><p>${product.description}</p><label class="form-label" for="quantity">Quantity</label><select id="quantity" class="form-select mb-3"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select><button type="button" id="add-product" class="btn btn-outline-dark">Add to Cart</button><p id="product-message" class="mt-2"></p></div></div>`;
    document.getElementById('add-product').addEventListener('click', () => {
      addProductToCart(product, Number(document.getElementById('quantity').value));
      document.getElementById('product-message').textContent = 'Added to cart!';
    });
  } catch (error) { container.innerHTML = `<div class="alert alert-warning">${error.message}</div>`; }
});
