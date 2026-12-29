# COCO BAR - Lab Final (CSC336 Web Technologies)

**Name:** Asna Ejaz
**Roll number:** FA24-BCS-022

| Number | Rule | Value |
|---|---|---|
| N | last two digits of roll number | 22 |
| P | (N mod 5) + 8, products seeded | 10 |
| Q | (N mod 5) + 3, max quantity per product | 5 |
| T | N x 100, free shipping from | Rs. 2200 |

## How to run

1. Start MongoDB.
2. Copy `.env.example` to `.env` and set:
   - `MONGO_URI` - MongoDB connection string
   - `SESSION_SECRET` - a long random string
   - `PORT` - optional, default 3000
3. `npm install`
4. `npm run seed`
5. `npm start`, then open http://localhost:3000

## Routes

| Route | Purpose |
|---|---|
| GET `/` | Home page with products from MongoDB |
| GET `/products/:id` | Product page, or a 404 page for a bad or missing ID |
| GET `/cart` | Cart items, subtotal, shipping and grand total |
| POST `/cart/add/:id` | Add a product, within Q and stock |
| POST `/cart/update/:id` | Change a quantity (0 or less removes) |
| POST `/cart/remove/:id` | Remove one product |
| POST `/cart/clear` | Empty the cart |

## Files changed

- Added: `app.js`, `seed.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`
- Added: `config/db.js`, `config/numbers.js`, `data/products.json`, `models/Product.js`
- Added: `routes/shop.js`, `routes/cart.js`, `middlewares/logger.js`, `middlewares/cartFlash.js`
- Added: `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`, `views/partials/header.ejs`, `views/partials/footer.ejs`
- Moved into `public/`: CSS and images; `public/css/style.css` edited
- Removed: browser (localStorage) cart scripts, login/register, checkout and REST API from the earlier assignment

## AI tools used

Claude
