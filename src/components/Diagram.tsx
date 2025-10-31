import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Server, Wifi, Database, Shield } from 'lucide-react';

const nodes = [
  { id: 1, label: 'Main Server', icon: Server, x: 50, y: 20, connections: [2, 3] },
  { id: 2, label: 'Network Hub', icon: Wifi, x: 20, y: 60, connections: [4] },
  { id: 3, label: 'Database', icon: Database, x: 80, y: 60, connections: [4] },
  { id: 4, label: 'Security', icon: Shield, x: 50, y: 90, connections: [] },
];

export function Diagram() {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-orange-900 dark:text-orange-100 mb-2">System Diagram</h2>
        <p className="text-orange-600 dark:text-orange-400">Network topology and connections</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
          <div className="p-8">
            <div className="relative h-[500px]">
              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {nodes.map((node) =>
                  node.connections.map((targetId) => {
                    const target = nodes.find((n) => n.id === targetId);
                    if (!target) return null;
                    
                    return (
                      <motion.line
                        key={`${node.id}-${targetId}`}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.3 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        x1={`${node.x}%`}
                        y1={`${node.y}%`}
                        x2={`${target.x}%`}
                        y2={`${target.y}%`}
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-orange-400 dark:text-orange-500"
                        strokeDasharray="5,5"
                      />
                    );
                  })
                )}
              </svg>

              {/* Nodes */}
              {nodes.map((node, index) => {
                const Icon = node.icon;
                
                return (
                  <motion.div
                    key={node.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.2, type: 'spring' }}
                    whileHover={{ scale: 1.1 }}
                    className="absolute"
                    style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="relative group cursor-pointer">
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center shadow-xl group-hover:shadow-2xl group-hover:shadow-orange-400/50 transition-all duration-300">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      
                      {/* Glow effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-400 to-yellow-400 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                      
                      {/* Label */}
                      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <p className="text-sm text-orange-900 dark:text-orange-100 px-3 py-1 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
                          {node.label}
                        </p>
                      </div>
                      
                      {/* Pulse animation */}
                      <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-400 to-yellow-400"
                      ></motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl">
          <div className="p-6">
            <h3 className="text-orange-900 dark:text-orange-100 mb-4">Connection Status</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {nodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div key={node.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/50 dark:bg-gray-700/50">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-orange-900 dark:text-orange-100">{node.label}</p>
                      <p className="text-xs text-green-600 dark:text-green-400">Active</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
