document.addEventListener("DOMContentLoaded", function () {
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");
  let cartSummary = document.getElementById("cart-summary");

  // Retrieve cart from localStorage using shared function
  let cart = getCart();

  // Display cart products
  function renderCart() {
    // Check if cart is empty
    if (cart.length === 0) {
      cartItems.innerHTML = `
                <div class="empty-cart text-center py-5">
                    <h3>Your cart is empty!</h3>
                    <p>Looks like you haven't added anything yet.</p>

                    <a href="index.html" class="btn checkout-btn">
                        Start Shopping
                    </a>
                </div>
            `;

      cartSummary.style.display = "none";

      updateCartCount(cart);

      return;
    }

    cartSummary.style.display = "block";

    // Generate HTML using map()
    cartItems.innerHTML = cart
      .map(function (item) {
        return `
                    <div class="cart-item row align-items-center g-3 mb-3 p-3">

                        <div class="col-3 col-md-2">
                            <img src="${item.image}"
                                 alt="${item.name}"
                                 class="cart-image">
                        </div>

                        <div class="col-9 col-md-4">
                            <h5>${item.name}</h5>
                            <p>Rs. ${item.price} each</p>
                        </div>

                        <div class="col-6 col-md-3">
                            <div class="quantity-controls">

                                <button type="button"
                                        class="quantity-btn"
                                        data-action="decrease"
                                        data-id="${item.id}">
                                    -
                                </button>

                                <span>${item.quantity}</span>

                                <button type="button"
                                        class="quantity-btn"
                                        data-action="increase"
                                        data-id="${item.id}">
                                    +
                                </button>

                            </div>
                        </div>

                        <div class="col-6 col-md-3">
                            <strong>
                                Rs. ${item.price * item.quantity}
                            </strong>

                            <button type="button"
                                    class="remove-btn d-block mt-2"
                                    data-action="remove"
                                    data-id="${item.id}">
                                Remove
                            </button>
                        </div>

                    </div>
                `;
      })
      .join("");

    // Calculate total using reduce()
    let total = cart.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = "Rs. " + total;

    // Update navbar cart count using shared function
    updateCartCount(cart);
  }

  // Handle quantity and remove buttons
  cartItems.addEventListener("click", function (event) {
    let button = event.target.closest("button");

    if (!button) {
      return;
    }

    let productId = Number(button.dataset.id);
    let action = button.dataset.action;

    // Increase or decrease quantity using map()
    if (action === "increase" || action === "decrease") {
      cart = cart.map(function (item) {
        if (item.id === productId) {
          if (action === "increase") {
            item.quantity++;
          } else if (item.quantity > 1) {
            item.quantity--;
          }
        }

        return item;
      });
    }

    // Remove product using filter()
    else if (action === "remove") {
      cart = cart.filter(function (item) {
        return item.id !== productId;
      });
    }

    // Save updated cart using shared function
    saveCart(cart);

    // Display updated cart
    renderCart();
  });

  // Display cart when page loads
  renderCart();
});
