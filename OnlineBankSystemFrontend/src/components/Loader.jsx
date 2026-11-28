import { motion } from 'framer-motion';

export function SpinnerLoader({ label = 'Loading...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '3.5px solid var(--db-border)',
          borderTopColor: 'var(--db-royal)',
        }}
      />
      {label && (
        <span className="mt-3 small fw-medium" style={{ color: 'var(--db-text-muted)' }}>
          {label}
        </span>
      )}
    </div>
  );
}

export function CardSkeleton({ count = 3 }) {
  return (
    <div className="row g-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div className="col-md-4" key={idx}>
          <div className="db-card p-4">
            <div className="db-skeleton mb-3" style={{ width: '44px', height: '44px' }} />
            <div className="db-skeleton mb-2" style={{ width: '55%', height: '14px' }} />
            <div className="db-skeleton" style={{ width: '75%', height: '26px' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 5 }) {
  return (
    <div className="db-card p-3">
      {Array.from({ length: rows }).map((_, r) => (
        <div className="d-flex gap-3 py-2" key={r}>
          {Array.from({ length: cols }).map((__, c) => (
            <div
              key={c}
              className="db-skeleton flex-fill"
              style={{ height: '18px' }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default SpinnerLoader;
