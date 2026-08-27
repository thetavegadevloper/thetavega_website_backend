require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const contactRoutes = require("./routes/contact.routes");
const cookieConsentRoutes = require("./routes/cookieConsent.routes");
const careerRoutes = require("./routes/careerRoutes");

const app = express();

/* ================= DATABASE ================= */

connectDB();

/* ================= MIDDLEWARE ================= */

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

/* ================= REQUEST LOG ================= */

app.use((req, res, next) => {
  console.log(
    `[API] ${req.method} ${req.originalUrl}`
  );

  next();
});

/* ================= ROUTES ================= */

app.use(
  "/api/contact",
  contactRoutes
);

app.use(
  "/api/cookie-consent",
  cookieConsentRoutes
);

app.use(
  "/api/careers",
  careerRoutes
);

/* ================= TEST ================= */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend is running",
  });
});

/* ================= 404 ================= */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `Server running on port ${PORT}`
  );
});