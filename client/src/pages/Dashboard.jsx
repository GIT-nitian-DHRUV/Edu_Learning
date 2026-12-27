// client/src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllCourses } from "../services/courseService";
import CourseCard from "../components/CourseCard";
import Spinner from "../components/Spinner";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCourses() {
      try {
        const allCourses = await getAllCourses();
        setCourses(filterCoursesForUser(allCourses, currentUser));
      } catch (err) {
        setError("Failed to load courses.");
      } finally {
        setLoading(false);
      }
    }
    fetchCourses();
  }, [currentUser]); // re-run if the logged-in user changes

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Welcome, {currentUser.name}
      </h1>
      <p className="text-gray-500 mb-6 capitalize">Role: {currentUser.role}</p>

      <h2 className="text-lg font-semibold text-gray-700 mb-3">
        {currentUser.role === "student" ? "Enrolled Courses" : "Your Courses"}
      </h2>

      {courses.length === 0 ? (
        <p className="text-gray-400">No courses yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

function filterCoursesForUser(courses, user) {
  if (user.role === "student") {
    return courses.filter((c) => c.enrolledStudents.some((s) => s._id === user.id || s === user.id));
  }
  if (user.role === "instructor") {
    return courses.filter((c) => c.instructor._id === user.id || c.instructor === user.id);
  }
  return courses; // admin sees all
}