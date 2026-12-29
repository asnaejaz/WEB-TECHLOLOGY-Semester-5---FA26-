document.addEventListener('DOMContentLoaded', async () => {
  const cakesList = document.getElementById('cakes-list');
  const cupcakesList = document.getElementById('cupcakes-list');
  const errorBox = document.getElementById('load-error');
  try {
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error('Could not retrieve products from the server.');
    const products = await response.json();
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'col-12 col-sm-6 col-lg-3';
      const imagePath = `/images/${encodeURIComponent(product.image)}`;
      card.innerHTML = `<div class="product-card"><a href="/product/${product._id}"><img src="${imagePath}" alt="${product.name}" class="product-image"></a><div class="product-info"><h3>${product.name}</h3><p>${product.description}</p><h5>Rs. ${product.price}</h5><a href="/product/${product._id}" class="view-product">View Product</a><button class="add-to-cart" type="button">Add to Cart</button></div></div>`;
      card.querySelector('.add-to-cart').addEventListener('click', () => {
        addProductToCart(product);
        const button = card.querySelector('.add-to-cart');
        button.textContent = 'Added!';
        setTimeout(() => button.textContent = 'Add to Cart', 900);
      });
      if (product.category === 'Cakes') cakesList.appendChild(card);
      else if (product.category === 'Cupcakes') cupcakesList.appendChild(card);
    });
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove('d-none');
    console.error(error);
  }
});
