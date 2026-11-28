import { motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`btn btn-sm d-inline-flex align-items-center justify-content-center rounded-circle border ${className}`}
      style={{
        width: '38px',
        height: '38px',
        backgroundColor: 'var(--db-surface-alt)',
        borderColor: 'var(--db-border)',
        color: isDark ? '#fbbf24' : 'var(--db-navy)',
      }}
    >
      {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
    </motion.button>
  );
}
