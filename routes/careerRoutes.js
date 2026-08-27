const express = require("express");

const {
  createCareerApplication,
  getCareerApplications,
} = require(
  "../controllers/careerController"
);

const router = express.Router();

/* ================= CREATE ================= */

router.post(
  "/",
  createCareerApplication
);

/* ================= GET ================= */

router.get(
  "/",
  getCareerApplications
);

module.exports = router;