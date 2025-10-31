import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Database,
  Mail,
  Lock
} from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    critical: true,
  });

  const settingSections = [
    {
      title: 'Profile Settings',
      icon: User,
      settings: [
        { id: 'name', label: 'Full Name', type: 'input', value: 'Admin User' },
        { id: 'email', label: 'Email Address', type: 'input', value: 'admin@bms.com' },
        { id: 'role', label: 'Role', type: 'input', value: 'System Administrator' },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      settings: [
        { id: 'email', label: 'Email Notifications', type: 'switch' },
        { id: 'push', label: 'Push Notifications', type: 'switch' },
        { id: 'sms', label: 'SMS Alerts', type: 'switch' },
        { id: 'critical', label: 'Critical Alerts Only', type: 'switch' },
      ],
    },
    {
      title: 'Security',
      icon: Shield,
      settings: [
        { id: 'twoFactor', label: 'Two-Factor Authentication', type: 'switch' },
        { id: 'sessionTimeout', label: 'Auto Logout (minutes)', type: 'input', value: '30' },
        { id: 'ipRestriction', label: 'IP Restriction', type: 'switch' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-orange-900 dark:text-orange-100 mb-2">Settings</h2>
        <p className="text-orange-600 dark:text-orange-400">Manage system preferences and configurations</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Sections */}
        <div className="lg:col-span-2 space-y-6">
          {settingSections.map((section, index) => {
            const Icon = section.icon;
            
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-400 shadow-lg">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-orange-900 dark:text-orange-100">{section.title}</h3>
                    </div>

                    <div className="space-y-4">
                      {section.settings.map((setting) => (
                        <div key={setting.id} className="flex items-center justify-between p-4 rounded-lg bg-white/50 dark:bg-gray-700/50">
                          <Label className="text-orange-700 dark:text-orange-300">
                            {setting.label}
                          </Label>
                          
                          {setting.type === 'switch' ? (
                            <Switch
                              checked={notifications[setting.id as keyof typeof notifications] ?? false}
                              onCheckedChange={(checked) =>
                                setNotifications((prev) => ({ ...prev, [setting.id]: checked }))
                              }
                            />
                          ) : (
                            <Input
                              defaultValue={setting.value}
                              className="w-48 bg-white dark:bg-gray-800 border-orange-200/50 dark:border-gray-600/50"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button className="w-full bg-gradient-to-r from-orange-400 to-yellow-400 text-white hover:shadow-xl hover:shadow-orange-400/50 transition-all duration-300">
              Save Changes
            </Button>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
            <div className="p-6">
              <h3 className="text-orange-900 dark:text-orange-100 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50 hover:from-orange-100 hover:to-yellow-100 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all"
                >
                  <Mail className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-orange-900 dark:text-orange-100">Change Email</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50 hover:from-orange-100 hover:to-yellow-100 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all"
                >
                  <Lock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-orange-900 dark:text-orange-100">Change Password</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50 hover:from-orange-100 hover:to-yellow-100 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all"
                >
                  <Database className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-orange-900 dark:text-orange-100">Backup Data</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 p-4 rounded-lg bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700/50 dark:to-gray-600/50 hover:from-orange-100 hover:to-yellow-100 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all"
                >
                  <Globe className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-orange-900 dark:text-orange-100">Language</span>
                </motion.button>
              </div>
            </div>
          </Card>

          {/* System Info */}
          <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
            <div className="p-6">
              <h3 className="text-orange-900 dark:text-orange-100 mb-4">System Information</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-orange-600 dark:text-orange-400">Version</span>
                  <span className="text-orange-900 dark:text-orange-100">2.5.1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-600 dark:text-orange-400">Last Update</span>
                  <span className="text-orange-900 dark:text-orange-100">Oct 20, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-600 dark:text-orange-400">License</span>
                  <span className="text-orange-900 dark:text-orange-100">Enterprise</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-orange-600 dark:text-orange-400">Status</span>
                  <span className="text-green-600 dark:text-green-400">Active</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
