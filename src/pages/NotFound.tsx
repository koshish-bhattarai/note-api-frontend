import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-gray-600 mb-6">Page not found.</p>
      <Link to="/notes" className="text-blue-600 hover:underline">
        Go to Notes
      </Link>
    </div>
  );
}
