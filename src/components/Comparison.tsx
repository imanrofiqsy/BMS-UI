import { motion } from 'motion/react';
import { Card } from './ui/card';
import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react';

const comparisonData = [
  { month: 'Jan', current: 2400, previous: 2800, savings: 14 },
  { month: 'Feb', current: 2200, previous: 2600, savings: 15 },
  { month: 'Mar', current: 2600, previous: 2900, savings: 10 },
  { month: 'Apr', current: 2300, previous: 2700, savings: 15 },
  { month: 'May', current: 2100, previous: 2500, savings: 16 },
  { month: 'Jun', current: 2400, previous: 2800, savings: 14 },
];

const metrics = [
  { label: 'Energy Saved', value: '14.5%', change: '+2.3%', trend: 'up', color: 'green' },
  { label: 'Cost Reduction', value: '$4,230', change: '+$420', trend: 'up', color: 'green' },
  { label: 'Efficiency', value: '87%', change: '+5%', trend: 'up', color: 'green' },
  { label: 'Peak Demand', value: '3.2 MW', change: '-0.4 MW', trend: 'down', color: 'green' },
];

export function Comparison() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-orange-900 dark:text-orange-100 mb-2">Performance Comparison</h2>
        <p className="text-orange-600 dark:text-orange-400">Compare current and previous period metrics</p>
      </motion.div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
                <div className="p-6">
                  <p className="text-sm text-orange-600 dark:text-orange-400 mb-2">{metric.label}</p>
                  <p className="text-orange-900 dark:text-orange-100 mb-2">{metric.value}</p>
                  <div className={`flex items-center gap-1 text-sm ${
                    metric.color === 'green' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    <TrendIcon className="w-4 h-4" />
                    <span>{metric.change}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Chart Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <h3 className="text-orange-900 dark:text-orange-100">Energy Consumption Comparison (kWh)</h3>
            </div>

            <div className="space-y-6">
              {comparisonData.map((data, index) => (
                <motion.div
                  key={data.month}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-orange-700 dark:text-orange-300">{data.month}</span>
                    <span className="text-sm text-green-600 dark:text-green-400">-{data.savings}%</span>
                  </div>
                  
                  <div className="relative h-12 flex gap-2">
                    {/* Previous Year */}
                    <div className="flex-1 relative">
                      <div className="absolute bottom-0 left-0 right-0 h-full bg-orange-200/50 dark:bg-orange-900/30 rounded-lg overflow-hidden">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(data.previous / 3000) * 100}%` }}
                          transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-orange-400 to-orange-300 dark:from-orange-600 dark:to-orange-500 rounded-lg"
                        ></motion.div>
                      </div>
                      <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-orange-900 dark:text-orange-100">
                        {data.previous}
                      </span>
                    </div>

                    {/* Current Year */}
                    <div className="flex-1 relative">
                      <div className="absolute bottom-0 left-0 right-0 h-full bg-yellow-200/50 dark:bg-yellow-900/30 rounded-lg overflow-hidden">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(data.current / 3000) * 100}%` }}
                          transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-yellow-400 to-yellow-300 dark:from-yellow-600 dark:to-yellow-500 rounded-lg"
                        ></motion.div>
                      </div>
                      <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-orange-900 dark:text-orange-100">
                        {data.current}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex gap-6 mt-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gradient-to-br from-orange-400 to-orange-300"></div>
                <span className="text-sm text-orange-700 dark:text-orange-300">Previous Period</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-gradient-to-br from-yellow-400 to-yellow-300"></div>
                <span className="text-sm text-orange-700 dark:text-orange-300">Current Period</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
