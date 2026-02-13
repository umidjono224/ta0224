import React from 'react';
import { Menu, LogOut, Bell, Settings } from 'lucide-react';

function Navbar({ adminName, onLogout, onMenuClick }) {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="text-gray-600 hover:text-gray-900"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">TAKSI - Admin</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Bildirishnomalar */}
        <button className="relative text-gray-600 hover:text-gray-900">
          <Bell size={20} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span>
        </button>

        {/* Admin info */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
          <div>
            <p className="text-sm font-medium text-gray-900">{adminName}</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {adminName.charAt(0)}
          </div>
        </div>

        {/* Chiqish */}
        <button
          onClick={onLogout}
          className="text-gray-600 hover:text-red-600 transition-colors"
          title="Chiqish"
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
