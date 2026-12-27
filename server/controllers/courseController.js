// server/controllers/courseController.js
const Course = require("../models/Course");

// POST /api/courses  (instructor/admin only)
async function createCourse(req, res) {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required." });
    }

    const course = await Course.create({
      title,
      description,
      instructor: req.user.id, // comes from the JWT via `protect` middleware
      enrolledStudents: [],
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: "Failed to create course.", error: err.message });
  }
}

// GET /api/courses  (any logged-in user — everyone can browse)
async function getAllCourses(req, res) {
  try {
    const courses = await Course.find().populate("instructor", "name email");
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch courses.", error: err.message });
  }
}

// GET /api/courses/:id
async function getCourseById(req, res) {
  try {
    const course = await Course.findById(req.params.id).populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    res.status(200).json(course);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch course.", error: err.message });
  }
}

// POST /api/courses/:id/enroll  (student only)
async function enrollInCourse(req, res) {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    const alreadyEnrolled = course.enrolledStudents.some(
      (studentId) => studentId.toString() === req.user.id
    );

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled in this course." });
    }

    course.enrolledStudents.push(req.user.id);
    await course.save();

    res.status(200).json(course);
  } catch (err) {
    res.status(500).json({ message: "Failed to enroll.", error: err.message });
  }
}

module.exports = { createCourse, getAllCourses, getCourseById, enrollInCourse };