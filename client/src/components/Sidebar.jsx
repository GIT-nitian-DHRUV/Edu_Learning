import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  `block px-4 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
  }`;

export default function Sidebar() {
  const { currentUser } = useAuth();

  return (
    <aside className="w-56 bg-white border-r h-full p-4 space-y-1">
      <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/courses" className={linkClass}>Courses</NavLink>

      {/* role-based link: only instructors/admins see this */}
      {(currentUser?.role === "instructor" || currentUser?.role === "admin") && (
        <NavLink to="/courses/new" className={linkClass}>Create Course</NavLink>
      )}
    </aside>
  );
}