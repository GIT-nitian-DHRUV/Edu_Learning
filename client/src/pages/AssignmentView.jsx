// client/src/pages/AssignmentView.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAssignmentById } from "../services/assignmentService";
import {
  submitAssignment,
  getMySubmission,
  getAllSubmissionsForAssignment,
  gradeSubmission,
} from "../services/submissionService";
import Card from "../components/Card";
import Button from "../components/Button";
import Spinner from "../components/Spinner";

export default function AssignmentView() {
  const { courseId, assignmentId } = useParams();
  const { currentUser } = useAuth();

  const [assignment, setAssignment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // student-only state
  const [mySubmission, setMySubmission] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // instructor-only state
  const [allSubmissions, setAllSubmissions] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const assignmentData = await getAssignmentById(assignmentId);
        setAssignment(assignmentData);

        if (currentUser.role === "student") {
          try {
            const sub = await getMySubmission(assignmentId);
            setMySubmission(sub);
          } catch (err) {
            // 404 here just means "haven't submitted yet" — not a real error
            if (err.response?.status !== 404) throw err;
          }
        } else if (currentUser.role === "instructor" || currentUser.role === "admin") {
          const subs = await getAllSubmissionsForAssignment(assignmentId);
          setAllSubmissions(subs);
        }
      } catch (err) {
        setError("Failed to load assignment.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [assignmentId, currentUser.role]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError("");
    if (!fileUrl.trim()) return;
    setSubmitting(true);
    try {
      const newSub = await submitAssignment(assignmentId, { fileUrl });
      setMySubmission(newSub);
    } catch (err) {
      setSubmitError(err.response?.data?.message || "Failed to submit.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGrade(submissionId, score) {
    try {
      const updated = await gradeSubmission(submissionId, Number(score));
      // replace just that one submission in the list with its updated version
      setAllSubmissions((prev) =>
        prev.map((s) => (s._id === submissionId ? updated : s))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to grade."); // simple for now — fine at this stage
    }
  }

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!assignment) return <p className="text-red-600">Assignment not found.</p>;

  return (
    <div>
      <Link to={`/courses/${courseId}`} className="text-sm text-blue-600 hover:underline">
        ← Back to course
      </Link>

      <h1 className="text-2xl font-bold text-gray-800 mt-2">{assignment.title}</h1>
      <p className="text-gray-500 mt-1">{assignment.description}</p>
      <p className="text-sm text-gray-400 mt-1">
        Due {new Date(assignment.dueDate).toLocaleDateString()} · Max score {assignment.maxScore}
      </p>

      {currentUser.role === "student" && (
        <Card className="mt-6 max-w-md">
          {mySubmission ? (
            <div>
              <p className="text-sm text-green-700 font-medium">
                ✓ Submitted: {mySubmission.fileUrl}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Score: {mySubmission.score !== null ? mySubmission.score : "Not graded yet"}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File name (placeholder for real upload)
                </label>
                <input
                  type="text"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  placeholder="solution.pdf"
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {submitError && <p className="text-sm text-red-600">{submitError}</p>}
              <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Assignment"}
              </Button>
            </form>
          )}
        </Card>
      )}

      {(currentUser.role === "instructor" || currentUser.role === "admin") && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Submissions</h2>
          {allSubmissions.length === 0 ? (
            <p className="text-gray-400">No submissions yet.</p>
          ) : (
            <div className="space-y-3">
              {allSubmissions.map((sub) => (
                <SubmissionRow key={sub._id} submission={sub} onGrade={handleGrade} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// separated into its own small component so the grading input has its own local state
// without needing a parent re-render on every keystroke
function SubmissionRow({ submission, onGrade }) {
  const [score, setScore] = useState(submission.score ?? "");

  return (
    <Card className="flex items-center justify-between gap-4">
      <div>
        <p className="font-medium text-gray-800">{submission.student.name}</p>
        <p className="text-xs text-gray-400">{submission.fileUrl}</p>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          className="w-20 border rounded-md px-2 py-1 text-sm"
          placeholder="Score"
        />
        <Button variant="secondary" onClick={() => onGrade(submission._id, score)}>
          Save
        </Button>
      </div>
    </Card>
  );
}