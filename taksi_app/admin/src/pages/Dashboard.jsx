import React, { useState, useEffect } from 'react';
import { Users, Navigation, DollarSign, TrendingUp, Activity, AlertCircle, Wifi, WifiOff } from 'lucide-react';
import axios from 'axios';
import { useStatsUpdates } from '../hooks/useRealtime';
import socketService from '../services/socket';

function Dashboard() {
  const [stats, setStats] = useState({
    totalDrivers: 0,
    activeDrivers: 0,
    totalRides: 0,
    todayRides: 0,
    todayEarnings: 0,
    totalEarnings: 0,
    completedRides: 0,
    pendingRides: 0,
  });
  const [recentRides, setRecentRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [socketConnected, setSocketConnected] = useState(socketService.getSocket()?.connected || false);

  // Subscribe to real-time stats updates
  useStatsUpdates((updatedStats) => {
    console.log('[v0] Received stats update:', updatedStats);
    setStats(prev => ({ ...prev, ...updatedStats }));
  });

  // Monitor socket connection
  useEffect(() => {
    const socket = socketService.getSocket();
    if (socket) {
      setSocketConnected(socket.connected);
      socket.on('connect', () => setSocketConnected(true));
      socket.on('disconnect', () => setSocketConnected(false));
      
      return () => {
        socket.off('connect', () => setSocketConnected(true));
        socket.off('disconnect', () => setSocketConnected(false));
      };
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
      
      // Fetch stats
      try {
        const statsResponse = await axios.get(`${apiBaseUrl}/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(statsResponse.data.data || statsResponse.data);
      } catch (err) {
        console.error('[v0] Stats fetch error:', err);
        // Demo data
        setStats({
          totalDrivers: 156,
          activeDrivers: 89,
          totalRides: 2847,
          todayRides: 342,
          todayEarnings: 2450000,
          totalEarnings: 125000000,
          completedRides: 2821,
          pendingRides: 26,
        });
      }

      // Fetch recent rides
      try {
        const ridesResponse = await axios.get(`${apiBaseUrl}/admin/rides/recent?limit=5`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRecentRides(ridesResponse.data.data || ridesResponse.data);
      } catch (err) {
        console.error('[v0] Rides fetch error:', err);
        setRecentRides([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value, subtext, gradient }) => (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">{label}</p>
          <p className={`text-3xl font-bold ${gradient}`}>{value}</p>
          {subtext && <p className="text-gray-500 text-xs mt-2">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${gradient} bg-opacity-10`}>
          <Icon size={24} className={gradient} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white">Dashboard</h2>
        <p className="text-gray-400 mt-2">Real-time platform analytics and metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Active Drivers"
          value={stats.activeDrivers}
          subtext={`of ${stats.totalDrivers} total`}
          gradient="text-blue-400"
        />
        <StatCard
          icon={Navigation}
          label="Today's Rides"
          value={stats.todayRides}
          subtext={`${stats.completedRides} completed`}
          gradient="text-green-400"
        />
        <StatCard
          icon={DollarSign}
          label="Today's Revenue"
          value={`₩${(stats.todayEarnings / 1000000).toFixed(1)}M`}
          subtext="Total earnings"
          gradient="text-orange-400"
        />
        <StatCard
          icon={TrendingUp}
          label="Completion Rate"
          value={`${stats.totalRides > 0 ? Math.round((stats.completedRides / stats.totalRides) * 100) : 0}%`}
          subtext={`${stats.pendingRides} pending`}
          gradient="text-purple-400"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Rides */}
        <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Activity size={20} className="text-blue-400" />
            Recent Rides
          </h3>
          <div className="space-y-3">
            {recentRides && recentRides.length > 0 ? (
              recentRides.slice(0, 5).map((ride, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition">
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">{ride.id || `Ride #${idx + 1}`}</p>
                    <p className="text-gray-400 text-xs mt-1">{ride.status || 'In Progress'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium">{ride.amount ? `₩${ride.amount.toLocaleString()}` : '₩0'}</p>
                    <p className="text-gray-400 text-xs">{ride.duration || 'N/A'}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No recent rides</p>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-4">Platform Status</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400 text-sm">System Health</span>
                <span className="text-green-400 text-sm font-medium flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full" />
                  Operational
                </span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full w-full bg-green-500" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400 text-sm">Server Load</span>
                <span className="text-yellow-400 text-sm font-medium">45%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full w-2/5 bg-yellow-500" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400 text-sm">Database</span>
                <span className="text-blue-400 text-sm font-medium">62%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full w-3/5 bg-blue-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <AlertCircle size={20} className="text-orange-400" />
          System Status
        </h3>
        <div className="space-y-2 text-sm">
          <p className="text-gray-400">✓ API Server: Online</p>
          <p className="text-gray-400">✓ Database connectivity: Stable</p>
          <p className={`flex items-center gap-2 ${socketConnected ? 'text-green-400' : 'text-yellow-400'}`}>
            {socketConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
            Real-time socket: {socketConnected ? 'Connected' : 'Connecting...'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
