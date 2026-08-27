require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const contactRoutes = require("./routes/contact.routes");
const cookieConsentRoutes = require("./routes/cookieConsent.routes");
const careerRoutes = require("./routes/careerRoutes");

const app = express();

/* ============================================================
   DATABASE
============================================================ */

connectDB();

/* ============================================================
   TRUST RENDER PROXY
============================================================ */

app.set("trust proxy", 1);

/* ============================================================
   CORS

   Public API access allowed from:

   http://localhost:3000
   http://192.168.x.x:3000
   http://10.x.x.x:3000
   Mobile browsers
   https://thetavega.tech
   https://www.thetavega.tech

   No cookies / credentials are being used by
   Contact and Careers forms.
============================================================ */

app.use(
  cors({
    origin: "*",

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Accept",
    ],

    optionsSuccessStatus: 204,
  })
);

/* ============================================================
   BODY PARSER
============================================================ */

app.use(
  express.json({
    limit: "2mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "2mb",
  })
);

/* ============================================================
   REQUEST LOGGER
============================================================ */

app.use((req, res, next) => {
  console.log(
    `[API] ${new Date().toISOString()} ${req.method} ${req.originalUrl}`
  );

  console.log(
    `[API] Origin: ${
      req.headers.origin || "No Origin"
    }`
  );

  next();
});

/* ============================================================
   ROOT
============================================================ */

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "ThetaVega backend is running",
  });
});

/* ============================================================
   HEALTH CHECK
============================================================ */

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "ThetaVega backend is healthy",
    database: "MongoDB Atlas",
    timestamp: new Date().toISOString(),
  });
});

/* ============================================================
   CONTACT ROUTES
============================================================ */

app.use(
  "/api/contact",
  contactRoutes
);

/* ============================================================
   COOKIE CONSENT ROUTES
============================================================ */

app.use(
  "/api/cookie-consent",
  cookieConsentRoutes
);

/* ============================================================
   CAREER ROUTES
============================================================ */

app.use(
  "/api/careers",
  careerRoutes
);

/* ============================================================
   404
============================================================ */

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "API route not found",
    path: req.originalUrl,
  });
});

/* ============================================================
   GLOBAL ERROR HANDLER
============================================================ */

app.use(
  (error, req, res, next) => {
    console.error(
      "[SERVER ERROR]",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Internal server error",
    });
  }
);

/* ============================================================
   SERVER
============================================================ */

const PORT =
  process.env.PORT || 5000;

app.listen(
  PORT,
  "0.0.0.0",
  () => {
    console.log(
      "========================================"
    );

    console.log(
      `Server running on port ${PORT}`
    );

    console.log(
      "CORS: Public API access enabled"
    );

    console.log(
      "========================================"
    );
  }
);