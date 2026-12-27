// server/routes/moduleRoutes.js
const express = require("express");
const router = express.Router({ mergeParams: true }); // lets this router read :courseId from the parent
const { createModule, getModulesForCourse, getModuleById } = require("../controllers/moduleController");
const { protect, authorize } = require("../middleware/authMiddleware");

router.get("/", protect, getModulesForCourse);
router.post("/", protect, authorize("instructor", "admin"), createModule);
router.get("/:id", protect, getModuleById);

module.exports = router;