import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';

export default function CustomerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { customer } = useAuth();
  const location = useLocation();

  return (
    <div className="db-dashboard-wrapper">
      <Sidebar
        role="customer"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="db-dashboard-main">
        <header className="db-topbar">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-sm border d-lg-none rounded-3 p-2"
              style={{ borderColor: 'var(--db-border)', color: 'var(--db-text)' }}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={19} />
            </button>
            <div>
              <h6 className="mb-0 fw-bold">Customer Banking Portal</h6>
              <small style={{ color: 'var(--db-text-subtle)' }}>
                {customer?.accountType || 'SAVING'} Account • {customer?.accountStatus || 'Active'}
              </small>
            </div>
          </div>
          <div className="d-flex align-items-center gap-3">
            <ThemeToggle />
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="p-3 p-md-4 flex-grow-1"
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
