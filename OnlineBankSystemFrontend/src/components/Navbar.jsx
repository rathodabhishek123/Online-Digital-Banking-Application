import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight,
  FiGrid,
  FiLogIn,
  FiMenu,
  FiShield,
  FiUserCheck,
  FiUserPlus,
  FiX,
} from 'react-icons/fi';
import { RiBankLine } from 'react-icons/ri';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isCustomerAuthenticated, isAdminAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setPortalModalOpen(false);
  }, [location.pathname]);

  const portalOptions = [
    {
      title: isCustomerAuthenticated ? 'Customer Dashboard' : 'Customer Login',
      desc: isCustomerAuthenticated
        ? 'Jump back into your active account overview.'
        : 'Access your Savings or Current account, deposits, and history.',
      to: isCustomerAuthenticated ? '/customer/dashboard' : '/login',
      icon: <FiUserCheck size={22} />,
      accent: '#3b5bff',
      bg: 'rgba(59, 91, 255, 0.14)',
    },
    {
      title: 'Open New Account',
      desc: 'Register in under 2 minutes with instant 12-digit account generation.',
      to: '/register',
      icon: <FiUserPlus size={22} />,
      accent: '#10b981',
      bg: 'rgba(16, 185, 129, 0.14)',
    },
    {
      title: isAdminAuthenticated ? 'Admin Console' : 'Admin Portal Login',
      desc: 'Manage customer profiles, balances, and system-wide ledgers.',
      to: isAdminAuthenticated ? '/admin/dashboard' : '/admin/login',
      icon: <FiShield size={22} />,
      accent: '#7c3aed',
      bg: 'rgba(124, 58, 237, 0.14)',
    },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="db-navbar-wrapper"
      >
        <div className="container">
          <nav className={`db-navbar-glass px-3 px-md-4 py-2 ${scrolled ? 'scrolled' : ''}`}>
            <div className="d-flex align-items-center justify-content-between">
              {/* Brand */}
              <Link
                to="/"
                className="d-flex align-items-center gap-2 fw-bold"
                style={{ color: 'var(--db-text)' }}
              >
                <motion.span
                  whileHover={{ rotate: 8, scale: 1.06 }}
                  className="db-brand-badge"
                >
                  <RiBankLine size={20} />
                </motion.span>
                <span className="font-display fs-5">
                  DIGITAL<span style={{ color: 'var(--db-cobalt)' }}>BANK</span>
                </span>
              </Link>

              {/* Desktop Navigation with layoutId Sliding Pill */}
              <div className="d-none d-lg-flex align-items-center gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`db-nav-link-pill ${isActive ? 'active' : ''}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navActivePill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="db-nav-active-bg"
                        />
                      )}
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Desktop Actions */}
              <div className="d-none d-lg-flex align-items-center gap-2">
                <ThemeToggle />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setPortalModalOpen(true)}
                  className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2"
                >
                  <FiGrid size={15} />
                  <span>Portals</span>
                </motion.button>

                {isCustomerAuthenticated ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/customer/dashboard')}
                    className="btn btn-db-primary btn-sm"
                  >
                    Dashboard
                  </motion.button>
                ) : (
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/register"
                      className="btn btn-db-primary btn-sm d-inline-flex align-items-center gap-2"
                    >
                      <FiUserPlus size={15} />
                      <span>Open Account</span>
                    </Link>
                  </motion.div>
                )}
              </div>

              {/* Mobile Controls */}
              <div className="d-flex d-lg-none align-items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setPortalModalOpen(true)}
                  className="btn btn-sm btn-db-outline px-2 py-1"
                  aria-label="Open Portals Modal"
                >
                  <FiLogIn size={17} />
                </button>
                <button
                  type="button"
                  className="btn btn-sm border rounded-3 p-2"
                  style={{ borderColor: 'var(--db-border)', color: 'var(--db-text)' }}
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label="Toggle navigation"
                >
                  {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                </button>
              </div>
            </div>

            {/* Animated Mobile Drawer */}
            <AnimatePresence>
              {mobileOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="d-lg-none overflow-hidden"
                >
                  <div className="pt-3 pb-2 d-flex flex-column gap-1 border-top mt-2" style={{ borderColor: 'var(--db-border)' }}>
                    {NAV_LINKS.map((item, idx) => {
                      const isActive = location.pathname === item.to;
                      return (
                        <motion.div
                          key={item.to}
                          initial={{ x: -12, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.05 }}
                        >
                          <Link
                            to={item.to}
                            className={`d-block px-3 py-2 rounded-3 fw-semibold ${
                              isActive ? 'text-white' : ''
                            }`}
                            style={{
                              background: isActive
                                ? 'linear-gradient(135deg, #3b5bff, #7c3aed)'
                                : 'transparent',
                              color: isActive ? '#fff' : 'var(--db-text-muted)',
                            }}
                          >
                            {item.label}
                          </Link>
                        </motion.div>
                      );
                    })}
                    <div className="d-flex gap-2 mt-2 pt-2 border-top" style={{ borderColor: 'var(--db-border)' }}>
                      <Link to="/login" className="btn btn-db-outline btn-sm flex-fill">
                        Login
                      </Link>
                      <Link to="/register" className="btn btn-db-primary btn-sm flex-fill">
                        Open Account
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </div>
      </motion.header>

      {/* Interactive Quick-Portal / Access Modal */}
      <AnimatePresence>
        {portalModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPortalModalOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(6, 9, 20, 0.68)',
              backdropFilter: 'blur(8px)',
              zIndex: 1060,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="db-card p-4 p-md-5 w-100"
              style={{ maxWidth: '540px' }}
            >
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <span className="small fw-semibold text-uppercase" style={{ color: 'var(--db-cobalt)' }}>
                    DIGITALBANK Access
                  </span>
                  <h4 className="fw-bold mb-0 mt-1">Choose Your Banking Portal</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPortalModalOpen(false)}
                  className="btn btn-sm rounded-circle border"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderColor: 'var(--db-border)',
                    color: 'var(--db-text)',
                  }}
                  aria-label="Close modal"
                >
                  <FiX />
                </button>
              </div>

              <div className="d-flex flex-column gap-3">
                {portalOptions.map((opt, idx) => (
                  <motion.div
                    key={opt.title}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    whileHover={{ x: 5, scale: 1.01 }}
                  >
                    <Link
                      to={opt.to}
                      onClick={() => setPortalModalOpen(false)}
                      className="db-card p-3 d-flex align-items-center justify-content-between gap-3"
                    >
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="d-inline-flex align-items-center justify-content-center flex-shrink-0"
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '13px',
                            backgroundColor: opt.bg,
                            color: opt.accent,
                          }}
                        >
                          {opt.icon}
                        </div>
                        <div>
                          <div className="fw-bold" style={{ color: 'var(--db-text)' }}>
                            {opt.title}
                          </div>
                          <div className="small" style={{ color: 'var(--db-text-muted)' }}>
                            {opt.desc}
                          </div>
                        </div>
                      </div>
                      <FiArrowRight style={{ color: opt.accent }} className="flex-shrink-0" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
