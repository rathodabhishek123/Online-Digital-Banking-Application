import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiBriefcase,
  FiClock,
  FiDollarSign,
} from 'react-icons/fi';

export default function Services() {
  const services = [
    {
      icon: <FiDollarSign />,
      title: 'Savings Account (SAVING)',
      desc: 'Designed for individuals looking to build reserves with instant deposits, balance tracking, and full transaction visibility.',
      cta: 'Open Savings Account',
      to: '/register',
    },
    {
      icon: <FiBriefcase />,
      title: 'Current Account (CURRENT)',
      desc: 'Built for businesses and high-frequency transactions with effortless account management and real-time ledger updates.',
      cta: 'Open Current Account',
      to: '/register',
    },
    {
      icon: <FiArrowDownCircle />,
      title: 'Instant Deposit',
      desc: 'Add funds to your account number anytime. Every deposit immediately updates your balance and logs a timestamped receipt.',
      cta: 'Go to Deposit',
      to: '/customer/deposit',
    },
    {
      icon: <FiArrowUpCircle />,
      title: 'Protected Withdrawal',
      desc: 'Withdraw funds with built-in available balance verification so you never accidentally overdraw your account.',
      cta: 'Go to Withdraw',
      to: '/customer/withdraw',
    },
    {
      icon: <FiDollarSign />,
      title: 'Balance Enquiry',
      desc: 'Check your live account balance and account status with one-click refresh directly from the Spring Boot API.',
      cta: 'Check Balance',
      to: '/customer/balance',
    },
    {
      icon: <FiClock />,
      title: 'Transaction History',
      desc: 'Filter, search, and review all deposits and withdrawals with Transaction IDs and closing balances.',
      cta: 'View History',
      to: '/customer/transactions',
    },
  ];

  return (
    <div className="py-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center mb-5"
        >
          <span className="text-primary fw-semibold small text-uppercase">Banking Services</span>
          <h1 className="display-5 fw-bold mt-2 mb-3">Everything You Need in One Place</h1>
          <p className="mx-auto" style={{ maxWidth: '640px', color: 'var(--db-text-muted)' }}>
            Explore the full suite of DIGITALBANK accounts and real-time transaction tools.
          </p>
        </motion.div>

        <div className="row g-4">
          {services.map((srv, idx) => (
            <motion.div
              key={srv.title}
              className="col-md-6 col-lg-4"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <div className="db-card db-card-hover p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="db-icon-box mb-3">{srv.icon}</div>
                  <h5 className="fw-bold mb-2">{srv.title}</h5>
                  <p className="small mb-4" style={{ color: 'var(--db-text-muted)', lineHeight: 1.65 }}>
                    {srv.desc}
                  </p>
                </div>
                <Link to={srv.to} className="btn btn-db-outline btn-sm align-self-start">
                  {srv.cta}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
