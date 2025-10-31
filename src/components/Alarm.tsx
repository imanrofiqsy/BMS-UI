import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AlertTriangle, AlertCircle, Info, Bell, CheckCircle } from 'lucide-react';

const alarms = [
  {
    id: 1,
    title: 'High Temperature Alert',
    description: 'HVAC Unit 1 temperature exceeds threshold',
    severity: 'critical',
    time: '2 minutes ago',
    status: 'active',
  },
  {
    id: 2,
    title: 'Power Consumption Spike',
    description: 'Unusual power consumption detected in Building A',
    severity: 'warning',
    time: '15 minutes ago',
    status: 'active',
  },
  {
    id: 3,
    title: 'System Update Available',
    description: 'New firmware version available for installation',
    severity: 'info',
    time: '1 hour ago',
    status: 'acknowledged',
  },
  {
    id: 4,
    title: 'Equipment Maintenance Due',
    description: 'Water Pump 1 requires scheduled maintenance',
    severity: 'warning',
    time: '3 hours ago',
    status: 'active',
  },
  {
    id: 5,
    title: 'Network Connection Restored',
    description: 'Sensor network connection has been restored',
    severity: 'info',
    time: '5 hours ago',
    status: 'resolved',
  },
  {
    id: 6,
    title: 'Low Battery Warning',
    description: 'Emergency backup battery level below 20%',
    severity: 'critical',
    time: '6 hours ago',
    status: 'active',
  },
];

const alarmStats = [
  { label: 'Critical', count: 2, color: 'red' },
  { label: 'Warning', count: 2, color: 'yellow' },
  { label: 'Info', count: 2, color: 'blue' },
  { label: 'Resolved Today', count: 8, color: 'green' },
];

export function Alarm() {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      case 'info':
        return <Info className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'from-red-500 to-orange-500';
      case 'warning':
        return 'from-yellow-500 to-orange-500';
      case 'info':
        return 'from-blue-500 to-cyan-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      case 'acknowledged':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      case 'resolved':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h2 className="text-orange-900 dark:text-orange-100 mb-2">Alarms & Notifications</h2>
          <p className="text-orange-600 dark:text-orange-400">Monitor system alerts and warnings</p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg hover:shadow-xl hover:shadow-orange-400/50 transition-all duration-300 flex items-center gap-2"
        >
          <CheckCircle className="w-5 h-5" />
          Clear All
        </motion.button>
      </motion.div>

      {/* Alarm Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {alarmStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-lg">
              <div className="p-4">
                <p className={`text-${stat.color}-600 dark:text-${stat.color}-400 mb-1`}>{stat.label}</p>
                <p className="text-orange-900 dark:text-orange-100">{stat.count}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Alarms List */}
      <div className="space-y-4">
        {alarms.map((alarm, index) => (
          <motion.div
            key={alarm.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ x: 5 }}
          >
            <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${getSeverityColor(alarm.severity)} shadow-lg`}>
                    {getSeverityIcon(alarm.severity)}
                    <span className="text-white">{getSeverityIcon(alarm.severity)}</span>
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-orange-900 dark:text-orange-100">{alarm.title}</h3>
                      <Badge className={getStatusBadge(alarm.status)}>
                        {alarm.status}
                      </Badge>
                    </div>

                    <p className="text-sm text-orange-700 dark:text-orange-300 mb-2">
                      {alarm.description}
                    </p>

                    <div className="flex justify-between items-center">
                      <span className="text-xs text-orange-600 dark:text-orange-400">{alarm.time}</span>
                      
                      {alarm.status === 'active' && (
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-3 py-1 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-sm hover:bg-orange-200 dark:hover:bg-orange-900/50 transition-colors"
                          >
                            Acknowledge
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-3 py-1 rounded-lg bg-gradient-to-r from-orange-400 to-yellow-400 text-white text-sm shadow-md hover:shadow-lg transition-all duration-300"
                          >
                            Resolve
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pulse animation for active critical alarms */}
                {alarm.status === 'active' && alarm.severity === 'critical' && (
                  <motion.div
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-red-400/10 rounded-lg pointer-events-none"
                  ></motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
