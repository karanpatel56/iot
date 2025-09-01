import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  LayoutDashboard, 
  Search, 
  List, 
  Shield, 
  Network, 
  Settings,
  BarChart3,
  Zap,
  Eye
} from 'lucide-react';

const Sidebar = ({ currentView, onViewChange, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-cyber-blue' },
    { id: 'scanner', label: 'Device Scanner', icon: Search, color: 'text-cyber-green' },
    { id: 'devices', label: 'Device List', icon: List, color: 'text-cyber-purple' },
    { id: 'vulnerabilities', label: 'Vulnerability Report', icon: Shield, color: 'text-cyber-red' },
    { id: 'network', label: 'Network Map', icon: Network, color: 'text-cyber-yellow' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, color: 'text-cyber-orange' },
    { id: 'threats', label: 'Threat Intel', icon: Zap, color: 'text-cyber-red' },
    { id: 'monitoring', label: 'Live Monitor', icon: Eye, color: 'text-cyber-green' },
  ];

  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: '-100%', opacity: 0 }
  };

  const overlayVariants = {
    open: { opacity: 1 },
    closed: { opacity: 0 }
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-cyber-darker border-r border-cyber-light-gray transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        variants={sidebarVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col h-full">
          {/* Close button for mobile */}
          <div className="flex items-center justify-between p-6 border-b border-cyber-light-gray lg:hidden">
            <h2 className="text-lg font-cyber font-semibold text-cyber-blue">MENU</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-cyber-gray rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-6">
            <div className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => {
                      onViewChange(item.id);
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      isActive 
                        ? 'bg-cyber-blue bg-opacity-20 border border-cyber-blue' 
                        : 'hover:bg-cyber-gray hover:border-cyber-light-gray border border-transparent'
                    }`}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-cyber-blue' : item.color}`} />
                    <span className={`font-medium ${isActive ? 'text-cyber-blue' : 'text-gray-300'}`}>
                      {item.label}
                    </span>
                    {isActive && (
                      <motion.div
                        className="w-2 h-2 bg-cyber-blue rounded-full ml-auto"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-cyber-light-gray">
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-400">
                <Settings className="w-4 h-4" />
                <span className="text-sm">Settings</span>
              </div>
              <div className="text-xs text-gray-500 font-mono">
                v1.0.0 • SECURE
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
