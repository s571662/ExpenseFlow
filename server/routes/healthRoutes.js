const express = require("express");

const router = express.Router();

// Health check API
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ExpenseFlow API is running!",
    status: "OK",
  });
});

module.exports = router;