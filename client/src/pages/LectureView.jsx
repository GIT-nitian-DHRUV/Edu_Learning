// client/src/pages/LectureView.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getLectureById } from "../services/lectureService";
import Spinner from "../components/Spinner";

export default function LectureView() {
  const { courseId, moduleId, lectureId } = useParams();
  const [lecture, setLecture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLecture() {
      try {
        const data = await getLectureById(lectureId);
        setLecture(data);
      } catch (err) {
        setError("Failed to load lecture.");
      } finally {
        setLoading(false);
      }
    }
    fetchLecture();
  }, [lectureId]);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!lecture) return <p className="text-red-600">Lecture not found.</p>;

  return (
    <div>
      <Link
        to={`/courses/${courseId}/modules/${moduleId}`}
        className="text-sm text-blue-600 hover:underline"
      >
        ← Back to module
      </Link>

      <h1 className="text-2xl font-bold text-gray-800 mt-2 mb-4">{lecture.title}</h1>

      <div className="aspect-video w-full max-w-3xl bg-black rounded-lg overflow-hidden">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${lecture.youtubeId}`}
          title={lecture.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}