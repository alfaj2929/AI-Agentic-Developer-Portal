import React from "react";
import {
  Home,
  LayoutGrid,
  Settings,
  Bell,
  ChevronDown,
  Search
} from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between p-4 shadow bg-white">
      {/* Left: Logo and Menu */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-xl font-semibold text-blue-700">
          <span className="text-lg font-semibold mb-4 text-blue-700">⚓</span>
          Developer Experience
        </div>

        <div className="flex items-center gap-4 text-gray-600">
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer">
            <Home size={16} className="hover:text-blue-600" /> <span>Home</span>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer">
            <LayoutGrid size={16} className="hover:text-blue-600" /> <span>Catalog</span>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-600 cursor-pointer">
            <Settings size={16} className="hover:text-blue-600" /> <span>Settings</span>
          </div>
        </div>
      </div>

      {/* Right: Search, Builder, Notification, User */}
      <div className="flex items-center gap-4">
        <div className="flex items-center px-3 py-1 bg-gray-100 rounded-full">
          <Search size={16} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search"
            className="ml-2 bg-transparent outline-none text-sm"
          />
        </div>

        <button className="px-3 py-1 border rounded-md hover:bg-gray-100 text-sm">
          Builder
        </button>

        <div className="relative">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full px-1">
            3
          </span>
        </div>

        <div className="flex items-center justify-center w-8 h-8 text-white bg-blue-600 rounded-full">
          U
        </div>
        <ChevronDown size={16} className="text-gray-500" />
      </div>
    </div>
  );
}
