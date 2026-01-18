'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

/**
 * Animated stat card component for displaying metrics
 * @param {Object} props
 * @param {string} props.label - Stat label
 * @param {string} props.value - Stat value
 * @param {React.ComponentType} props.icon - Icon component
 * @param {number} props.index - Animation delay index
 */
export function StatCard({ label, value, icon: Icon, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            {Icon && (
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Icon className="h-6 w-6 text-white" />
              </div>
            )}
            <div>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-3xl font-bold">{value}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
