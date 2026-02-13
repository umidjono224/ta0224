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
      // Agar haqiqiy backend bo'lsa
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        telefon: '+998' + email,
        password
      });

      // Token saqlash
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem('adminName', response.data.user.nomi);

      onLogin(response.data.user.nomi);
    } catch (err) {
      // Demo rejimda
      if (email === 'admin@taksi.com' && password === 'admin123') {
        localStorage.setItem('adminToken', 'demo_token');
        localStorage.setItem('adminName', 'Admin');
        onLogin('Admin');
      } else {
        setError('Email yoki parol noto\'g\'ri');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-blue-600 text-white p-3 rounded-lg text-3xl mb-4">
            🚕
          </div>
          <h1 className="text-3xl font-bold text-gray-900">TAKSI Admin</h1>
          <p className="text-gray-600 mt-2">Boshqaruv paneli</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Email yoki Telefon
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@taksi.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Parol
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Xato xabari */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Login tugmasi */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
          >
            <LogIn size={20} />
            {loading ? 'Kirilmoqda...' : 'Kirish'}
          </button>

          {/* Demo ma\'lumotlar */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-900">
            <p className="font-medium mb-1">Demo foydalanuvchi:</p>
            <p>Email: admin@taksi.com</p>
            <p>Parol: admin123</p>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-6">
          © 2024 TAKSI. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </div>
  );
}

export default Login;
