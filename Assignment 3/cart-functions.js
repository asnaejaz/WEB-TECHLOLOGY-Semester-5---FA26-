// Retrieve cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart in localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount(cart);
}

// Update cart count in navbar
function updateCartCount(cart) {
  let cartCount = document.getElementById("cart-count");

  if (cartCount) {
    let count = cart.reduce(function (total, item) {
      return total + item.quantity;
    }, 0);

    cartCount.textContent = count;
  }
}

// Add product to cart
function addToCart(product, quantity = 1) {
  let cart = getCart();

  // Check whether product already exists
  let existingProduct = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity: quantity,
    });
  }

  // Save updated cart
  saveCart(cart);
}
