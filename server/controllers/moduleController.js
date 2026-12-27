// server/controllers/moduleController.js
const Module = require("../models/module");
const Course = require("../models/Course");

// POST /api/courses/:courseId/modules  (instructor/admin only, must own the course)
async function createModule(req, res) {
  try {
    const { courseId } = req.params;
    const { title, order } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required." });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    // ownership check: only the instructor who owns this course (or an admin) can add modules to it
    if (req.user.role !== "admin" && course.instructor.toString() !== req.user.id) {
      return res.status(403).json({ message: "You don't own this course." });
    }

    const newModule = await Module.create({
      title,
      course: courseId,
      order: order || 1,
    });

    res.status(201).json(newModule);
  } catch (err) {
    res.status(500).json({ message: "Failed to create module.", error: err.message });
  }
}

// GET /api/courses/:courseId/modules
async function getModulesForCourse(req, res) {
  try {
    const modules = await Module.find({ course: req.params.courseId }).sort("order");
    res.status(200).json(modules);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch modules.", error: err.message });
  }
}

// GET /api/modules/:id
async function getModuleById(req, res) {
  try {
    const mod = await Module.findById(req.params.id);
    if (!mod) {
      return res.status(404).json({ message: "Module not found." });
    }
    res.status(200).json(mod);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch module.", error: err.message });
  }
}

module.exports = { createModule, getModulesForCourse, getModuleById };