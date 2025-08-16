// src/pages/LandingPage.js
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold mb-4">Welcome to BARS Wheels 🚗🏍️</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-2xl">
        We provide premium rental cars and bikes at the best prices.
        Choose from a wide selection of vehicles to make your journey smooth and enjoyable.
      </p>
      <div className="space-x-4">
        <Link
          to="/login"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg shadow hover:bg-blue-50"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
}
