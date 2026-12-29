require("dotenv").config();

const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

const connectDB = require("./config/db");
const { Q } = require("./config/numbers");
const Product = require("./models/Product");
const requestLogger = require("./middlewares/logger");
const cartFlash = require("./middlewares/cartFlash");

if (!process.env.MONGO_URI || !process.env.SESSION_SECRET) {
  console.error("MONGO_URI and SESSION_SECRET must be set in .env");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Values every view needs. The defaults keep the header working
// even if an error happens before cartFlash has run.
app.locals.categories = Product.schema.path("category").enumValues;
app.locals.Q = Q;
app.locals.cartCount = 0;
app.locals.flash = { success: [], error: [] };

app.use(requestLogger);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000, // one hour
    },
  }),
);
app.use(flash());
app.use(cartFlash); // must be after session and flash, before routes

app.use("/", require("./routes/shop"));
app.use("/cart", require("./routes/cart"));

// Unknown URLs
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Page Not Found",
    heading: "Page not found",
  });
});

// Error handler (four parameters, registered last)
app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  res.status(500).render("500", { title: "Server Error" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`COCO BAR server running at http://localhost:${PORT}`);
  });
});
