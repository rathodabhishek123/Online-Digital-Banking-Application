import { motion } from 'framer-motion';

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  accentColor = 'var(--db-royal)',
  accentBg = 'var(--db-royal-soft)',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay }}
      whileHover={{ y: -5, scale: 1.015 }}
      className="db-card db-card-hover p-4 h-100"
    >
      <div className="d-flex align-items-start justify-content-between gap-3">
        <div className="min-w-0">
          <p
            className="mb-1 small fw-semibold text-uppercase"
            style={{ color: 'var(--db-text-subtle)', letterSpacing: '0.05em' }}
          >
            {title}
          </p>
          <h3 className="mb-1 fw-bold text-truncate" style={{ fontSize: '1.55rem' }}>
            {value}
          </h3>
          {subtitle && (
            <p className="mb-0 small" style={{ color: 'var(--db-text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
        <div
          className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            backgroundColor: accentBg,
            color: accentColor,
            fontSize: '1.35rem',
          }}
        >
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
