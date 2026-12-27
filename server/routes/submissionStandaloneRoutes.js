// server/routes/submissionStandaloneRoutes.js
const express = require("express");
const router = express.Router();
const { gradeSubmission } = require("../controllers/submissionController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.patch("/:id/grade", protect, authorize("instructor", "admin"), gradeSubmission);

module.exports = router;