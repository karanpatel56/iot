import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Shield, Wifi, Activity, AlertTriangle } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  return (
    <motion.header 
      className="bg-cyber-darker border-b border-cyber-light-gray px-6 py-4"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-cyber-gray rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-cyber-blue" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-cyber-blue animate-pulse" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-green rounded-full animate-ping"></div>
            </div>
            <div>
              <h1 className="text-2xl font-cyber font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
                IOT SECURITY
              </h1>
              <p className="text-xs text-gray-400 font-mono">Vulnerability Assessment Platform</p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-cyber-green">
            <Activity className="w-4 h-4" />
            <span className="text-sm font-mono">SYSTEM ONLINE</span>
          </div>
          
          <div className="flex items-center space-x-2 text-cyber-blue">
            <Wifi className="w-4 h-4" />
            <span className="text-sm font-mono">NETWORK ACTIVE</span>
          </div>
          
          <div className="flex items-center space-x-2 text-cyber-yellow">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-mono">SCANNING READY</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden sm:block w-3 h-3 bg-cyber-green rounded-full animate-pulse"></div>
          <span className="hidden sm:block text-sm text-gray-400 font-mono">SECURE</span>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
