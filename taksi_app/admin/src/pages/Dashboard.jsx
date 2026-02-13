import React, { useState, useEffect } from 'react';
import { Users, Zap, DollarSign, TrendingUp } from 'lucide-react';
import axios from 'axios';

function Dashboard() {
  const [stats, setStats] = useState({
    haydovchilar: { umumiy: 0, online: 0, offline: 0 },
    buyurtmalar: { umumiy: 0, bugun: 0, yakunlangan: 0 },
    daromad: { bugun: 0, umumiy: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get(
        'http://localhost:3000/api/admin/dashboard',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setStats(response.data.data);
    } catch (error) {
      console.error('Dashboard ma\'lumotlari olinmadi:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white rounded-lg shadow p-6 flex items-start gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <div>
        <p className="text-gray-600 text-sm">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Sarlavha */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Bosh sahifa</h2>
        <p className="text-gray-600 mt-2">TAKSI platformasining real-vaqt statistikasi</p>
      </div>

      {/* Statistika kartalar */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Haydovchilar */}
        <StatCard
          icon={Users}
          label="Umumiy haydovchilar"
          value={stats.haydovchilar.umumiy}
          color="bg-blue-500"
        />

        {/* Online haydovchilar */}
        <StatCard
          icon={Users}
          label="Online haydovchilar"
          value={stats.haydovchilar.online}
          color="bg-green-500"
        />

        {/* Buyurtmalar */}
        <StatCard
          icon={Zap}
          label="Umumiy buyurtmalar"
          value={stats.buyurtmalar.umumiy}
          color="bg-purple-500"
        />

        {/* Daromad */}
        <StatCard
          icon={DollarSign}
          label="Bugun daromad"
          value={`${stats.daromad.bugun.toLocaleString()} so'm`}
          color="bg-orange-500"
        />
      </div>

      {/* Qo'shimcha statistika */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Buyurtmalar */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Buyurtmalar statistikasi</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Bugun qilingan</span>
              <span className="text-xl font-bold text-gray-900">{stats.buyurtmalar.bugun}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Yakunlangan</span>
              <span className="text-xl font-bold text-green-600">{stats.buyurtmalar.yakunlangan}</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500"
                style={{
                  width: `${(stats.buyurtmalar.yakunlangan / stats.buyurtmalar.umumiy) * 100 || 0}%`
                }}
              />
            </div>
          </div>
        </div>

        {/* Daromad */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Daromad statistikasi</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Bugun</span>
              <span className="text-xl font-bold text-orange-600">
                {stats.daromad.bugun.toLocaleString()} so'm
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Umumiy</span>
              <span className="text-xl font-bold text-gray-900">
                {stats.daromad.umumiy.toLocaleString()} so'm
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Haftalik o'rtacha: {Math.round(stats.daromad.bugun * 7).toLocaleString()} so'm
            </p>
          </div>
        </div>
      </div>

      {/* Tezkor amallar */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-bold text-blue-900 mb-4">Tezkor amallar</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition">
            Yangi haydovchi qo'shish
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition">
            Narxlarni o'zgartirish
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition">
            Hisobotni ko'rish
          </button>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition">
            Sozlamalar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
