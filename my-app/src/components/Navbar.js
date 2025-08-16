import { useState } from "react";
import ChatPanel from "./ChatPanel";

export default function Navbar() {
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🚗</span>
            <span className="font-bold text-xl">BARS Wheels</span>
          </div>
          <div className="flex space-x-6">
            <a href="/" className="hover:text-blue-600">Home</a>
            <button 
              onClick={() => setShowChat(!showChat)} 
              className="hover:text-blue-600"
            >
              Chat
            </button>
          </div>
        </div>
      </nav>

      {showChat && <ChatPanel onClose={() => setShowChat(false)} />}
    </>
  );
}
