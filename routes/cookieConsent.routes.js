const express = require("express");

const router = express.Router();

const {
  createCookieConsent,
  getCookieConsents,
} = require("../controllers/cookieConsent.controller");

router.post("/", createCookieConsent);

router.get("/", getCookieConsents);

module.exports = router;