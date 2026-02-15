import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Navigation } from 'lucide-react';

function Statistics() {
  const [timeRange, setTimeRange] = useState('week');

  const StatBox = ({ label, value, unit, icon: Icon, color }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">{label}</p>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
          <p className="text-gray-500 text-xs mt-2">{unit}</p>
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${color} bg-opacity-10`}>
          <Icon size={24} className={color} />
        </div>
      </div>
    </div>
  );

  const ChartBar = ({ label, percentage, value }) => (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className="text-white font-medium text-sm">{value}</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <BarChart3 size={32} className="text-purple-400" />
          Platform Statistics
        </h2>
        <p className="text-gray-400 mt-2">Detailed analytics and performance metrics</p>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2">
        {['day', 'week', 'month', 'year'].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 rounded-lg transition capitalize ${
              timeRange === range
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium'
                : 'bg-gray-800 border border-gray-700 text-gray-300 hover:border-gray-600'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBox
          label="Total Rides"
          value="2,847"
          unit="this month"
          icon={Navigation}
          color="text-green-400"
        />
        <StatBox
          label="Active Users"
          value="12,456"
          unit="online now"
          icon={Users}
          color="text-blue-400"
        />
        <StatBox
          label="Avg Rating"
          value="4.7"
          unit="out of 5.0"
          icon={TrendingUp}
          color="text-yellow-400"
        />
        <StatBox
          label="Growth Rate"
          value="+18.5%"
          unit="month over month"
          icon={TrendingUp}
          color="text-orange-400"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ride Distribution */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6">Ride Distribution</h3>
          <div className="space-y-4">
            <ChartBar label="Completed" percentage={85} value="2,421 rides" />
            <ChartBar label="Cancelled" percentage={10} value="284 rides" />
            <ChartBar label="Pending" percentage={5} value="142 rides" />
          </div>
        </div>

        {/* Peak Hours */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6">Peak Hours</h3>
          <div className="space-y-4">
            <ChartBar label="6-9 AM" percentage={72} value="High demand" />
            <ChartBar label="12-2 PM" percentage={65} value="Moderate demand" />
            <ChartBar label="5-8 PM" percentage={88} value="Very high demand" />
          </div>
        </div>

        {/* User Retention */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6">User Retention</h3>
          <div className="space-y-4">
            <ChartBar label="New Users" percentage={45} value="18% of total" />
            <ChartBar label="Returning Users" percentage={82} value="72% of total" />
            <ChartBar label="Loyal Users" percentage={68} value="10% of total" />
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6">Device Breakdown</h3>
          <div className="space-y-4">
            <ChartBar label="Mobile Users" percentage={78} value="9,876 users" />
            <ChartBar label="Web Users" percentage={15} value="1,892 users" />
            <ChartBar label="Desktop Users" percentage={7} value="885 users" />
          </div>
        </div>
      </div>

      {/* Geographic Distribution */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-6">Geographic Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { city: 'Downtown Doha', rides: 856, percentage: 30 },
            { city: 'West Bay', rides: 612, percentage: 21 },
            { city: 'Lusail', rides: 485, percentage: 17 },
            { city: 'Al Rayyan', rides: 456, percentage: 16 },
            { city: 'Al Wakrah', rides: 285, percentage: 10 },
            { city: 'Um Salal', rides: 173, percentage: 6 },
          ].map((location, idx) => (
            <div key={idx} className="p-4 bg-gray-700/30 rounded-lg">
              <p className="text-white font-medium text-sm mb-3">{location.city}</p>
              <div className="h-2 bg-gray-600 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                  style={{ width: `${location.percentage}%` }}
                />
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">{location.rides} rides</span>
                <span className="text-blue-400">{location.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Statistics;
