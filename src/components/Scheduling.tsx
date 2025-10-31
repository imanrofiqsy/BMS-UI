import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Clock, Plus } from 'lucide-react';

const schedules = [
  {
    id: 1,
    title: 'HVAC Morning Start',
    time: '06:00 AM',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    status: 'active',
    action: 'Turn On HVAC',
  },
  {
    id: 2,
    title: 'Lighting Night Mode',
    time: '08:00 PM',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    status: 'active',
    action: 'Dim Lights to 30%',
  },
  {
    id: 3,
    title: 'Weekend Power Save',
    time: '10:00 PM',
    days: ['Sat', 'Sun'],
    status: 'active',
    action: 'Enable Energy Saving',
  },
  {
    id: 4,
    title: 'Security Check',
    time: '11:59 PM',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    status: 'active',
    action: 'Run Security Scan',
  },
  {
    id: 5,
    title: 'HVAC Evening Stop',
    time: '06:00 PM',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    status: 'inactive',
    action: 'Turn Off HVAC',
  },
];

const upcomingEvents = [
  { id: 1, title: 'HVAC Morning Start', time: 'Today at 06:00 AM' },
  { id: 2, title: 'HVAC Evening Stop', time: 'Today at 06:00 PM' },
  { id: 3, title: 'Lighting Night Mode', time: 'Today at 08:00 PM' },
];

export function Scheduling() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h2 className="text-orange-900 dark:text-orange-100 mb-2">Scheduling</h2>
          <p className="text-orange-600 dark:text-orange-400">Manage automated schedules and tasks</p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg hover:shadow-xl hover:shadow-orange-400/50 transition-all duration-300 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          New Schedule
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Schedules List */}
        <div className="lg:col-span-2 space-y-4">
          {schedules.map((schedule, index) => (
            <motion.div
              key={schedule.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 5 }}
            >
              <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-400 shadow-lg">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      
                      <div>
                        <h3 className="text-orange-900 dark:text-orange-100 mb-1">{schedule.title}</h3>
                        <p className="text-sm text-orange-600 dark:text-orange-400 mb-2">{schedule.action}</p>
                        <div className="flex items-center gap-2 text-sm text-orange-700 dark:text-orange-300">
                          <Clock className="w-4 h-4" />
                          <span>{schedule.time}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Badge className={
                      schedule.status === 'active'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400'
                    }>
                      {schedule.status}
                    </Badge>
                  </div>

                  {/* Days */}
                  <div className="flex gap-2 flex-wrap">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                      <div
                        key={day}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm transition-all duration-300 ${
                          schedule.days.includes(day)
                            ? 'bg-gradient-to-br from-orange-400 to-yellow-400 text-white shadow-lg'
                            : 'bg-white/50 dark:bg-gray-700/50 text-orange-400 dark:text-orange-500'
                        }`}
                      >
                        {day.charAt(0)}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
            <div className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <h3 className="text-orange-900 dark:text-orange-100">Upcoming Events</h3>
              </div>
              
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <motion.div
                    key={event.id}
                    whileHover={{ x: 5 }}
                    className="p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50 border border-orange-200/50 dark:border-gray-600/50"
                  >
                    <p className="text-sm text-orange-900 dark:text-orange-100 mb-1">{event.title}</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">{event.time}</p>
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
