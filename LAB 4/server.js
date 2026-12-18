const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.static("public"));

const products = [
  {
    id: 1,
    name: "Coffee Machine",
    price: 150000,
    category: "Kitchen Appliance",
  },
  {
    id: 2,
    name: "Multi-Food Processor",
    price: 55000,
    category: "Kitchen Appliance",
  },
  {
    id: 3,
    name: "Hand Blender",
    price: 12000,
    category: "Accessories",
  },
  {
    id: 4,
    name: "Microwave",
    price: 80000,
    category: "Kitchen Appliance",
  },
  {
    id: 5,
    name: "Chopper",
    price: 16000,
    category: "Accessories",
  },
];

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
