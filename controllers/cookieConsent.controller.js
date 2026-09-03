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

const nodemailer = require("nodemailer");
const CookieConsent = require("../models/cookieConsent.model");

/* =========================================================
   MAIL CONFIGURATION
========================================================= */

const mailTransporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_APP_PASSWORD,
  },
});

/* =========================================================
   FORMAT VALUE SAFELY FOR EMAIL
========================================================= */

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not Available";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  return String(value);
};

/* =========================================================
   SEND COOKIE CONSENT EMAIL
========================================================= */

const sendConsentEmail = async (consent) => {
  const consentData =
    typeof consent.toObject === "function"
      ? consent.toObject()
      : consent;

  const rows = Object.entries(consentData)
    .map(
      ([key, value]) => `
        <tr>
          <td style="
            padding: 10px;
            border: 1px solid #dddddd;
            font-weight: 600;
            text-transform: capitalize;
          ">
            ${key.replace(/_/g, " ")}
          </td>

          <td style="
            padding: 10px;
            border: 1px solid #dddddd;
          ">
            ${formatValue(value)}
          </td>
        </tr>
      `
    )
    .join("");

  await mailTransporter.sendMail({
    from: `"Thetavega Website" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO || "ttpldevelopers@gmail.com",
    subject: `New Cookie Consent - ${
      consentData.consent_type || "Unknown"
    }`,

    text: `
A new cookie consent record has been saved.

${Object.entries(consentData)
  .map(
    ([key, value]) =>
      `${key.replace(/_/g, " ")}: ${formatValue(value)}`
  )
  .join("\n")}
    `,

    html: `
      <div style="
        max-width: 700px;
        margin: auto;
        font-family: Arial, sans-serif;
        color: #1f2937;
      ">
        <h2 style="color: #0f2742;">
          New Cookie Consent Received
        </h2>

        <p>
          A new cookie consent record has been saved successfully
          in the database.
 database database.
        </p>

        <table style="
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        ">
          <tbody>
            ${rows}
          </tbody>
        </table>

        <p style="
          margin-top: 20px;
          color: #6b7280;
          font-size: 12px;
        ">
          This is an automatically generated email from the
          Thetavega website.
        </p>
      </div>
    `,
  });
};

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
      browser,
      os,
      device,
    } = req.body;

    let ip_address =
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

    /*
      First save the consent in the database.
    */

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

    /*
      Send the complete saved database record by email.

      Email failure does not remove or invalidate the saved
      consent record.
    */

    let emailSent = false;
    let emailError = null;

    try {
      await sendConsentEmail(consent);
      emailSent = true;

      console.log(
        `Cookie consent email sent for record: ${consent._id}`
      );
    } catch (error) {
      emailError = error.message;

      console.error(
        "Cookie consent email error:",
        error
      );
    }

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
      message: "Failed to save cookie consent",
      error: error.message,
    });
  }
};

/* =========================================================
   GET COOKIE CONSENTS
========================================================= */

const getCookieConsents = async (req, res) => {
  try {
    const consents = await CookieConsent.find().sort({
      created_at: -1,
    });

    return res.status(200).json({
      success: true,
      message: "Cookie consents fetched successfully",
      data: consents,
    });
  } catch (error) {
    console.error(
      "Get cookie consents error:",
      error
    );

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