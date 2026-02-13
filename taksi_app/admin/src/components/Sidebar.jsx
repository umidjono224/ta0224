import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Zap,
  DollarSign,
  BarChart3,
  Settings,
  X
} from 'lucide-react';

function Sidebar({ open, onClose }) {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Bosh sahifa', icon: LayoutDashboard },
    { path: '/drivers', label: 'Haydovchilar', icon: Users },
    { path: '/rides', label: 'Buyurtmalar', icon: Zap },
    { path: '/earnings', label: 'Daromadlar', icon: DollarSign },
    { path: '/statistics', label: 'Statistika', icon: BarChart3 },
    { path: '/settings', label: 'Sozlamalar', icon: Settings },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">🚕 TAKSI</h2>
            <button
              onClick={onClose}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
          <p className="text-gray-400 text-sm mt-2">Admin Paneli</p>
        </div>

        <nav className="p-6 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Version */}
        <div className="absolute bottom-6 left-6 right-6 text-center">
          <p className="text-gray-500 text-xs">v1.0.0</p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
