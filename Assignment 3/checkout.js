document.addEventListener("DOMContentLoaded", function () {
  // Select form and input fields
  let form = document.getElementById("checkout-form");

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let phone = document.getElementById("phone");
  let address = document.getElementById("address");

  let successMessage = document.getElementById("success-message");

  // Regular expressions
  let nameRegex = /^[A-Za-z][A-Za-z\s'-]{1,}$/;
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let phoneRegex = /^(03\d{9}|\+923\d{9})$/;

  // Display error message
  function showError(field, message) {
    let error = document.getElementById(field + "-error");

    error.textContent = message;

    document.getElementById(field).classList.add("is-invalid");
  }

  // Clear error message
  function clearError(field) {
    let error = document.getElementById(field + "-error");

    error.textContent = "";

    document.getElementById(field).classList.remove("is-invalid");
  }

  // Validate full name
  function validateName() {
    let value = name.value.trim();

    if (value === "") {
      showError("name", "Name is required!");
      return false;
    }

    if (!nameRegex.test(value)) {
      showError("name", "Enter a valid name!");
      return false;
    }

    clearError("name");
    return true;
  }

  // Validate email
  function validateEmail() {
    let value = email.value.trim();

    if (value === "") {
      showError("email", "Email is required!");
      return false;
    }

    if (!emailRegex.test(value)) {
      showError("email", "Enter a valid email address!");
      return false;
    }

    clearError("email");
    return true;
  }

  // Validate phone number
  function validatePhone() {
    let value = phone.value.trim();

    if (value === "") {
      showError("phone", "Phone number is required!");
      return false;
    }

    if (!phoneRegex.test(value)) {
      showError("phone", "Enter a valid Pakistani phone number!");
      return false;
    }

    clearError("phone");
    return true;
  }

  // Validate address
  function validateAddress() {
    let value = address.value.trim();

    if (value === "") {
      showError("address", "Delivery address is required!");
      return false;
    }

    if (value.length < 8) {
      showError("address", "Please enter a complete address!");
      return false;
    }

    clearError("address");
    return true;
  }

  // Validate email and phone while typing
  email.addEventListener("input", validateEmail);
  phone.addEventListener("input", validatePhone);

  // Handle form submission
  form.addEventListener("submit", function (event) {
    // Prevent default form submission
    event.preventDefault();

    // Validate all fields
    let validName = validateName();
    let validEmail = validateEmail();
    let validPhone = validatePhone();
    let validAddress = validateAddress();

    // Stop if any field is invalid
    if (!validName || !validEmail || !validPhone || !validAddress) {
      successMessage.textContent = "";
      return;
    }

    // Retrieve cart using shared function
    let cart = getCart();

    // Check whether cart contains products
    if (cart.length === 0) {
      successMessage.style.color = "red";

      successMessage.textContent =
        "Your cart is empty! Please add products first.";

      return;
    }

    // Successful front-end validation
    successMessage.style.color = "green";

    successMessage.textContent =
      "Order validated successfully! Thank you for shopping at COCO BAR. (Demo checkout — no real order was sent.)";

    // Clear cart using shared function
    saveCart([]);

    // Reset form
    form.reset();
  });
});
