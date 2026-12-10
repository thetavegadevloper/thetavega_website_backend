const express = require("express");

const {
  createCareerApplication,
  getCareerApplications,
} = require("../controllers/careerController");

const requirePortalToken = require("../middleware/requirePortalToken");

const {
  makeStatusHandler,
  CAREER_STATES,
} = require("../controllers/portalStatus");

const CareerApplication = require("../models/CareerApplication");

const router = express.Router();

/* ================= CREATE ================= */

router.post("/", createCareerApplication);

/* ================= GET ================= */

router.get("/", getCareerApplications);

/* ================= UPDATE STATUS ================= */

router.patch(
  "/:id/status",
  requirePortalToken,
  makeStatusHandler(
    CareerApplication,
    "status",
    CAREER_STATES,
    true
  )
);

module.exports = router;