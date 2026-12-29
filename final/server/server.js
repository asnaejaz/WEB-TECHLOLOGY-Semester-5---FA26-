require("dotenv").config();

const express = require("express");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const path = require("path");

const connectDB = require("./config/db");
const Product = require("./models/Product");
const requestLogger = require("./middlewares/logger");
const exposeUser = require("./middlewares/locals");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB before starting the server
connectDB()
  .then(() => {
    // EJS configuration
    app.set("view engine", "ejs");
    app.set("views", path.join(__dirname, "views"));

    // Body parsing middleware
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());

    // Custom request logger
    app.use(requestLogger);

    // Serve static files
    app.use(express.static(path.join(__dirname, "public")));

    // Session configuration
    app.use(
      session({
        name: "coco.sid",
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
          mongoUrl: process.env.MONGO_URI,
        }),

        cookie: {
          httpOnly: true,
          sameSite: "lax",
          secure: false,
          maxAge: 1000 * 60 * 60,
        },
      }),
    );

    app.use(flash());

    app.use((req, res, next) => {
      res.locals.success = req.flash("success");
      res.locals.error = req.flash("error");
      next();
    });

    // Make logged-in user available in EJS
    app.use(exposeUser);

    // Make product categories available on every page
    app.use(async (req, res, next) => {
      try {
        res.locals.categories = await Product.distinct("category");
        next();
      } catch (error) {
        next(error);
      }
    });

    // Application routes
    app.use("/", require("./routes/cart"));
    app.use("/", require("./routes/pages"));

    app.use("/api/products", require("./routes/api/products"));
    app.use("/api/auth", require("./routes/api/auth"));
    app.use("/api/orders", require("./routes/api/orders"));

    // Handle unknown URLs
    app.use((req, res) => {
      res.status(404).render("404", {
        title: "Page Not Found",
      });
    });

    // Error-handling middleware (must be last)
    app.use((error, req, res, next) => {
      console.error(error);

      if (res.headersSent) {
        return next(error);
      }

      res.status(500).render("500", {
        title: "Server Error",
      });
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`COCO BAR server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  });
