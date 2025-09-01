import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Wifi, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Play,
  Square,
  RotateCcw,
  Download,
  Eye,
  Zap
} from 'lucide-react';

const DeviceScanner = ({ onScanComplete, isScanning, setIsScanning }) => {
  const [scanProgress, setScanProgress] = useState(0);
  const [currentStatus, setCurrentStatus] = useState('Ready to scan');
  const [detectedDevices, setDetectedDevices] = useState([]);
  const [scanHistory, setScanHistory] = useState([]);
  const [networkRange, setNetworkRange] = useState('192.168.1.0/24');
  const [scanType, setScanType] = useState('quick');

  // Mock device data for demonstration
  const mockDevices = [
    {
      id: 1,
      ip: '192.168.1.1',
      mac: '00:11:22:33:44:55',
      hostname: 'Router-ASUS',
      type: 'router',
      manufacturer: 'ASUS',
      model: 'RT-AC68U',
      os: 'Linux',
      vulnerabilityLevel: 'medium',
      lastSeen: new Date(),
      ports: [80, 443, 22, 8080],
      services: ['HTTP', 'HTTPS', 'SSH', 'HTTP-Proxy'],
      status: 'online'
    },
    {
      id: 2,
      ip: '192.168.1.15',
      mac: 'AA:BB:CC:DD:EE:FF',
      hostname: 'Security-Camera-01',
      type: 'camera',
      manufacturer: 'Hikvision',
      model: 'DS-2CD2142FWD-I',
      os: 'Linux',
      vulnerabilityLevel: 'high',
      lastSeen: new Date(),
      ports: [80, 443, 554, 8000],
      services: ['HTTP', 'HTTPS', 'RTSP', 'RTMP'],
      status: 'online'
    },
    {
      id: 3,
      ip: '192.168.1.23',
      mac: '11:22:33:44:55:66',
      hostname: 'Smart-TV-Living',
      type: 'smart-tv',
      manufacturer: 'Samsung',
      model: 'UN55MU8000',
      os: 'Tizen',
      vulnerabilityLevel: 'low',
      lastSeen: new Date(),
      ports: [8001, 8002, 8003],
      services: ['DLNA', 'UPnP', 'Samsung-Service'],
      status: 'online'
    },
    {
      id: 4,
      ip: '192.168.1.45',
      mac: '22:33:44:55:66:77',
      hostname: 'IoT-Thermostat',
      type: 'iot',
      manufacturer: 'Nest',
      model: 'Learning-Thermostat-3',
      os: 'Linux',
      vulnerabilityLevel: 'none',
      lastSeen: new Date(),
      ports: [443, 8080],
      services: ['HTTPS', 'WebSocket'],
      status: 'online'
    },
    {
      id: 5,
      ip: '192.168.1.67',
      mac: '33:44:55:66:77:88',
      hostname: 'Workstation-PC',
      type: 'computer',
      manufacturer: 'Dell',
      model: 'OptiPlex 7090',
      os: 'Windows 11',
      vulnerabilityLevel: 'high',
      lastSeen: new Date(),
      ports: [135, 139, 445, 3389],
      services: ['RPC', 'NetBIOS', 'SMB', 'RDP'],
      status: 'online'
    }
  ];

  const startScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    setDetectedDevices([]);
    setCurrentStatus('Initializing network scan...');

    // Simulate scanning process
    for (let i = 0; i <= 100; i += 2) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setScanProgress(i);
      
      if (i < 20) {
        setCurrentStatus('Discovering network topology...');
      } else if (i < 40) {
        setCurrentStatus('Scanning IP addresses...');
      } else if (i < 60) {
        setCurrentStatus('Detecting devices...');
      } else if (i < 80) {
        setCurrentStatus('Analyzing vulnerabilities...');
      } else if (i < 100) {
        setCurrentStatus('Finalizing scan results...');
      }
    }

    // Simulate device discovery
    const discoveredDevices = [];
    for (let i = 0; i < mockDevices.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      discoveredDevices.push(mockDevices[i]);
      setDetectedDevices([...discoveredDevices]);
    }

    setCurrentStatus('Scan completed successfully!');
    setIsScanning(false);
    
    // Add to scan history
    const scanRecord = {
      id: Date.now(),
      timestamp: new Date(),
      devicesFound: discoveredDevices.length,
      vulnerabilities: discoveredDevices.filter(d => d.vulnerabilityLevel !== 'none').length,
      duration: '2.5s'
    };
    setScanHistory([scanRecord, ...scanHistory]);
    
    // Notify parent component
    onScanComplete(discoveredDevices);
  };

  const stopScan = () => {
    setIsScanning(false);
    setCurrentStatus('Scan stopped by user');
  };

  const resetScan = () => {
    setScanProgress(0);
    setCurrentStatus('Ready to scan');
    setDetectedDevices([]);
  };

  const exportResults = () => {
    const dataStr = JSON.stringify(detectedDevices, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `iot-security-scan-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const getVulnerabilityColor = (level) => {
    switch (level) {
      case 'high': return 'text-cyber-red';
      case 'medium': return 'text-cyber-yellow';
      case 'low': return 'text-cyber-green';
      case 'none': return 'text-cyber-blue';
      default: return 'text-gray-400';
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-cyber font-bold text-white mb-2">Device Scanner</h1>
        <p className="text-gray-400">Discover and analyze all devices on your network for security vulnerabilities</p>
      </motion.div>

      {/* Scanner Controls */}
      <motion.div
        className="cyber-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Network Configuration */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Network Configuration</h3>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Network Range</label>
              <input
                type="text"
                value={networkRange}
                onChange={(e) => setNetworkRange(e.target.value)}
                className="cyber-input w-full"
                placeholder="192.168.1.0/24"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Scan Type</label>
              <select
                value={scanType}
                onChange={(e) => setScanType(e.target.value)}
                className="cyber-input w-full"
              >
                <option value="quick">Quick Scan (Fast)</option>
                <option value="standard">Standard Scan (Balanced)</option>
                <option value="deep">Deep Scan (Thorough)</option>
              </select>
            </div>
          </div>

          {/* Scan Controls */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Scan Controls</h3>
            <div className="flex space-x-3">
              {!isScanning ? (
                <button
                  onClick={startScan}
                  className="cyber-button flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Scan</span>
                </button>
              ) : (
                <button
                  onClick={stopScan}
                  className="bg-cyber-red hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
                >
                  <Square className="w-5 h-5" />
                  <span>Stop Scan</span>
                </button>
              )}
              <button
                onClick={resetScan}
                className="bg-cyber-gray hover:bg-cyber-light-gray text-white px-4 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>
            
            {detectedDevices.length > 0 && (
              <button
                onClick={exportResults}
                className="bg-cyber-green hover:bg-green-600 text-black px-4 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Export Results</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Scan Progress */}
      {isScanning && (
        <motion.div
          className="cyber-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Scan Progress</h3>
              <span className="text-cyber-blue font-mono">{scanProgress}%</span>
            </div>
            
            <div className="w-full bg-cyber-darker rounded-full h-3">
              <motion.div
                className="bg-gradient-to-r from-cyber-blue to-cyber-purple h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${scanProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            <p className="text-cyber-blue font-mono text-center">{currentStatus}</p>
          </div>
        </motion.div>
      )}

      {/* Scan Results */}
      {detectedDevices.length > 0 && (
        <motion.div
          className="cyber-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Scan Results</h3>
            <div className="flex items-center space-x-2">
              <Wifi className="w-5 h-5 text-cyber-blue" />
              <span className="text-cyber-blue font-mono">{detectedDevices.length} devices found</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {detectedDevices.map((device) => (
              <motion.div
                key={device.id}
                className="border border-cyber-light-gray rounded-lg p-4 hover:border-cyber-blue transition-colors"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-white">{device.hostname}</h4>
                    <p className="text-sm text-cyber-blue font-mono">{device.ip}</p>
                  </div>
                  <span className={`cyber-badge ${getVulnerabilityBadge(device.vulnerabilityLevel)}`}>
                    {device.vulnerabilityLevel.toUpperCase()}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-white capitalize">{device.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Manufacturer:</span>
                    <span className="text-white">{device.manufacturer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">OS:</span>
                    <span className="text-white">{device.os}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="text-cyber-green">{device.status}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-cyber-light-gray">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Open Ports:</span>
                    <span className="text-white">{device.ports.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Services:</span>
                    <span className="text-white">{device.services.length}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Scan History */}
      {scanHistory.length > 0 && (
        <motion.div
          className="cyber-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">Scan History</h3>
          <div className="space-y-3">
            {scanHistory.map((scan) => (
              <motion.div
                key={scan.id}
                className="flex items-center justify-between p-3 bg-cyber-light-gray rounded-lg"
                whileHover={{ x: 5 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-3">
                  <Eye className="w-4 h-4 text-cyber-blue" />
                  <div>
                    <p className="text-sm font-medium text-white">
                      Scan completed at {scan.timestamp.toLocaleTimeString()}
                    </p>
                    <p className="text-xs text-gray-400">
                      {scan.devicesFound} devices, {scan.vulnerabilities} vulnerabilities
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-cyber-green font-mono">{scan.duration}</p>
                  <p className="text-xs text-gray-400">{scan.timestamp.toLocaleDateString()}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DeviceScanner;
