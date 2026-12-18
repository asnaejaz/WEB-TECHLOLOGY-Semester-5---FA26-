document.addEventListener("DOMContentLoaded", function () {
  let cakesList = document.getElementById("cakes-list");
  let cupcakesList = document.getElementById("cupcakes-list");

  // Display previously saved cart count
  updateCartCount(getCart());

  // Fetch products from JSON
  fetch("products.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      return response.json();
    })

    .then((products) => {
      // Generate product cards
      products.forEach((product) => {
        let card = document.createElement("div");

        card.className = "col-12 col-sm-6 col-lg-3";

        card.innerHTML = `
                    <div class="product-card">

                        <a href="product.html?id=${product.id}">
                            <img
                                src="${product.image}"
                                alt="${product.name}"
                                class="product-image"
                            >
                        </a>

                        <div class="product-info">

                            <h3>${product.name}</h3>
                            <p>${product.description}</p>
                            <h5>Rs. ${product.price}</h5>

                            <a
                                href="product.html?id=${product.id}"
                                class="view-product">
                                View Product
                            </a>

                            <button
                                class="add-to-cart"
                                data-id="${product.id}">
                                Add to Cart
                            </button>

                        </div>

                    </div>
                `;

        // Display card in correct category
        if (product.category === "Cakes") {
          cakesList.appendChild(card);
        } else if (product.category === "Cupcakes") {
          cupcakesList.appendChild(card);
        }
      });

      // Handle Add to Cart clicks
      document.addEventListener("click", function (event) {
        let button = event.target.closest(".add-to-cart");

        if (!button) {
          return;
        }

        let productId = Number(button.dataset.id);

        // Find selected product
        let selectedProduct = products.find(function (product) {
          return product.id === productId;
        });

        if (!selectedProduct) {
          return;
        }

        // Use shared function to add product
        addToCart(selectedProduct);

        // Give feedback
        button.textContent = "Added!";

        setTimeout(function () {
          button.textContent = "Add to Cart";
        }, 1000);
      });
    })

    .catch((error) => {
      console.log("Error:", error);
    });
});
