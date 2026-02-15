import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import axios from 'axios';

function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@taksi.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Try real backend first
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
      const response = await axios.post(`${apiBaseUrl}/auth/admin-login`, {
        email,
        password
      });

      // Save token
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminName', response.data.admin?.name || email);

      onLogin(response.data.admin?.name || email);
    } catch (err) {
      // Demo mode fallback
      if (email === 'admin@taksi.com' && password === 'admin123') {
        localStorage.setItem('adminToken', 'demo_token_' + Date.now());
        localStorage.setItem('adminName', 'Admin User');
        onLogin('Admin User');
      } else {
        setError(err.response?.data?.message || 'Invalid email or password');
        console.error('[v0] Login error:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Card */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl p-8 backdrop-blur-xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-3xl font-bold text-gray-900">T</span>
            </div>
            <h1 className="text-3xl font-bold text-white">TAKSI Admin</h1>
            <p className="text-gray-400 text-sm mt-2">
              Taxi Aggregator Management System
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@taksi.com"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-900/30 border border-red-700/50 rounded-lg text-red-200 text-sm flex items-start gap-2">
                <span className="text-red-400 font-bold">!</span>
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-lg hover:shadow-lg hover:shadow-orange-500/20 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-800 text-gray-400">Demo Credentials</span>
            </div>
          </div>

          {/* Demo Info */}
          <div className="bg-gray-700/30 border border-gray-700 rounded-lg p-4 space-y-2 text-xs">
            <p className="text-gray-400">
              <span className="text-gray-300 font-medium">Email:</span> admin@taksi.com
            </p>
            <p className="text-gray-400">
              <span className="text-gray-300 font-medium">Password:</span> admin123
            </p>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-500 text-xs mt-6">
            © 2024 TAKSI. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
