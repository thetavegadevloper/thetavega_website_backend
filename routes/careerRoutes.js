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

/* ================= DELETE ================= */

router.delete("/:id", requirePortalToken, async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid career application ID",
      });
    }

    const deletedApplication =
      await CareerApplication.findByIdAndDelete(id);

    if (!deletedApplication) {
      return res.status(404).json({
        success: false,
        message: "Career application not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Career application deleted successfully",
    });

  } catch (error) {
    console.error("Delete career application error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete career application",
    });
  }
});

module.exports = router;