import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Shield, 
  AlertTriangle,
  Wifi,
  Monitor,
  Smartphone,
  Tv,
  Router,
  Server
} from 'lucide-react';

const DeviceList = ({ devices }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterVulnerability, setFilterVulnerability] = useState('all');
  const [sortBy, setSortBy] = useState('ip');
  const [sortOrder, setSortOrder] = useState('asc');

  const deviceTypeIcons = {
    router: Router,
    camera: Monitor,
    'smart-tv': Tv,
    iot: Smartphone,
    computer: Server
  };

  const filteredAndSortedDevices = useMemo(() => {
    let filtered = devices.filter(device => {
      const matchesSearch = device.hostname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           device.ip.includes(searchTerm) ||
                           device.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = filterType === 'all' || device.type === filterType;
      const matchesVulnerability = filterVulnerability === 'all' || device.vulnerabilityLevel === filterVulnerability;
      
      return matchesSearch && matchesType && matchesVulnerability;
    });

    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'ip') {
        aValue = aValue.split('.').map(num => parseInt(num, 10));
        bValue = bValue.split('.').map(num => parseInt(num, 10));
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [devices, searchTerm, filterType, filterVulnerability, sortBy, sortOrder]);

  const getVulnerabilityBadge = (level) => {
    const colors = {
      high: 'vulnerability-high',
      medium: 'vulnerability-medium',
      low: 'vulnerability-low',
      none: 'vulnerability-none'
    };
    return colors[level] || 'vulnerability-none';
  };

  const getDeviceIcon = (type) => {
    const Icon = deviceTypeIcons[type] || Wifi;
    return <Icon className="w-5 h-5" />;
  };

  const exportDeviceList = () => {
    const csvContent = [
      ['IP Address', 'Hostname', 'Type', 'Manufacturer', 'Model', 'OS', 'Vulnerability Level', 'Status', 'Open Ports', 'Services'],
      ...filteredAndSortedDevices.map(device => [
        device.ip,
        device.hostname,
        device.type,
        device.manufacturer,
        device.model,
        device.os,
        device.vulnerabilityLevel,
        device.status,
        device.ports.join(', '),
        device.services.join(', ')
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `device-list-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const SortableHeader = ({ field, children }) => (
    <button
      onClick={() => toggleSort(field)}
      className="flex items-center space-x-1 hover:text-cyber-blue transition-colors"
    >
      <span>{children}</span>
      {sortBy === field && (
        <span className="text-cyber-blue">
          {sortOrder === 'asc' ? '↑' : '↓'}
        </span>
      )}
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-cyber font-bold text-white mb-2">Device List</h1>
        <p className="text-gray-400">Comprehensive list of all discovered network devices with detailed information</p>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        className="cyber-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="cyber-input w-full pl-10"
                placeholder="Search devices..."
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Device Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="cyber-input w-full"
            >
              <option value="all">All Types</option>
              <option value="router">Routers</option>
              <option value="camera">Cameras</option>
              <option value="smart-tv">Smart TVs</option>
              <option value="iot">IoT Devices</option>
              <option value="computer">Computers</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Vulnerability</label>
            <select
              value={filterVulnerability}
              onChange={(e) => setFilterVulnerability(e.target.value)}
              className="cyber-input w-full"
            >
              <option value="all">All Levels</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
              <option value="none">Secure</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={exportDeviceList}
              className="cyber-button flex items-center space-x-2 w-full justify-center"
            >
              <Download className="w-5 h-5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>Showing {filteredAndSortedDevices.length} of {devices.length} devices</span>
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </motion.div>

      {/* Device Table */}
      <motion.div
        className="cyber-card overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyber-light-gray">
                <th className="text-left p-4 text-gray-300 font-medium">
                  <SortableHeader field="ip">IP Address</SortableHeader>
                </th>
                <th className="text-left p-4 text-gray-300 font-medium">
                  <SortableHeader field="hostname">Device</SortableHeader>
                </th>
                <th className="text-left p-4 text-gray-300 font-medium">
                  <SortableHeader field="type">Type</SortableHeader>
                </th>
                <th className="text-left p-4 text-gray-300 font-medium">
                  <SortableHeader field="manufacturer">Manufacturer</SortableHeader>
                </th>
                <th className="text-left p-4 text-gray-300 font-medium">
                  <SortableHeader field="vulnerabilityLevel">Risk Level</SortableHeader>
                </th>
                <th className="text-left p-4 text-gray-300 font-medium">
                  <SortableHeader field="status">Status</SortableHeader>
                </th>
                <th className="text-left p-4 text-gray-300 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedDevices.map((device, index) => (
                <motion.tr
                  key={device.id}
                  className="border-b border-cyber-light-gray hover:bg-cyber-light-gray transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      {getDeviceIcon(device.type)}
                      <span className="font-mono text-cyber-blue">{device.ip}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="font-medium text-white">{device.hostname}</div>
                      <div className="text-sm text-gray-400 font-mono">{device.mac}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="capitalize text-white">{device.type}</span>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="text-white">{device.manufacturer}</div>
                      <div className="text-sm text-gray-400">{device.model}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`cyber-badge ${getVulnerabilityBadge(device.vulnerabilityLevel)}`}>
                      {device.vulnerabilityLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        device.status === 'online' ? 'bg-cyber-green' : 'bg-cyber-red'
                      }`} />
                      <span className={device.status === 'online' ? 'text-cyber-green' : 'text-cyber-red'}>
                        {device.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-cyber-blue hover:bg-opacity-20 rounded-lg transition-colors">
                        <Eye className="w-4 h-4 text-cyber-blue" />
                      </button>
                      <button className="p-2 hover:bg-cyber-purple hover:bg-opacity-20 rounded-lg transition-colors">
                        <Shield className="w-4 h-4 text-cyber-purple" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAndSortedDevices.length === 0 && (
          <div className="text-center py-12">
            <Wifi className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-400 mb-2">No devices found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="cyber-card text-center">
          <div className="text-2xl font-bold text-cyber-blue">{devices.length}</div>
          <div className="text-sm text-gray-400">Total Devices</div>
        </div>
        <div className="cyber-card text-center">
          <div className="text-2xl font-bold text-cyber-red">
            {devices.filter(d => d.vulnerabilityLevel === 'high').length}
          </div>
          <div className="text-sm text-gray-400">High Risk</div>
        </div>
        <div className="cyber-card text-center">
          <div className="text-2xl font-bold text-cyber-yellow">
            {devices.filter(d => d.vulnerabilityLevel === 'medium').length}
          </div>
          <div className="text-sm text-gray-400">Medium Risk</div>
        </div>
        <div className="cyber-card text-center">
          <div className="text-2xl font-bold text-cyber-green">
            {devices.filter(d => d.vulnerabilityLevel === 'none').length}
          </div>
          <div className="text-sm text-gray-400">Secure</div>
        </div>
      </motion.div>
    </div>
  );
};

export default DeviceList;
