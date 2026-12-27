// client/src/pages/ModuleDetail.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getModuleById } from "../services/moduleService";
import { getLecturesForModule } from "../services/lectureService";
import Card from "../components/Card";
import Spinner from "../components/Spinner";

export default function ModuleDetail() {
  const { courseId, moduleId } = useParams();
  const [mod, setMod] = useState(null);
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAll() {
      try {
        const [modData, lectureData] = await Promise.all([
          getModuleById(moduleId),
          getLecturesForModule(moduleId),
        ]);
        setMod(modData);
        setLectures(lectureData.sort((a, b) => a.order - b.order));
      } catch (err) {
        setError("Failed to load module.");
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [moduleId]);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!mod) return <p className="text-red-600">Module not found.</p>;

  return (
    <div>
      <Link to={`/courses/${courseId}`} className="text-sm text-blue-600 hover:underline">
        ← Back to course
      </Link>

      <h1 className="text-2xl font-bold text-gray-800 mt-2 mb-6">{mod.title}</h1>

      {lectures.length === 0 ? (
        <p className="text-gray-400">No lectures added yet.</p>
      ) : (
        <div className="space-y-3">
          {lectures.map((lec) => (
            <Link key={lec._id} to={`/courses/${courseId}/modules/${moduleId}/lectures/${lec._id}`}>
              <Card hoverable>
                <span className="font-medium text-gray-800">
                  {lec.order}. {lec.title}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}