// src/App.js
import React, { useState } from "react";
import Navbar from "./components/ui/navbar";
import CatalogStepper from "./components/ui/CatlongStepper";

function App() {
  const [showStepper, setShowStepper] = useState(false);

  const handleSendClick = () => {
    setShowStepper(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Main Dashboard Content */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Section - Ask AI Agent */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-blue-700">Ask AI Agent</h2>

          <p className="text-sm text-gray-500 mb-2">
            Ask anything on your tasks and pull requests
          </p>

          {/* Suggested Questions */}
          <div className="mt-6 space-y-3">
            {["Create Jira Stories", "Connect to Jira"].map((question, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 border rounded-md bg-white shadow-sm hover:shadow-md cursor-pointer"
              >
                <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.544 0-2.988-.374-4.226-1.035L3 20l1.278-3.416C3.46 15.16 3 13.624 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <span className="text-sm text-blue-600">{question}</span>
              </div>
            ))}
          </div>

          {/* Input Box and Send Button */}
          <div className="flex gap-2 mt-6">
            <input
              type="text"
              placeholder="Ask anything"
              className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              onClick={handleSendClick}
            >
              Send
            </button>
          </div>
        </div>

        {/* Right Section - Jira Stories Wizard */}
        {showStepper && (
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">
              Jira Stories Wizard
            </h2>
            <div className="mt-4">
              <CatalogStepper />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
