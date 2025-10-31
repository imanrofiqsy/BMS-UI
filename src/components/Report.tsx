import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

const reports = [
  {
    id: 1,
    title: 'Monthly Energy Report',
    date: 'October 2025',
    type: 'Energy',
    status: 'ready',
    size: '2.4 MB',
  },
  {
    id: 2,
    title: 'Equipment Maintenance Log',
    date: 'Q3 2025',
    type: 'Maintenance',
    status: 'ready',
    size: '1.8 MB',
  },
  {
    id: 3,
    title: 'Annual Performance Summary',
    date: '2024',
    type: 'Performance',
    status: 'ready',
    size: '5.2 MB',
  },
  {
    id: 4,
    title: 'Cost Analysis Report',
    date: 'September 2025',
    type: 'Financial',
    status: 'ready',
    size: '3.1 MB',
  },
  {
    id: 5,
    title: 'Weekly Operations Report',
    date: 'Week 42, 2025',
    type: 'Operations',
    status: 'generating',
    size: '-',
  },
  {
    id: 6,
    title: 'System Health Check',
    date: 'October 2025',
    type: 'Technical',
    status: 'ready',
    size: '1.2 MB',
  },
];

const quickStats = [
  { label: 'Total Reports', value: '127' },
  { label: 'This Month', value: '18' },
  { label: 'Scheduled', value: '5' },
  { label: 'Storage Used', value: '342 MB' },
];

export function Report() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h2 className="text-orange-900 dark:text-orange-100 mb-2">Reports</h2>
          <p className="text-orange-600 dark:text-orange-400">Access and download system reports</p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg hover:shadow-xl hover:shadow-orange-400/50 transition-all duration-300 flex items-center gap-2"
        >
          <FileText className="w-5 h-5" />
          Generate Report
        </motion.button>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-lg">
              <div className="p-4">
                <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">{stat.label}</p>
                <p className="text-orange-900 dark:text-orange-100">{stat.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-400 shadow-lg">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-orange-900 dark:text-orange-100 mb-1">{report.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{report.date}</span>
                    </div>
                    <Badge className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
                      {report.type}
                    </Badge>
                  </div>

                  <Badge className={
                    report.status === 'ready'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                  }>
                    {report.status}
                  </Badge>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-orange-200/50 dark:border-gray-700/50">
                  <span className="text-sm text-orange-600 dark:text-orange-400">Size: {report.size}</span>
                  
                  {report.status === 'ready' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-md hover:shadow-lg hover:shadow-orange-400/50 transition-all duration-300"
                    >
                      <Download className="w-4 h-4" />
                      <span className="text-sm">Download</span>
                    </motion.button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Report Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <h3 className="text-orange-900 dark:text-orange-100">Key Insights</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50">
                <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">Energy Efficiency</p>
                <p className="text-orange-900 dark:text-orange-100">Improved by 12% this month</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50">
                <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">Cost Savings</p>
                <p className="text-orange-900 dark:text-orange-100">$4,230 saved compared to last period</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50">
                <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">System Uptime</p>
                <p className="text-orange-900 dark:text-orange-100">99.7% operational reliability</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
