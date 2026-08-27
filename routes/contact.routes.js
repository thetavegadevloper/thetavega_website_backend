const express = require("express");
const router = express.Router();

const {
  createContactMessage,
  getContactMessages,
} = require("../controllers/contact.controller");

console.log("✅ contact.routes.js loaded");

router.post("/", (req, res, next) => {
  console.log("🔥 POST /api/contact HIT");
  next();
}, createContactMessage);

router.get("/", getContactMessages);

module.exports = router;