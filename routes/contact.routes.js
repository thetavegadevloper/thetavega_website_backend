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

// Token not required for local development.
// Render production remains protected.
const portalAccess = (req, res, next) => {
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.RENDER !== "true" &&
    ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(
      req.socket.remoteAddress
    )
  ) {
    return next();
  }

  return requirePortalToken(req, res, next);
};

/* ================= CREATE ================= */

router.post("/", (req, res, next) => {
  console.log("🔥 POST /api/contact HIT");
  next();
}, createContactMessage);

/* ================= GET ================= */

router.get("/", portalAccess, getContactMessages);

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

/* ================= DELETE ================= */

router.delete("/:id", portalAccess, async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact enquiry ID",
      });
    }

    const deletedContact =
      await ContactMessage.findByIdAndDelete(id);

    if (!deletedContact) {
      return res.status(404).json({
        success: false,
        message: "Contact enquiry not found",
      });
    }

    console.log(
      `[DELETE SUCCESS] Contact enquiry: ${id}`
    );

    return res.status(200).json({
      success: true,
      message: "Contact enquiry deleted successfully",
    });

  } catch (error) {
    console.error("Delete contact enquiry error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete contact enquiry",
    });
  }
});

module.exports = router;