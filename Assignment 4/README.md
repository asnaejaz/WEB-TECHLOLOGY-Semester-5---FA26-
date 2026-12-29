# COCO BAR — Assignment 4

**Same reference site as Assignment 2.** This project extends the COCO BAR bakery and cafe website from Assignment 3 into a full-stack application.

## Technology stack

- Node.js and Express.js — server and REST API
- MongoDB and Mongoose — persistent database and data models
- EJS — server-rendered pages and reusable partials
- express-session + connect-mongo — session-based login
- bcryptjs — password hashing
- HTML, CSS, Bootstrap and browser JavaScript — frontend

The implementation follows the supplied reference repository's architecture: `server/routes/`, `server/models/`, `server/views/`, `server/middlewares/`, `server/config/`, and `server/public/`. React is not included because the current course progress is through Lecture 24.

## Requirements and setup

Install Node.js LTS, npm, and MongoDB Community Server (or use MongoDB Atlas). Open a terminal in `assignment-4/server/`.

```bash
npm install
```

Copy `.env.example` to `.env` and configure:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/coco_bar_assignment4
SESSION_SECRET=put-a-long-random-secret-here
```

Seed the eight COCO BAR products and start the server:

```bash
npm run seed
npm run dev
```

Open `http://localhost:3000`. Do not open EJS files directly or use VS Code Live Server; Express renders the pages and serves the API.

## Folder structure

```text
assignment-4/
├── README.md
└── server/
    ├── config/db.js
    ├── data/products.json       # seed input only; runtime products come from MongoDB
    ├── middlewares/             # logger, auth check, EJS locals
    ├── models/                  # User, Product, Order (Mongoose)
    ├── public/                  # CSS, JavaScript, and COCO BAR images
    ├── routes/                  # EJS page routes and REST API routes
    ├── views/                   # EJS pages and partials
    ├── seed.js
    ├── server.js
    ├── package.json
    └── .env.example
```

## REST API reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Authentication | Purpose / success status |
|---|---|---|---|
| GET | `/api/products` | No | Returns all database products (200) |
| GET | `/api/products/:id` | No | Returns one product (200), or 404 |
| POST | `/api/auth/register` | No | Creates account and starts session (201); validation errors 400 |
| POST | `/api/auth/login` | No | Verifies password and starts session (200); invalid credentials 401 |
| POST | `/api/auth/logout` | Current session | Destroys session (200) |
| POST | `/api/orders` | Required | Creates order for current user (201); unauthenticated 401 |

### Example request bodies

Register:

```json
{ "name": "Asna Ejaz", "email": "asna@example.com", "password": "example123" }
```

Login:

```json
{ "email": "asna@example.com", "password": "example123" }
```

Create order (after login; the browser sends its session cookie):

```json
{
  "items": [ { "productId": "MONGODB_PRODUCT_ID", "quantity": 2 } ],
  "address": "Your complete delivery address"
}
```

The order endpoint reads product names and prices from MongoDB. It ignores any price supplied by the browser so a client cannot alter the order total.

## How authentication works

1. Registration receives a name, email and password.
2. `bcrypt.hash(password, 10)` creates a salted password hash before the user is saved.
3. Login retrieves the user and checks the submitted password with `bcrypt.compare()`.
4. On successful login, the server stores a small user identity object in the Express session.
5. `connect-mongo` stores session data in MongoDB; the browser receives an HTTP-only session cookie.
6. `requireAuth` middleware checks `req.session.user` before allowing checkout or `POST /api/orders`.
7. Logout destroys the session.

Passwords are never returned by the API. This is a coursework implementation; production systems should additionally use CSRF protection, rate limiting, email verification, HTTPS secure cookies, and robust secret management.

## HTTP status codes

- `200 OK`: successful read, login, logout.
- `201 Created`: account or order created.
- `400 Bad Request`: missing/invalid input or duplicate email.
- `401 Unauthorized`: incorrect login or missing session for protected route.
- `404 Not Found`: product or route does not exist.
- `500 Internal Server Error`: unexpected server/database error.

## Test checklist

- [ ] Start MongoDB and run `npm run seed` from `server/`.
- [ ] Start Express with `npm run dev`.
- [ ] Open `/api/products` in a browser; expect JSON and status 200.
- [ ] Open the homepage; product cards should load from the API.
- [ ] Register and verify the user document stores a bcrypt hash, not the entered password.
- [ ] Log out and log in again.
- [ ] Try `POST /api/orders` without logging in; expect 401.
- [ ] Log in, add products, and place an order; expect 201 and an order document linked to the user.
- [ ] Capture a genuine Network tab or Thunder Client screenshot for the completion PDF.

## Course coverage note

The project applies server-side programming, Express routing, middleware, MongoDB models, EJS views, Fetch API, REST endpoints and HTTP status codes. Password hashing and session-based authentication are included because Assignment 4 requires them; authentication is an additional topic to study alongside the material covered through Lecture 24.
