require("dotenv").config();
const express = require("express");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const path = require("path");
const connectDB = require("./config/db");
const requestLogger = require("./middlewares/logger");
const exposeUser = require("./middlewares/locals");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB before accepting requests.
connectDB()
  .then(() => {
    app.set("view engine", "ejs");
    app.set("views", path.join(__dirname, "views"));

    // Middleware order matters: parse request bodies before routes use req.body.
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
    app.use(requestLogger); // Custom request-logging middleware
    app.use(express.static(path.join(__dirname, "public")));
    app.use(
      session({
        name: "coco.sid",
        secret:
          process.env.SESSION_SECRET || "development-only-change-this-secret",
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
          mongoUrl:
            process.env.MONGODB_URI ||
            "mongodb://127.0.0.1:27017/coco_bar_assignment4",
        }),
        cookie: {
          httpOnly: true,
          sameSite: "lax",
          secure: false,
          maxAge: 1000 * 60 * 60 * 24,
        },
      }),
    );
    app.use(exposeUser);

    app.use("/", require("./routes/pages"));
    app.use("/api/products", require("./routes/api/products"));
    app.use("/api/auth", require("./routes/api/auth"));
    app.use("/api/orders", require("./routes/api/orders"));

    app.use((req, res) =>
      res.status(404).json({ message: "Route not found." }),
    );
    app.use((error, req, res, next) => {
      console.error(error);
      res.status(500).json({ message: "Internal server error." });
    });

    app.listen(PORT, () =>
      console.log(`COCO BAR server running at http://localhost:${PORT}`),
    );
  })
  .catch((error) => {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  });
