import { motion } from 'motion/react';
import {
  LayoutDashboard,
  Network,
  Cpu,
  Calendar,
  BarChart3,
  FileText,
  Bell,
  Settings as SettingsIcon,
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'diagram', label: 'Diagram', icon: Network },
  { id: 'equipment', label: 'Equipment', icon: Cpu },
  { id: 'scheduling', label: 'Scheduling', icon: Calendar },
  { id: 'comparison', label: 'Comparison', icon: BarChart3 },
  { id: 'report', label: 'Report', icon: FileText },
  { id: 'alarm', label: 'Alarm', icon: Bell },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 backdrop-blur-xl bg-white/40 dark:bg-gray-900/40 border-r border-orange-200/50 dark:border-gray-700/50 shadow-xl">
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center shadow-lg shadow-orange-400/50">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-orange-900 dark:text-orange-100">BMS</h2>
              <p className="text-sm text-orange-600 dark:text-orange-400">Control Panel</p>
            </div>
          </div>
        </motion.div>

        <nav className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setActivePage(item.id)}
                className={`w-full group relative`}
              >
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg shadow-orange-400/50'
                      : 'text-orange-800 dark:text-orange-200 hover:bg-white/50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                
                {/* Glow effect on hover */}
                {!isActive && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-400/0 to-yellow-400/0 group-hover:from-orange-400/10 group-hover:to-yellow-400/10 transition-all duration-300"></div>
                )}
              </motion.button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
