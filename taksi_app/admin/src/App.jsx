import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Drivers from './pages/Drivers';
import Rides from './pages/Rides';
import Earnings from './pages/Earnings';
import Statistics from './pages/Statistics';
import Settings from './pages/Settings';
import Login from './pages/Login';
import socketService from './services/socket';
import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminName, setAdminName] = useState('Admin');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [socketConnected, setSocketConnected] = useState(false);

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsLoggedIn(true);
      const name = localStorage.getItem('adminName');
      setAdminName(name || 'Admin');
    }
  }, []);

  // Initialize Socket.io connection when logged in
  useEffect(() => {
    if (isLoggedIn) {
      const token = localStorage.getItem('adminToken');
      if (token) {
        const socket = socketService.connect(token);
        
        // Listen for connection events
        socket.on('connect', () => {
          console.log('[v0] Socket connected to server');
          setSocketConnected(true);
        });

        socket.on('disconnect', () => {
          console.log('[v0] Socket disconnected from server');
          setSocketConnected(false);
        });

        socket.on('error', (error) => {
          console.error('[v0] Socket error:', error);
        });

        return () => {
          // Cleanup on unmount is handled by socket service
        };
      }
    } else {
      // Disconnect socket when logging out
      socketService.disconnect();
      setSocketConnected(false);
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
    socketService.disconnect();
    setIsLoggedIn(false);
    setSocketConnected(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={(name) => {
      setIsLoggedIn(true);
      setAdminName(name);
    }} />;
  }

  return (
    <Router>
      <div className="flex h-screen bg-gray-900">
        {/* Sidebar - hidden on mobile, shown on desktop */}
        <div className="hidden md:block">
          <Sidebar open={true} onClose={() => setSidebarOpen(false)} />
        </div>

        {/* Mobile Sidebar */}
        <div className="md:hidden">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Navbar */}
          <Navbar 
            adminName={adminName} 
            onLogout={handleLogout}
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          />

          {/* Routes */}
          <main className="flex-1 overflow-auto p-6 md:p-8 bg-gray-900">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/drivers" element={<Drivers />} />
              <Route path="/rides" element={<Rides />} />
              <Route path="/earnings" element={<Earnings />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
