// client/src/pages/CourseDetail.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getCourseById, enrollInCourse } from "../services/courseService";
import { getModulesForCourse } from "../services/moduleService";
import { getAssignmentsForCourse } from "../services/assignmentService";
import Card from "../components/Card";
import Button from "../components/Button";
import Spinner from "../components/Spinner";

export default function CourseDetail() {
  const { courseId } = useParams();
  const { currentUser } = useAuth();

  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrolling, setEnrolling] = useState(false);
  const [enrollError, setEnrollError] = useState("");

  useEffect(() => {
    async function fetchAll() {
      try {
        const [courseData, moduleData, assignmentData] = await Promise.all([
          getCourseById(courseId),
          getModulesForCourse(courseId),
          getAssignmentsForCourse(courseId),
        ]);
        setCourse(courseData);
        setModules(moduleData.sort((a, b) => a.order - b.order));
        setAssignments(assignmentData);
      } catch (err) {
        setError("Failed to load course.");
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [courseId]);

  async function handleEnroll() {
    setEnrollError("");
    setEnrolling(true);
    try {
      const updatedCourse = await enrollInCourse(courseId);
      setCourse(updatedCourse); // reflects the new enrolledStudents list immediately
    } catch (err) {
      setEnrollError(err.response?.data?.message || "Failed to enroll.");
    } finally {
      setEnrolling(false);
    }
  }

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!course) return <p className="text-red-600">Course not found.</p>;

  const isEnrolled = course.enrolledStudents.some(
    (s) => s._id === currentUser.id || s === currentUser.id
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800">{course.title}</h1>
      <p className="text-gray-500 mt-1">{course.description}</p>

      {currentUser.role === "student" && (
        <div className="mt-4">
          {isEnrolled ? (
            <span className="text-sm text-green-700 bg-green-100 px-3 py-1 rounded-full">
              ✓ Enrolled
            </span>
          ) : (
            <>
              <Button onClick={handleEnroll} disabled={enrolling}>
                {enrolling ? "Enrolling..." : "Enroll in this course"}
              </Button>
              {enrollError && <p className="text-sm text-red-600 mt-2">{enrollError}</p>}
            </>
          )}
        </div>
      )}

      <h2 className="text-lg font-semibold text-gray-700 mt-8 mb-3">Modules</h2>
      {modules.length === 0 ? (
        <p className="text-gray-400">No modules added yet.</p>
      ) : (
        <div className="space-y-3">
          {modules.map((mod) => (
            <Link key={mod._id} to={`/courses/${courseId}/modules/${mod._id}`}>
              <Card hoverable>
                <span className="font-medium text-gray-800">
                  {mod.order}. {mod.title}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <h2 className="text-lg font-semibold text-gray-700 mt-8 mb-3">Assignments</h2>
      {assignments.length === 0 ? (
        <p className="text-gray-400">No assignments yet.</p>
      ) : (
        <div className="space-y-3">
          {assignments.map((a) => (
            <Link key={a._id} to={`/courses/${courseId}/assignments/${a._id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer flex justify-between items-center">
                <span className="font-medium text-gray-800">{a.title}</span>
                <span className="text-xs text-gray-400">
                  Due {new Date(a.dueDate).toLocaleDateString()}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}