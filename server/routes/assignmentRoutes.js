// server/routes/assignmentRoutes.js
const express = require("express");
const router = express.Router({ mergeParams: true });
const {
  createAssignment,
  getAssignmentsForCourse,
} = require("../controllers/assignmentController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", protect, getAssignmentsForCourse);
router.post("/", protect, authorize("instructor", "admin"), createAssignment);

module.exports = router;