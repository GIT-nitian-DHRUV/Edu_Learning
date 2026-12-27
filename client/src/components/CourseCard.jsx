// client/src/components/CourseCard.jsx
import { Link } from "react-router-dom";
import Card from "./Card";

export default function CourseCard({ course, enrolled = false }) {
  const initial = course.title.charAt(0).toUpperCase();

  return (
    <Link to={`/courses/${course._id}`}>
      <Card hoverable className="h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 font-bold flex items-center justify-center">
            {initial}
          </div>
          {enrolled && (
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
              Enrolled
            </span>
          )}
        </div>

        <h3 className="font-semibold text-gray-900 leading-snug">{course.title}</h3>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2 flex-1">
          {course.description || "No description yet."}
        </p>

        {course.instructor?.name && (
          <p className="text-xs text-gray-400 mt-4 pt-3 border-t border-gray-100">
            By {course.instructor.name}
          </p>
        )}
      </Card>
    </Link>
  );
}