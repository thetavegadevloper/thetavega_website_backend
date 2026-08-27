const CookieConsent = require("../models/cookieConsent.model");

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
};