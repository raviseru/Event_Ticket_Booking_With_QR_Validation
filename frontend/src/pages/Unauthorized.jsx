import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <h2 className="text-3xl font-bold text-red-600 mb-3">
          Access Denied 🚫
        </h2>
        <p className="text-gray-600 mb-6">
          You do not have permission to access this page.
        </p>
        <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Go to Home
        </Link>
      </div>
    </div>
  );
}
