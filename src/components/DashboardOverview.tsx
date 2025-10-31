import { motion } from 'motion/react';
import { Activity, Zap, Thermometer, Droplets, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';

const stats = [
  {
    title: 'Total Energy',
    value: '2,847 kWh',
    change: '+12.5%',
    trend: 'up',
    icon: Zap,
    color: 'from-orange-400 to-yellow-400',
  },
  {
    title: 'Temperature',
    value: '22.5°C',
    change: '-2.3%',
    trend: 'down',
    icon: Thermometer,
    color: 'from-yellow-400 to-orange-400',
  },
  {
    title: 'Humidity',
    value: '65%',
    change: '+5.2%',
    trend: 'up',
    icon: Droplets,
    color: 'from-orange-500 to-yellow-500',
  },
  {
    title: 'Active Systems',
    value: '24/28',
    change: '+4 systems',
    trend: 'up',
    icon: Activity,
    color: 'from-yellow-500 to-orange-500',
  },
];

const recentActivities = [
  { id: 1, title: 'HVAC System Updated', time: '2 minutes ago', status: 'success' },
  { id: 2, title: 'Lighting Schedule Changed', time: '15 minutes ago', status: 'info' },
  { id: 3, title: 'Temperature Alert', time: '1 hour ago', status: 'warning' },
  { id: 4, title: 'Energy Report Generated', time: '2 hours ago', status: 'success' },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="relative overflow-hidden backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${
                      stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      <TrendIcon className="w-4 h-4" />
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <h3 className="text-sm text-orange-600 dark:text-orange-400 mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-orange-900 dark:text-orange-100">{stat.value}</p>
                </div>
                
                {/* Glassmorphism effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Energy Consumption */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
            <div className="p-6">
              <h3 className="text-orange-900 dark:text-orange-100 mb-6">Energy Consumption</h3>
              
              <div className="space-y-4">
                {['HVAC', 'Lighting', 'Equipment', 'Others'].map((item, idx) => (
                  <div key={item} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-orange-700 dark:text-orange-300">{item}</span>
                      <span className="text-orange-900 dark:text-orange-100">{85 - idx * 15}%</span>
                    </div>
                    <Progress 
                      value={85 - idx * 15} 
                      className="h-2 bg-orange-100/50 dark:bg-gray-700/50"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
            <div className="p-6">
              <h3 className="text-orange-900 dark:text-orange-100 mb-4">Recent Activities</h3>
              
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <motion.div
                    key={activity.id}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.status === 'success' ? 'bg-green-400' :
                      activity.status === 'warning' ? 'bg-yellow-400' :
                      'bg-blue-400'
                    } shadow-lg`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-orange-900 dark:text-orange-100">{activity.title}</p>
                      <p className="text-xs text-orange-600 dark:text-orange-400">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
