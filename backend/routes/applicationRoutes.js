const express = require("express");
const router = express.Router();

// Simple test route
router.get("/", (req, res) => {
  res.send("✅ API working");
});

module.exports = router;