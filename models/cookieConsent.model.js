const mongoose = require("mongoose");

const cookieConsentSchema = new mongoose.Schema(
  {
    consent_type: {
      type: String,
      trim: true,
      maxlength: 20,
      default: null,
    },

    analytics: {
      type: Boolean,
      default: false,
    },

    marketing: {
      type: Boolean,
      default: false,
    },

    ip_address: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },

    country: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },

    city: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },

    browser: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },

    os: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },

    device: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: false,
    },

    collection: "cookie_consents",
  }
);

module.exports = mongoose.model(
  "CookieConsent",
  cookieConsentSchema
);