import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Wind, Lightbulb, Droplets, Fan, Power } from 'lucide-react';
import { useState } from 'react';

const equipmentList = [
  {
    id: 1,
    name: 'HVAC Unit 1',
    type: 'Cooling',
    status: 'active',
    temperature: '22°C',
    power: '85%',
    icon: Wind,
  },
  {
    id: 2,
    name: 'Lighting System A',
    type: 'Lighting',
    status: 'active',
    brightness: '75%',
    power: '60%',
    icon: Lightbulb,
  },
  {
    id: 3,
    name: 'Water Pump 1',
    type: 'Plumbing',
    status: 'inactive',
    pressure: '3.2 bar',
    power: '0%',
    icon: Droplets,
  },
  {
    id: 4,
    name: 'Ventilation Fan',
    type: 'Ventilation',
    status: 'active',
    speed: '1200 RPM',
    power: '45%',
    icon: Fan,
  },
  {
    id: 5,
    name: 'HVAC Unit 2',
    type: 'Cooling',
    status: 'active',
    temperature: '23°C',
    power: '78%',
    icon: Wind,
  },
  {
    id: 6,
    name: 'Lighting System B',
    type: 'Lighting',
    status: 'inactive',
    brightness: '0%',
    power: '0%',
    icon: Lightbulb,
  },
];

export function Equipment() {
  const [equipmentStates, setEquipmentStates] = useState(
    equipmentList.map((eq) => ({ id: eq.id, active: eq.status === 'active' }))
  );

  const toggleEquipment = (id: number) => {
    setEquipmentStates((prev) =>
      prev.map((eq) => (eq.id === id ? { ...eq, active: !eq.active } : eq))
    );
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h2 className="text-orange-900 dark:text-orange-100 mb-2">Equipment Management</h2>
          <p className="text-orange-600 dark:text-orange-400">Monitor and control building equipment</p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg hover:shadow-xl hover:shadow-orange-400/50 transition-all duration-300 flex items-center gap-2"
        >
          <Power className="w-5 h-5" />
          Control All
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipmentList.map((equipment, index) => {
          const Icon = equipment.icon;
          const isActive = equipmentStates.find((eq) => eq.id === equipment.id)?.active;
          
          return (
            <motion.div
              key={equipment.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="relative overflow-hidden backdrop-blur-xl bg-white/60 dark:bg-gray-800/60 border-orange-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="p-6">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-400 shadow-lg ${
                      isActive ? 'shadow-orange-400/50' : 'opacity-50'
                    } transition-all duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <Switch
                      checked={isActive}
                      onCheckedChange={() => toggleEquipment(equipment.id)}
                    />
                  </div>

                  {/* Equipment Info */}
                  <div className="mb-4">
                    <h3 className="text-orange-900 dark:text-orange-100 mb-1">{equipment.name}</h3>
                    <p className="text-sm text-orange-600 dark:text-orange-400">{equipment.type}</p>
                  </div>

                  {/* Status Badge */}
                  <Badge 
                    className={`mb-4 ${
                      isActive
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400'
                    }`}
                  >
                    {isActive ? 'Active' : 'Inactive'}
                  </Badge>

                  {/* Metrics */}
                  <div className="space-y-2">
                    {equipment.temperature && (
                      <div className="flex justify-between text-sm">
                        <span className="text-orange-600 dark:text-orange-400">Temperature</span>
                        <span className="text-orange-900 dark:text-orange-100">{equipment.temperature}</span>
                      </div>
                    )}
                    {equipment.brightness && (
                      <div className="flex justify-between text-sm">
                        <span className="text-orange-600 dark:text-orange-400">Brightness</span>
                        <span className="text-orange-900 dark:text-orange-100">{equipment.brightness}</span>
                      </div>
                    )}
                    {equipment.pressure && (
                      <div className="flex justify-between text-sm">
                        <span className="text-orange-600 dark:text-orange-400">Pressure</span>
                        <span className="text-orange-900 dark:text-orange-100">{equipment.pressure}</span>
                      </div>
                    )}
                    {equipment.speed && (
                      <div className="flex justify-between text-sm">
                        <span className="text-orange-600 dark:text-orange-400">Speed</span>
                        <span className="text-orange-900 dark:text-orange-100">{equipment.speed}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-orange-600 dark:text-orange-400">Power Usage</span>
                      <span className="text-orange-900 dark:text-orange-100">{equipment.power}</span>
                    </div>
                  </div>
                </div>

                {/* Glow effect for active equipment */}
                {isActive && (
                  <motion.div
                    animate={{ opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-br from-orange-400/10 to-yellow-400/10 pointer-events-none"
                  ></motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
