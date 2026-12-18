document.addEventListener("DOMContentLoaded", function () {
  let input = document.getElementById("search");
  let products = [
    "blender",
    "multi processor",
    "toaster",
    "grill",
    "coffee machine",
    "microwave",
    "air fryer",
    "baking oven",
    "chopper",
    "water dispenser",
  ];

  let list = document.getElementById("list");

  input.addEventListener("input", function () {
    let value = input.value.trim().toLowerCase();

    list.textContent = "";

    if (value === "") {
      return;
    }

    products.forEach((element) => {
      if (element.toLowerCase().includes(value)) {
        let li = document.createElement("li");
        li.textContent = element;
        list.appendChild(li);
      }
    });
  });
});
