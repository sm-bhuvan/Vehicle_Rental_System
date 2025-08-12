import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🚗</span>
          <span className="font-bold text-xl">BARS Wheels</span>
        </div>
        <div className="flex space-x-6">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/" className="hover:text-blue-600">Vehicles</a>
        </div>
        <div className="flex space-x-2">
          <Link to="/login" className="px-4 py-2 border rounded">Login</Link>
          <Link to="/signup" className="px-4 py-2 bg-blue-600 text-white rounded">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
