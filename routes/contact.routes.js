const express = require("express");
const router = express.Router();

const requirePortalToken = require("../middleware/requirePortalToken");

const {
  makeStatusHandler,
  LEAD_STATES,
} = require("../controllers/portalStatus");

const ContactMessage = require("../models/contactMessage.model");

const {
  createContactMessage,
  getContactMessages,
} = require("../controllers/contact.controller");

console.log("✅ contact.routes.js loaded");

/* ================= CREATE ================= */

router.post("/", (req, res, next) => {
  console.log("🔥 POST /api/contact HIT");
  next();
}, createContactMessage);

/* ================= GET ================= */

router.get("/", getContactMessages);

/* ================= UPDATE STATUS ================= */

router.patch(
  "/:id/status",
  requirePortalToken,
  makeStatusHandler(
    ContactMessage,
    "lead_status",
    LEAD_STATES
  )
);

module.exports = router;