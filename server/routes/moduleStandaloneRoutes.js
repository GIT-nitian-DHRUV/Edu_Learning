const express = require("express");
const router = express.Router();
const { getModuleById } = require("../controllers/moduleController");
const { protect } = require("../middleware/authMiddleware");

router.get("/:id", protect, getModuleById);

module.exports = router;