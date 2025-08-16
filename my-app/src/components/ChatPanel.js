import { X } from "lucide-react";

export default function ChatPanel({ onClose }) {
  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg border-l border-gray-200 flex flex-col z-50 animate-slideIn">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold">Chat with Bot</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <X size={20} />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm text-gray-700">
        <div className="bg-gray-100 p-2 rounded-lg w-fit">Hello! 👋</div>
        <div className="bg-blue-500 text-white p-2 rounded-lg w-fit self-end ml-auto">
          Hi Bot
        </div>
      </div>

      {/* Input bar */}
      <div className="p-3 border-t border-gray-200 flex">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button className="ml-2 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600">
          Send
        </button>
      </div>
    </div>
  );
}
