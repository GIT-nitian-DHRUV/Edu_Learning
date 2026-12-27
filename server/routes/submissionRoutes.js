// server/routes/submissionRoutes.js
const express = require("express");
const router = express.Router({ mergeParams: true });
const {
  createSubmission,
  getMySubmission,
  getAllSubmissionsForAssignment,
} = require("../controllers/submissionController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.post("/", protect, authorize("student"), createSubmission);
router.get("/mine", protect, authorize("student"), getMySubmission);
router.get("/", protect, authorize("instructor", "admin"), getAllSubmissionsForAssignment);

module.exports = router;