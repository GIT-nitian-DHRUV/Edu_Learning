// server/routes/courseRoutes.js
const express = require("express");
const router = express.Router();
const {
  createCourse,
  getAllCourses,
  getCourseById,
  enrollInCourse,
} = require("../controllers/courseController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", protect, getAllCourses);
router.get("/:id", protect, getCourseById);
router.post("/", protect, authorize("instructor", "admin"), createCourse);
router.post("/:id/enroll", protect, authorize("student"), enrollInCourse);

module.exports = router;