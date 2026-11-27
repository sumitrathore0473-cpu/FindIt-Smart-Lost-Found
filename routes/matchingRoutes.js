const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { findMatches } = require("../controllers/matchingController");

// Find possible matches for a lost item
router.get("/:id", authMiddleware, findMatches);

module.exports = router;