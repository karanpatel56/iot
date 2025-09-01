import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DeviceScanner from './components/DeviceScanner';
import VulnerabilityReport from './components/VulnerabilityReport';
import DeviceList from './components/DeviceList';
import NetworkMap from './components/NetworkMap';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [devices, setDevices] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleScanComplete = (scannedDevices) => {
    setDevices(scannedDevices);
    setIsScanning(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard devices={devices} />;
      case 'scanner':
        return <DeviceScanner onScanComplete={handleScanComplete} isScanning={isScanning} setIsScanning={setIsScanning} />;
      case 'devices':
        return <DeviceList devices={devices} />;
      case 'vulnerabilities':
        return <VulnerabilityReport devices={devices} />;
      case 'network':
        return <NetworkMap devices={devices} />;
      default:
        return <Dashboard devices={devices} />;
    }
  };

  return (
    <div className="min-h-screen bg-cyber-dark">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar 
          currentView={currentView} 
          onViewChange={setCurrentView} 
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <motion.main 
          className="flex-1 p-6 transition-all duration-300"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {renderContent()}
        </motion.main>
      </div>
    </div>
  );
}

export default App;
