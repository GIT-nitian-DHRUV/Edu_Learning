// client/src/pages/CourseList.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllCourses } from "../services/courseService";
import CourseCard from "../components/CourseCard";
import Spinner from "../components/Spinner";

export default function CourseList() {
  const { currentUser } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCourses() {
      try {
        const data = await getAllCourses();
        setCourses(data);
      } catch (err) {
        setError("Failed to load courses.");
      } finally {
        setLoading(false);
      }
    }
    fetchCourses();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">All Courses</h1>

      {courses.length === 0 ? (
        <p className="text-gray-400">No courses available yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => {
            const isEnrolled = course.enrolledStudents.some(
              (s) => s._id === currentUser.id || s === currentUser.id
            );

            return (
              <CourseCard
                key={course._id}
                course={course}
                enrolled={currentUser.role === "student" && isEnrolled}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}