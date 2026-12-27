// server/routes/assignmentStandaloneRoutes.js
const express = require("express");
const router = express.Router();
const { getAssignmentById } = require("../controllers/assignmentController");
const { protect } = require("../middleware/authMiddleware");

router.get("/:id", protect, getAssignmentById);

module.exports = router;