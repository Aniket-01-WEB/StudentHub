import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  glass = true,
  padding = 'p-6',
  onClick,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      className={`${glass ? 'glass-card' : 'bg-white dark:bg-surface-800 rounded-2xl shadow-card'} ${padding} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
