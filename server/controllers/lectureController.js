// server/controllers/lectureController.js
const Lecture = require("../models/Lecture");
const Module = require("../models/module");
const Course = require("../models/Course");

// small reusable helper: given a moduleId, find its course and check ownership
async function checkModuleOwnership(moduleId, user) {
  const mod = await Module.findById(moduleId);
  if (!mod) {
    return { error: "Module not found.", status: 404 };
  }

  const course = await Course.findById(mod.course);
  if (!course) {
    return { error: "Parent course not found.", status: 404 };
  }

  if (user.role !== "admin" && course.instructor.toString() !== user.id) {
    return { error: "You don't own this course.", status: 403 };
  }

  return { mod, course }; // no error — ownership confirmed
}

// POST /api/modules/:moduleId/lectures  (instructor/admin, must own the parent course)
async function createLecture(req, res) {
  try {
    const { moduleId } = req.params;
    const { title, youtubeId, order } = req.body;

    if (!title || !youtubeId) {
      return res.status(400).json({ message: "Title and youtubeId are required." });
    }

    const check = await checkModuleOwnership(moduleId, req.user);
    if (check.error) {
      return res.status(check.status).json({ message: check.error });
    }

    const lecture = await Lecture.create({
      title,
      youtubeId,
      module: moduleId,
      order: order || 1,
    });

    res.status(201).json(lecture);
  } catch (err) {
    res.status(500).json({ message: "Failed to create lecture.", error: err.message });
  }
}

// GET /api/modules/:moduleId/lectures
async function getLecturesForModule(req, res) {
  try {
    const lectures = await Lecture.find({ module: req.params.moduleId }).sort("order");
    res.status(200).json(lectures);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch lectures.", error: err.message });
  }
}

// GET /api/lectures/:id
async function getLectureById(req, res) {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found." });
    }
    res.status(200).json(lecture);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch lecture.", error: err.message });
  }
}

module.exports = { createLecture, getLecturesForModule, getLectureById };