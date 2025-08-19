// src/pages/LandingPage.js
import { useNavigate } from "react-router-dom";
import { MessageCircle } from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen flex flex-col justify-center items-center text-center px-6">
      {/* Hero Section */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
        Welcome to <span className="text-blue-600">BARS Wheels</span> 🚗🏍️
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
        Rent premium cars and bikes at the best prices. Explore our wide
        selection of vehicles and let our <span className="font-semibold text-blue-600">AI-powered chatbot</span> 
        help you find your perfect ride instantly.
      </p>

      {/* Buttons */}
      <div className="flex space-x-4 mb-12">
        <button
          onClick={() => navigate("/login")}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 transition"
        >
          Login
        </button>
        <button
          onClick={() => navigate("/signup")}
          className="px-6 py-3 rounded-xl border border-blue-600 text-blue-600 font-semibold shadow-md hover:bg-blue-50 transition"
        >
          Sign Up
        </button>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2">🚘 Premium Cars</h3>
          <p className="text-gray-600">Choose from luxury sedans, SUVs, and more for a smooth journey.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2">🏍️ Bikes & Scooters</h3>
          <p className="text-gray-600">Affordable and convenient two-wheelers for quick rides.</p>
        </div>
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center">
            <MessageCircle className="w-6 h-6 text-blue-600 mr-2" /> Smart Chatbot
          </h3>
          <p className="text-gray-600">
            Get instant assistance from our AI-powered chatbot anytime, anywhere.
          </p>
        </div>
      </div>
    </div>
  );
}
