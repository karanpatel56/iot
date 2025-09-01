import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Wifi, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Eye,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  Network,
  Router,
  Monitor,
  Smartphone,
  Tv,
  Server
} from 'lucide-react';

const NetworkMap = ({ devices }) => {
  const [zoom, setZoom] = useState(1);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [viewMode, setViewMode] = useState('topology'); // topology, security, traffic

  const deviceTypeIcons = {
    router: Router,
    camera: Monitor,
    'smart-tv': Tv,
    iot: Smartphone,
    computer: Server
  };

  const getDeviceIcon = (type) => {
    const Icon = deviceTypeIcons[type] || Wifi;
    return <Icon className="w-5 h-5" />;
  };

  const getVulnerabilityColor = (level) => {
    switch (level) {
      case 'high': return '#ff4757';
      case 'medium': return '#ffa502';
      case 'low': return '#00ff88';
      case 'none': return '#00d4ff';
      default: return '#666';
    }
  };

  const getVulnerabilityBadge = (level) => {
    const colors = {
      high: 'vulnerability-high',
      medium: 'vulnerability-medium',
      low: 'vulnerability-low',
      none: 'vulnerability-none'
    };
    return colors[level] || 'vulnerability-none';
  };

  // Generate network topology layout
  const networkTopology = useMemo(() => {
    if (devices.length === 0) return [];

    // Create a simple grid layout
    const router = devices.find(d => d.type === 'router');
    const otherDevices = devices.filter(d => d.type !== 'router');
    
    const layout = [];
    
    // Position router at center
    if (router) {
      layout.push({
        ...router,
        x: 400,
        y: 300,
        level: 0
      });
    }

    // Position other devices in a circle around router
    otherDevices.forEach((device, index) => {
      const angle = (index / otherDevices.length) * 2 * Math.PI;
      const radius = 200;
      const x = 400 + radius * Math.cos(angle);
      const y = 300 + radius * Math.sin(angle);
      
      layout.push({
        ...device,
        x,
        y,
        level: 1
      });
    });

    return layout;
  }, [devices]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleReset = () => setZoom(1);

  const exportNetworkMap = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Draw network map (simplified)
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, 800, 600);
    
    // This would be a more complex implementation to actually draw the network
    // For now, we'll just create a simple representation
    
    const dataUrl = canvas.toDataURL();
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `network-map-${new Date().toISOString().split('T')[0]}.png`;
    link.click();
  };

  const DeviceNode = ({ device, isSelected, onClick }) => (
    <motion.div
      className={`absolute cursor-pointer transition-all duration-300 ${
        isSelected ? 'z-20' : 'z-10'
      }`}
      style={{
        left: device.x,
        top: device.y,
        transform: `translate(-50%, -50%) scale(${zoom})`
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(device)}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: device.level * 0.1 }}
    >
      <div className={`relative group ${
        isSelected ? 'ring-4 ring-cyber-blue ring-opacity-50' : ''
      }`}>
        {/* Device Icon */}
        <div 
          className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
            device.vulnerabilityLevel === 'none' 
              ? 'border-cyber-green bg-cyber-green bg-opacity-20' 
              : 'border-cyber-red bg-cyber-red bg-opacity-20'
          }`}
          style={{
            borderColor: getVulnerabilityColor(device.vulnerabilityLevel),
            backgroundColor: `${getVulnerabilityColor(device.vulnerabilityLevel)}20`
          }}
        >
          <div className="text-white">
            {getDeviceIcon(device.type)}
          </div>
        </div>

        {/* Vulnerability Indicator */}
        {device.vulnerabilityLevel !== 'none' && (
          <div className="absolute -top-2 -right-2">
            <div className={`w-4 h-4 rounded-full ${getVulnerabilityBadge(device.vulnerabilityLevel)}`} />
          </div>
        )}

        {/* Device Label */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 whitespace-nowrap">
          <div className="bg-cyber-darker border border-cyber-light-gray rounded-lg px-2 py-1 text-xs">
            <div className="text-white font-medium truncate max-w-24">{device.hostname}</div>
            <div className="text-cyber-blue font-mono text-xs">{device.ip}</div>
          </div>
        </div>

        {/* Connection Lines */}
        {device.level === 1 && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: -1 }}
          >
            <line
              x1="50%"
              y1="50%"
              x2="50%"
              y2="50%"
              stroke="#00d4ff"
              strokeWidth="2"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          </svg>
        )}
      </div>
    </motion.div>
  );

  const DeviceDetail = ({ device, onClose }) => (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="cyber-card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-cyber-light-gray">
              {getDeviceIcon(device.type)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">{device.hostname}</h3>
              <p className="text-cyber-blue font-mono">{device.ip}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XCircle className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Device Type</label>
              <p className="text-white capitalize">{device.type}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Manufacturer</label>
              <p className="text-white">{device.manufacturer}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Model</label>
              <p className="text-white">{device.model}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Operating System</label>
              <p className="text-white">{device.os}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Security Status</label>
            <div className="flex items-center space-x-3">
              <span className={`cyber-badge ${getVulnerabilityBadge(device.vulnerabilityLevel)}`}>
                {device.vulnerabilityLevel.toUpperCase()}
              </span>
              <span className="text-sm text-gray-400">
                {device.vulnerabilityLevel === 'none' ? 'Secure' : 'Vulnerable'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Open Ports</label>
              <div className="flex flex-wrap gap-2">
                {device.ports.map(port => (
                  <span key={port} className="cyber-badge bg-cyber-light-gray text-white">
                    {port}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Services</label>
              <div className="flex flex-wrap gap-2">
                {device.services.map(service => (
                  <span key={service} className="cyber-badge bg-cyber-light-gray text-white">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Network Information</label>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">MAC Address:</span>
                <span className="text-white font-mono">{device.mac}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className={device.status === 'online' ? 'text-cyber-green' : 'text-cyber-red'}>
                  {device.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Seen:</span>
                <span className="text-white">{device.lastSeen.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-cyber font-bold text-white mb-2">Network Map</h1>
        <p className="text-gray-400">Visual representation of your network topology and device relationships</p>
      </motion.div>

      {/* Controls */}
      <motion.div
        className="cyber-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-300">View Mode:</label>
            <select
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value)}
              className="cyber-input"
            >
              <option value="topology">Network Topology</option>
              <option value="security">Security View</option>
              <option value="traffic">Traffic Flow</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleZoomOut}
              className="p-2 hover:bg-cyber-light-gray rounded-lg transition-colors"
              disabled={zoom <= 0.5}
            >
              <ZoomOut className="w-5 h-5 text-cyber-blue" />
            </button>
            <span className="text-sm text-gray-400 font-mono min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-2 hover:bg-cyber-light-gray rounded-lg transition-colors"
              disabled={zoom >= 3}
            >
              <ZoomIn className="w-5 h-5 text-cyber-blue" />
            </button>
            <button
              onClick={handleReset}
              className="p-2 hover:bg-cyber-light-gray rounded-lg transition-colors"
            >
              <RotateCcw className="w-5 h-5 text-cyber-blue" />
            </button>
            <button
              onClick={exportNetworkMap}
              className="cyber-button flex items-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Network Map Canvas */}
      <motion.div
        className="cyber-card relative overflow-hidden"
        style={{ height: '600px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {devices.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Network className="w-24 h-24 text-gray-500 mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No Network Data</h3>
            <p className="text-gray-500">Run a network scan to discover devices and generate the network map</p>
          </div>
        ) : (
          <div className="relative w-full h-full">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }} />
            </div>

            {/* Device Nodes */}
            {networkTopology.map((device) => (
              <DeviceNode
                key={device.id}
                device={device}
                isSelected={selectedDevice?.id === device.id}
                onClick={setSelectedDevice}
              />
            ))}

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {networkTopology.filter(d => d.level === 1).map((device) => {
                const router = networkTopology.find(d => d.level === 0);
                if (!router) return null;
                
                return (
                  <line
                    key={`line-${device.id}`}
                    x1={router.x}
                    y1={router.y}
                    x2={device.x}
                    y2={device.y}
                    stroke="#00d4ff"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    className="animate-pulse"
                    style={{ opacity: 0.6 }}
                  />
                );
              })}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 bg-cyber-darker border border-cyber-light-gray rounded-lg p-4">
              <h4 className="text-sm font-medium text-white mb-3">Legend</h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-cyber-green" />
                  <span className="text-gray-300">Secure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-cyber-red" />
                  <span className="text-gray-300">Vulnerable</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-cyber-blue" />
                  <span className="text-gray-300">Router</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Device Detail Modal */}
      {selectedDevice && (
        <DeviceDetail
          device={selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}
    </div>
  );
};

export default NetworkMap;
