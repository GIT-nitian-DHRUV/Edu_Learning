// server/controllers/assignmentController.js
const Assignment = require("../models/Assignment");
const Course = require("../models/Course");

// small reusable helper — same pattern as checkModuleOwnership, one hop shorter
async function checkCourseOwnership(courseId, user) {
  const course = await Course.findById(courseId);
  if (!course) {
    return { error: "Course not found.", status: 404 };
  }
  if (user.role !== "admin" && course.instructor.toString() !== user.id) {
    return { error: "You don't own this course.", status: 403 };
  }
  return { course };
}

// POST /api/courses/:courseId/assignments  (instructor/admin, must own the course)
async function createAssignment(req, res) {
  try {
    const { courseId } = req.params;
    const { title, description, dueDate, maxScore } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({ message: "Title and dueDate are required." });
    }

    const check = await checkCourseOwnership(courseId, req.user);
    if (check.error) {
      return res.status(check.status).json({ message: check.error });
    }

    const assignment = await Assignment.create({
      title,
      description,
      dueDate,
      maxScore: maxScore || 100,
      course: courseId,
    });

    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: "Failed to create assignment.", error: err.message });
  }
}

// GET /api/courses/:courseId/assignments
async function getAssignmentsForCourse(req, res) {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId }).sort("dueDate");
    res.status(200).json(assignments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch assignments.", error: err.message });
  }
}

// GET /api/assignments/:id
async function getAssignmentById(req, res) {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }
    res.status(200).json(assignment);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch assignment.", error: err.message });
  }
}

module.exports = {
  createAssignment,
  getAssignmentsForCourse,
  getAssignmentById,
  checkCourseOwnership, // exported so submissionController can reuse it later
};