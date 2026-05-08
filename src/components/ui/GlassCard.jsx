import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', ...props }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      className={`glass rounded-3xl p-6 sm:p-8 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}