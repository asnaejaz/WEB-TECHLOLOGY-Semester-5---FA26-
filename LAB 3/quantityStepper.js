document.addEventListener("DOMContentLoaded", function () {
  let subtractButton = document.getElementById("subtract");

  subtractButton.addEventListener("click", function () {
    let input = document.getElementById("value");
    let value = parseInt(input.textContent);

    if (value > 1) {
      value = value - 1;
      input.textContent = value;
    }
  });

  let addButton = document.getElementById("add");

  addButton.addEventListener("click", function () {
    let input = document.getElementById("value");
    let value = parseInt(input.textContent);

    if (value >= 1) {
      value = value + 1;
      input.textContent = value;
    }
  });
});
