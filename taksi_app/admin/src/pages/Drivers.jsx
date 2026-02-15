import React, { useState, useEffect } from 'react';
import { Users, Search, MoreVertical, MapPin, Phone, Shield, Block } from 'lucide-react';
import axios from 'axios';

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [filteredDrivers, setFilteredDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchDrivers();
  }, [page]);

  useEffect(() => {
    applyFilters();
  }, [drivers, searchTerm, filterStatus]);

  const fetchDrivers = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
      
      try {
        const response = await axios.get(`${apiBaseUrl}/admin/drivers?page=${page}&limit=20`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDrivers(response.data.data || []);
      } catch (err) {
        console.error('[v0] Drivers fetch error:', err);
        // Demo data
        setDrivers([
          { id: 1, name: 'Ahmed Hassan', phone: '+974 3366 1234', status: 'online', rating: 4.8, rides: 256 },
          { id: 2, name: 'Mohammad Ali', phone: '+974 3366 5678', status: 'online', rating: 4.6, rides: 189 },
          { id: 3, name: 'Ibrahim Khan', phone: '+974 3366 9012', status: 'offline', rating: 4.9, rides: 412 },
          { id: 4, name: 'Khalid Ahmed', phone: '+974 3366 3456', status: 'online', rating: 4.7, rides: 178 },
          { id: 5, name: 'Nasser Saeed', phone: '+974 3366 7890', status: 'blocked', rating: 3.2, rides: 42 },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = drivers;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(driver =>
        driver.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        driver.phone?.includes(searchTerm)
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(driver => driver.status === filterStatus);
    }

    setFilteredDrivers(filtered);
  };

  const handleBlockDriver = async (driverId) => {
    try {
      const token = localStorage.getItem('adminToken');
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
      
      await axios.post(`${apiBaseUrl}/admin/drivers/${driverId}/block`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      fetchDrivers();
    } catch (err) {
      console.error('[v0] Block driver error:', err);
      alert('Failed to block driver');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-green-400 bg-green-400/10';
      case 'offline': return 'text-gray-400 bg-gray-400/10';
      case 'blocked': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Users size={32} className="text-blue-400" />
          Drivers Management
        </h2>
        <p className="text-gray-400 mt-2">Manage and monitor all active drivers</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search drivers by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-orange-500"
          >
            <option value="all">All Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      {/* Drivers Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900 border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Rides</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredDrivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-gray-700/50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-white font-medium">{driver.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400 flex items-center gap-2">
                    <Phone size={16} className="text-gray-600" />
                    {driver.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(driver.status)}`}>
                      {driver.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white">
                    <div className="flex items-center gap-2">
                      <span>★</span>
                      {driver.rating}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400">{driver.rides}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="text-gray-400 hover:text-white p-2">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDrivers.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <Users size={32} className="mx-auto mb-2 opacity-50" />
            <p>No drivers found</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center">
        <span className="text-gray-400 text-sm">Showing {filteredDrivers.length} drivers</span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white hover:bg-gray-700 transition disabled:opacity-50"
            disabled={page === 1}
          >
            Previous
          </button>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white hover:bg-gray-700 transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Drivers;
