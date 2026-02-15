import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, DollarSign, PieChart } from 'lucide-react';
import axios from 'axios';

function Earnings() {
  const [earnings, setEarnings] = useState({
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
    total: 0,
    topDrivers: [],
  });
  const [dateRange, setDateRange] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarningsData();
  }, [dateRange]);

  const fetchEarningsData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
      
      try {
        const response = await axios.get(`${apiBaseUrl}/admin/earnings/${dateRange}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEarnings(response.data.data || response.data);
      } catch (err) {
        console.error('[v0] Earnings fetch error:', err);
        // Demo data
        setEarnings({
          today: 2450000,
          thisWeek: 16850000,
          thisMonth: 68500000,
          total: 425000000,
          topDrivers: [
            { name: 'Ahmed Hassan', earnings: 5600000, rides: 156 },
            { name: 'Ibrahim Khan', earnings: 4200000, rides: 128 },
            { name: 'Mohammad Ali', earnings: 3800000, rides: 112 },
            { name: 'Khalid Ahmed', earnings: 2950000, rides: 89 },
          ],
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const EarningsCard = ({ label, amount, trend }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <p className="text-gray-400 text-sm mb-2">{label}</p>
      <p className="text-3xl font-bold text-white">₩{(amount / 1000000).toFixed(1)}M</p>
      {trend && <p className="text-green-400 text-xs mt-2">↑ {trend}</p>}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <DollarSign size={32} className="text-orange-400" />
          Earnings & Revenue
        </h2>
        <p className="text-gray-400 mt-2">Platform revenue and driver earnings overview</p>
      </div>

      {/* Date Range Filter */}
      <div className="flex gap-2">
        {[
          { value: 'today', label: 'Today' },
          { value: 'week', label: 'This Week' },
          { value: 'month', label: 'This Month' },
          { value: 'all', label: 'All Time' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => setDateRange(option.value)}
            className={`px-4 py-2 rounded-lg transition ${
              dateRange === option.value
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-medium'
                : 'bg-gray-800 border border-gray-700 text-gray-300 hover:border-gray-600'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <EarningsCard label="Today's Revenue" amount={earnings.today} trend="+12%" />
        <EarningsCard label="This Week" amount={earnings.thisWeek} trend="+8%" />
        <EarningsCard label="This Month" amount={earnings.thisMonth} trend="+15%" />
        <EarningsCard label="Total Earnings" amount={earnings.total} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Breakdown */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <PieChart size={20} className="text-blue-400" />
            Revenue Breakdown
          </h3>
          <div className="space-y-4">
            {[
              { label: 'Ride Fares', percentage: 65, amount: '₩27.6M' },
              { label: 'Platform Commission', percentage: 20, amount: '₩8.5M' },
              { label: 'Bonuses & Incentives', percentage: 10, amount: '₩4.2M' },
              { label: 'Premium Services', percentage: 5, amount: '₩2.1M' },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400 text-sm">{item.label}</span>
                  <span className="text-white font-medium text-sm">{item.amount}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Stats */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6">Key Metrics</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gray-700/30 rounded-lg">
              <p className="text-gray-400 text-sm">Avg Ride Value</p>
              <p className="text-2xl font-bold text-white mt-1">₩96,500</p>
            </div>
            <div className="p-4 bg-gray-700/30 rounded-lg">
              <p className="text-gray-400 text-sm">Total Rides</p>
              <p className="text-2xl font-bold text-white mt-1">2,847</p>
            </div>
            <div className="p-4 bg-gray-700/30 rounded-lg">
              <p className="text-gray-400 text-sm">Active Drivers</p>
              <p className="text-2xl font-bold text-white mt-1">89</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Drivers by Earnings */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
          <TrendingUp size={20} className="text-green-400" />
          Top Earning Drivers
        </h3>
        <div className="space-y-3">
          {earnings.topDrivers && earnings.topDrivers.length > 0 ? (
            earnings.topDrivers.map((driver, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center font-bold text-gray-900">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-white font-medium">{driver.name}</p>
                    <p className="text-gray-400 text-xs">{driver.rides} rides</p>
                  </div>
                </div>
                <p className="text-orange-400 font-bold">₩{(driver.earnings / 1000000).toFixed(1)}M</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No earnings data available</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Earnings;
