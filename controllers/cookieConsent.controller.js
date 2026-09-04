{/*const CookieConsent = require("../models/cookieConsent.model");

const createCookieConsent = async (req, res) => {
  try {
    const {
      consent_type,
      analytics,
      marketing,
      country,
      city,
      browser,
      os,
      device,
    } = req.body;

    let ip_address =
      req.headers["x-forwarded-for"] ||
      req.socket.remoteAddress ||
      null;

    if (typeof ip_address === "string" && ip_address.includes(",")) {
      ip_address = ip_address.split(",")[0].trim();
    }

    const consent = await CookieConsent.create({
      consent_type: consent_type || null,

      analytics:
        typeof analytics === "boolean"
          ? analytics
          : false,

      marketing:
        typeof marketing === "boolean"
          ? marketing
          : false,

      ip_address,
      country: country || null,
      city: city || null,
      browser: browser || null,
      os: os || null,
      device: device || null,
    });

    return res.status(201).json({
      success: true,
      message: "Cookie consent saved successfully",
      data: consent,
    });
  } catch (error) {
    console.error("Cookie consent save error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save cookie consent",
      error: error.message,
    });
  }
};

const getCookieConsents = async (req, res) => {
  try {
    const consents = await CookieConsent.find()
      .sort({ created_at: -1 });

    return res.status(200).json({
      success: true,
      message: "Cookie consents fetched successfully",
      data: consents,
    });
  } catch (error) {
    console.error("Get cookie consents error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch cookie consents",
      error: error.message,
    });
  }
};

module.exports = {
  createCookieConsent,
  getCookieConsents,
};*/}

const CookieConsent =
  require("../models/cookieConsent.model");

const {
  sendDataEmail,
} = require("../services/mail.service");

/* =========================================================
   CREATE COOKIE CONSENT
========================================================= */

const createCookieConsent = async (req, res) => {
  try {
    const {
      consent_type,
      analytics,
      marketing,
      country,
      city,
      latitude,
      longitude,
      location_permission,
      browser,
      os,
      device,
    } = req.body;

    /* ================= IP ADDRESS ================= */

    let ip_address =
      req.headers["cf-connecting-ip"] ||
      req.headers["x-forwarded-for"] ||
      req.socket.remoteAddress ||
      null;

    if (
      typeof ip_address === "string" &&
      ip_address.includes(",")
    ) {
      ip_address = ip_address
        .split(",")[0]
        .trim();
    }

    /* ================= SAVE IN DATABASE ================= */

    const consent =
      await CookieConsent.create({
        consent_type:
          consent_type || null,

        analytics:
          typeof analytics === "boolean"
            ? analytics
            : false,

        marketing:
          typeof marketing === "boolean"
            ? marketing
            : false,

        ip_address,

        country:
          country || null,

        city:
          city || null,

        latitude:
          typeof latitude === "number"
            ? latitude
            : null,

        longitude:
          typeof longitude === "number"
            ? longitude
            : null,

        location_permission:
          location_permission ||
          "NOT_REQUESTED",

        browser:
          browser || null,

        os:
          os || null,

        device:
          device || null,
      });

    /* ================= SEND THROUGH BREVO API ================= */

    let emailSent = false;
    let emailError = null;

    try {
      const savedConsentData =
        typeof consent.toObject ===
        "function"
          ? consent.toObject()
          : consent;

      await sendDataEmail({
        subject:
          `New Cookie Consent - ${
            consent.consent_type ||
            "Unknown"
          }`,

        heading:
          "New Cookie Consent Received",

        data: savedConsentData,
      });

      emailSent = true;

      console.log(
        `Cookie consent email sent through Brevo: ${consent._id}`
      );
    } catch (error) {
      emailError = error.message;

      console.error(
        "Cookie consent Brevo email error:",
        error.message
      );
    }

    /* ================= RESPONSE ================= */

    return res.status(201).json({
      success: true,

      message: emailSent
        ? "Cookie consent saved and email sent successfully"
        : "Cookie consent saved, but email could not be sent",

      email_sent: emailSent,
      email_error: emailError,
      data: consent,
    });
  } catch (error) {
    console.error(
      "Cookie consent save error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to save cookie consent",
      error: error.message,
    });
  }
};

/* =========================================================
   GET COOKIE CONSENTS
========================================================= */

const getCookieConsents = async (req, res) => {
  try {
    const consents =
      await CookieConsent.find().sort({
        created_at: -1,
      });

    return res.status(200).json({
      success: true,
      message:
        "Cookie consents fetched successfully",
      data: consents,
    });
  } catch (error) {
    console.error(
      "Get cookie consents error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch cookie consents",
      error: error.message,
    });
  }
};

module.exports = {
  createCookieConsent,
  getCookieConsents,
};