// client/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CourseList from "./pages/CourseList";
import CourseDetails from "./pages/CourseDetails";
import ModuleDetail from "./pages/ModuleDetail";
import LecturesDetail from "./pages/LectureView";
import AssignmentView from "./pages/AssignmentView";
import Register from "./pages/Register";
import CreateCourse from "./pages/CreateCourse";
import NotFoundPage from "./pages/NotFoundPage";

// blocks access to a route if nobody is "logged in"
function PrivateRoute({ children }) {
  const { currentUser,loading } = useAuth();
  if (loading){
    return (
      <div className = "h-screen flex items-center justify-center">
        <p className = "text-gray-400">Loading...</p>
      </div>
    );

}
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/courses"
        element={
          <PrivateRoute>
            <CourseList />
          </PrivateRoute>
        }
      />

      <Route
        path="/courses/new"
        element={
          <PrivateRoute>
            <CreateCourse />
          </PrivateRoute>
        }
      />

      <Route
        path="/courses/:courseId"
        element={
          <PrivateRoute>
            <CourseDetails />
          </PrivateRoute>
        }
      />

      <Route
        path="/courses/:courseId/modules/:moduleId"
        element={
          <PrivateRoute>
            <ModuleDetail />
          </PrivateRoute>
        }
      />

      <Route
        path="/courses/:courseId/modules/:moduleId/lectures/:lectureId"
        element={
          <PrivateRoute>
            <LecturesDetail />
          </PrivateRoute>
        }
      />

      <Route
        path="/courses/:courseId/assignments/:assignmentId"
        element={
          <PrivateRoute>
            <AssignmentView />
          </PrivateRoute>
        }
      />

      {/* fallback: unknown URL -> dashboard */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
