import React, { useState, useEffect } from 'react';
import { Navigation, MapPin, Clock, DollarSign, Search } from 'lucide-react';
import axios from 'axios';

function Rides() {
  const [rides, setRides] = useState([]);
  const [filteredRides, setFilteredRides] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRides();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [rides, searchTerm, filterStatus]);

  const fetchRides = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
      
      try {
        const response = await axios.get(`${apiBaseUrl}/admin/rides?limit=50`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRides(response.data.data || []);
      } catch (err) {
        console.error('[v0] Rides fetch error:', err);
        // Demo data
        setRides([
          { id: '#RD001', driver: 'Ahmed Hassan', passenger: 'Ali Mohammed', from: 'Doha Downtown', to: 'Hamad Airport', distance: '25 km', duration: '35 min', fare: '₩185', status: 'completed' },
          { id: '#RD002', driver: 'Mohammad Ali', passenger: 'Sara Khan', from: 'Qatar National Museum', to: 'Pearl', distance: '12 km', duration: '18 min', fare: '₩95', status: 'completed' },
          { id: '#RD003', driver: 'Ibrahim Khan', passenger: 'Fatima Hassan', from: 'West Bay', to: 'Corniche', distance: '8 km', duration: '12 min', fare: '₩65', status: 'in_progress' },
          { id: '#RD004', driver: 'Khalid Ahmed', passenger: 'Omar Saeed', from: 'Lusail', to: 'Mall of Qatar', distance: '15 km', duration: '22 min', fare: '₩115', status: 'in_progress' },
          { id: '#RD005', driver: 'Nasser Saeed', passenger: 'Aisha Ibrahim', from: 'Education City', to: 'Doha', distance: '18 km', duration: '28 min', fare: '₩135', status: 'cancelled' },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = rides;

    if (searchTerm) {
      filtered = filtered.filter(ride =>
        ride.id?.includes(searchTerm) ||
        ride.driver?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ride.passenger?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(ride => ride.status === filterStatus);
    }

    setFilteredRides(filtered);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-400/10';
      case 'in_progress': return 'text-blue-400 bg-blue-400/10';
      case 'cancelled': return 'text-red-400 bg-red-400/10';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Navigation size={32} className="text-green-400" />
          Rides Management
        </h2>
        <p className="text-gray-400 mt-2">Monitor and manage all rides on the platform</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search by ride ID, driver, or passenger..."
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
            <option value="completed">Completed</option>
            <option value="in_progress">In Progress</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Rides Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-900 border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Ride ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Driver</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Passenger</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Route</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Duration</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Fare</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredRides.map((ride) => (
                <tr key={ride.id} className="hover:bg-gray-700/50 transition">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-white">{ride.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400">{ride.driver}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400">{ride.passenger}</td>
                  <td className="px-6 py-4 text-gray-400">
                    <div className="flex items-center gap-1 text-xs">
                      <MapPin size={14} className="text-gray-600" />
                      <span className="truncate max-w-xs">{ride.from} → {ride.to}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{ride.distance}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-400 flex items-center gap-1">
                    <Clock size={14} className="text-gray-600" />
                    {ride.duration}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white font-medium flex items-center gap-1">
                    <DollarSign size={14} className="text-orange-400" />
                    {ride.fare}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ride.status)}`}>
                      {ride.status === 'in_progress' ? 'In Progress' : ride.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredRides.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <Navigation size={32} className="mx-auto mb-2 opacity-50" />
            <p>No rides found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Rides;
