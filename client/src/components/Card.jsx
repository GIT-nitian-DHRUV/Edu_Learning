// client/src/components/Card.jsx
export default function Card({ children, className = "", hoverable = false }) {
  const hover = hoverable
    ? "hover:-translate-y-0.5 hover:shadow-lg hover:border-blue-200 cursor-pointer"
    : "";

  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 p-5 shadow-sm transition-all duration-200 ${hover} ${className}`}
    >
      {children}
    </div>
  );
}