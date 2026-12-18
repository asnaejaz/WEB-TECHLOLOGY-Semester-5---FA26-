document.addEventListener("DOMContentLoaded", function () {
  let input = document.getElementById("email");
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let message = document.getElementById("message");

  input.addEventListener("input", function () {
    let value = input.value.trim();

    if (value === "") {
      message.textContent = "";
      return;
    }

    if (emailRegex.test(value)) {
      message.textContent = "✓ valid email!";
      message.style.color = "green";
    } else {
      message.textContent = "✗ invalid email!";
      message.style.color = "red";
    }
  });
});
