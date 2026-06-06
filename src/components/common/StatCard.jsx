import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StatCard({ title, value, change, changeType = 'positive', icon: Icon, prefix = '', suffix = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-surface-500 dark:text-surface-400">{title}</span>
        {Icon && (
          <div className="w-10 h-10 rounded-xl gradient-bg-subtle flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary-500 dark:text-primary-400" />
          </div>
        )}
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-heading font-bold text-surface-800 dark:text-surface-100">
          {prefix}{typeof value === 'number' ? value.toLocaleString('en-IN') : value}{suffix}
        </span>
        {change !== undefined && (
          <span className={`flex items-center gap-0.5 text-xs font-semibold ${changeType === 'positive' ? 'text-accent-500' : 'text-red-500'}`}>
            {changeType === 'positive' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}%
          </span>
        )}
      </div>
    </motion.div>
  );
}
