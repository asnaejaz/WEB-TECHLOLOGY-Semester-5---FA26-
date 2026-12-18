document.addEventListener("DOMContentLoaded", function () {
  let productContainer = document.getElementById("product-container");

  // Get the product ID from the URL
  let urlParams = new URLSearchParams(window.location.search);

  let productId = Number(urlParams.get("id"));

  // Display previously saved cart count
  updateCartCount(getCart());

  // Fetch products from JSON file
  fetch("products.json")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Unable to load products!");
      }

      return response.json();
    })

    .then(function (products) {
      // Find the product clicked by the user
      let product = products.find(function (item) {
        return item.id === productId;
      });

      // Check if product exists
      if (!product) {
        productContainer.innerHTML =
          "<h3 class='text-center'>Product not found!</h3>";

        return;
      }

      // Display selected product
      productContainer.innerHTML = `
                <div class="row g-4 align-items-center">

                    <div class="col-12 col-md-6">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            class="img-fluid rounded"
                        >

                    </div>

                    <div class="col-12 col-md-6">

                        <h2>${product.name}</h2>

                        <p class="price">
                            Rs. ${product.price}
                        </p>

                        <p>${product.description}</p>

                        <label for="quantity" class="form-label">
                            Quantity
                        </label>

                        <select id="quantity" class="form-select mb-3">

                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>

                        </select>

                        <button
                            type="button"
                            id="add-product"
                            class="btn btn-outline-dark">

                            Add to Cart

                        </button>

                    </div>

                </div>
            `;

      // Add selected product to cart
      let addButton = document.getElementById("add-product");

      addButton.addEventListener("click", function () {
        let quantity = Number(document.getElementById("quantity").value);

        // Use shared function to add product
        addToCart(product, quantity);

        // Give feedback
        addButton.textContent = "Added to Cart!";
      });
    })

    .catch(function (error) {
      console.log(error);

      productContainer.innerHTML =
        "<p class='text-center'>Error loading product. Please try again.</p>";
    });
});
