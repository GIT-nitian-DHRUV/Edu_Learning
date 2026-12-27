// server/controllers/submissionController.js
const Submission = require("../models/Submission");
const Assignment = require("../models/Assignment");
const { checkCourseOwnership } = require("./assignmentController");

// POST /api/assignments/:assignmentId/submissions  (student only — submits their own work)
async function createSubmission(req, res) {
  try {
    const { assignmentId } = req.params;
    const { fileUrl } = req.body;

    if (!fileUrl) {
      return res.status(400).json({ message: "fileUrl is required." });
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    const submission = await Submission.create({
      assignment: assignmentId,
      student: req.user.id,
      fileUrl,
    });

    res.status(201).json(submission);
  } catch (err) {
    // err.code 11000 = MongoDB's "duplicate key" error, triggered by our unique index
    if (err.code === 11000) {
      return res.status(400).json({ message: "You have already submitted this assignment." });
    }
    res.status(500).json({ message: "Failed to submit.", error: err.message });
  }
}

// GET /api/assignments/:assignmentId/submissions/mine  (student — their own submission only)
async function getMySubmission(req, res) {
  try {
    const submission = await Submission.findOne({
      assignment: req.params.assignmentId,
      student: req.user.id,
    });

    if (!submission) {
      return res.status(404).json({ message: "No submission found." });
    }

    res.status(200).json(submission);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch submission.", error: err.message });
  }
}

// GET /api/assignments/:assignmentId/submissions  (instructor/admin — all submissions, must own the course)
async function getAllSubmissionsForAssignment(req, res) {
  try {
    const { assignmentId } = req.params;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found." });
    }

    const check = await checkCourseOwnership(assignment.course, req.user);
    if (check.error) {
      return res.status(check.status).json({ message: check.error });
    }

    const submissions = await Submission.find({ assignment: assignmentId }).populate(
      "student",
      "name email"
    );

    res.status(200).json(submissions);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch submissions.", error: err.message });
  }
}

// PATCH /api/submissions/:id/grade  (instructor/admin — must own the course, via assignment)
async function gradeSubmission(req, res) {
  try {
    const { score } = req.body;

    if (score === undefined || score === null) {
      return res.status(400).json({ message: "Score is required." });
    }

    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: "Submission not found." });
    }

    const assignment = await Assignment.findById(submission.assignment);
    const check = await checkCourseOwnership(assignment.course, req.user);
    if (check.error) {
      return res.status(check.status).json({ message: check.error });
    }

    if (score > assignment.maxScore || score < 0) {
      return res.status(400).json({ message: `Score must be between 0 and ${assignment.maxScore}.` });
    }

    submission.score = score;
    await submission.save();

    res.status(200).json(submission);
  } catch (err) {
    res.status(500).json({ message: "Failed to grade submission.", error: err.message });
  }
}

module.exports = {
  createSubmission,
  getMySubmission,
  getAllSubmissionsForAssignment,
  gradeSubmission,
};