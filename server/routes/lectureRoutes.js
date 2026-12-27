// server/routes/lectureRoutes.js
const express = require("express");
const router = express.Router({ mergeParams: true });
const { createLecture, getLecturesForModule } = require("../controllers/lectureController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", protect, getLecturesForModule);
router.post("/", protect, authorize("instructor", "admin"), createLecture);

module.exports = router;