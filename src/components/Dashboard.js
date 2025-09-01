import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Activity, 
  Wifi, 
  Eye,
  TrendingUp,
  TrendingDown,
  Clock
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = ({ devices }) => {
  // Calculate statistics
  const totalDevices = devices.length;
  const vulnerableDevices = devices.filter(d => d.vulnerabilityLevel !== 'none').length;
  const highRiskDevices = devices.filter(d => d.vulnerabilityLevel === 'high').length;
  const mediumRiskDevices = devices.filter(d => d.vulnerabilityLevel === 'medium').length;
  const lowRiskDevices = devices.filter(d => d.vulnerabilityLevel === 'low').length;
  const secureDevices = devices.filter(d => d.vulnerabilityLevel === 'none').length;

  const vulnerabilityData = [
    { name: 'High Risk', value: highRiskDevices, color: '#ff4757' },
    { name: 'Medium Risk', value: mediumRiskDevices, color: '#ffa502' },
    { name: 'Low Risk', value: lowRiskDevices, color: '#00ff88' },
    { name: 'Secure', value: secureDevices, color: '#00d4ff' }
  ];

  const deviceTypeData = [
    { name: 'Routers', value: devices.filter(d => d.type === 'router').length },
    { name: 'Cameras', value: devices.filter(d => d.type === 'camera').length },
    { name: 'Smart TVs', value: devices.filter(d => d.type === 'smart-tv').length },
    { name: 'IoT Devices', value: devices.filter(d => d.type === 'iot').length },
    { name: 'Computers', value: devices.filter(d => d.type === 'computer').length }
  ];

  const recentActivity = [
    { time: '2 min ago', action: 'New device detected', device: '192.168.1.45', status: 'scanning' },
    { time: '5 min ago', action: 'Vulnerability scan completed', device: '192.168.1.23', status: 'completed' },
    { time: '8 min ago', action: 'High risk alert', device: '192.168.1.67', status: 'alert' },
    { time: '12 min ago', action: 'Network scan started', device: 'Network', status: 'scanning' }
  ];

  const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }) => (
    <motion.div
      className="cyber-card hover:glow-blue transition-all duration-300"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className={`text-2xl font-bold ${color}`}>{value}</p>
          {trend && (
            <div className="flex items-center space-x-1 mt-1">
              {trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-cyber-green" />
              ) : (
                <TrendingDown className="w-4 h-4 text-cyber-red" />
              )}
              <span className={`text-xs ${trend === 'up' ? 'text-cyber-green' : 'text-cyber-red'}`}>
                {trendValue}
              </span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-full ${color.replace('text-', 'bg-').replace('-', '-')} bg-opacity-20`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </motion.div>
  );

  const ActivityItem = ({ activity }) => (
    <motion.div 
      className="flex items-center space-x-3 p-3 hover:bg-cyber-light-gray rounded-lg transition-colors"
      whileHover={{ x: 5 }}
    >
      <div className={`w-2 h-2 rounded-full ${
        activity.status === 'scanning' ? 'bg-cyber-blue animate-pulse' :
        activity.status === 'completed' ? 'bg-cyber-green' :
        'bg-cyber-red'
      }`} />
      <div className="flex-1">
        <p className="text-sm font-medium text-white">{activity.action}</p>
        <p className="text-xs text-gray-400">{activity.device}</p>
      </div>
      <span className="text-xs text-gray-500 font-mono">{activity.time}</span>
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
        <h1 className="text-3xl font-cyber font-bold text-white mb-2">Security Dashboard</h1>
        <p className="text-gray-400">Monitor your network security status and device vulnerabilities</p>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Devices"
          value={totalDevices}
          icon={Wifi}
          color="text-cyber-blue"
          trend="up"
          trendValue="+3 today"
        />
        <StatCard
          title="Vulnerable Devices"
          value={vulnerableDevices}
          icon={AlertTriangle}
          color="text-cyber-red"
          trend="down"
          trendValue="-2 today"
        />
        <StatCard
          title="High Risk"
          value={highRiskDevices}
          icon={Shield}
          color="text-cyber-red"
        />
        <StatCard
          title="Secure Devices"
          value={secureDevices}
          icon={CheckCircle}
          color="text-cyber-green"
          trend="up"
          trendValue="+5 today"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vulnerability Distribution */}
        <motion.div
          className="cyber-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">Vulnerability Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={vulnerabilityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {vulnerabilityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {vulnerabilityData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-300">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Device Types */}
        <motion.div
          className="cyber-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">Device Types</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={deviceTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid #2a2a2a',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="value" fill="#00d4ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        className="cyber-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          <div className="flex items-center space-x-2 text-cyber-blue">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-mono">LIVE</span>
          </div>
        </div>
        <div className="space-y-2">
          {recentActivity.map((activity, index) => (
            <ActivityItem key={index} activity={activity} />
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <button className="cyber-button flex items-center justify-center space-x-2">
          <Eye className="w-5 h-5" />
          <span>Start New Scan</span>
        </button>
        <button className="cyber-button flex items-center justify-center space-x-2">
          <Shield className="w-5 h-5" />
          <span>Generate Report</span>
        </button>
        <button className="cyber-button flex items-center justify-center space-x-2">
          <Activity className="w-5 h-5" />
          <span>Monitor Network</span>
        </button>
      </motion.div>
    </div>
  );
};

export default Dashboard;
