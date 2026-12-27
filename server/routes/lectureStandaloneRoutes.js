// server/routes/lectureStandaloneRoutes.js
const express = require("express");
const router = express.Router();
const { getLectureById } = require("../controllers/lectureController");
const { protect } = require("../middleware/authMiddleware");

router.get("/:id", protect, getLectureById);

module.exports = router;