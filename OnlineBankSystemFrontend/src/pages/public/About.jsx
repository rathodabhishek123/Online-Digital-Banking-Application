import { motion } from 'framer-motion';
import { FiAward, FiCompass, FiEye, FiShield, FiUsers, FiZap } from 'react-icons/fi';

export default function About() {
  const pillars = [
    {
      icon: <FiCompass />,
      title: 'Our Mission',
      desc: 'To make everyday banking fast, transparent, and accessible from any device with zero hidden friction.',
    },
    {
      icon: <FiEye />,
      title: 'Our Vision',
      desc: 'To set the standard for modern digital banking where real-time clarity empowers smarter financial decisions.',
    },
    {
      icon: <FiAward />,
      title: 'Our Commitment',
      desc: 'Accurate ledger tracking, responsive support, and intuitive tools for both customers and operations teams.',
    },
  ];

  const servicesSummary = [
    { icon: <FiZap />, title: 'Instant Onboarding', desc: 'Automated 12-digit account number issuance.' },
    { icon: <FiShield />, title: 'Protected Withdrawals', desc: 'Real-time balance checks before every debit.' },
    { icon: <FiUsers />, title: 'Customer & Admin Portals', desc: 'Dedicated workflows for account holders and staff.' },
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
          <span className="text-primary fw-semibold small text-uppercase">About DIGITALBANK</span>
          <h1 className="display-5 fw-bold mt-2 mb-3">Banking Reimagined for the Digital Era</h1>
          <p className="mx-auto lead" style={{ maxWidth: '720px', color: 'var(--db-text-muted)' }}>
            DIGITALBANK is a full-stack online banking platform combining a resilient Spring Boot &amp;
            MySQL core with a clean, responsive React experience.
          </p>
        </motion.div>

        <div className="row g-4 mb-5">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              className="col-md-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
            >
              <div className="db-card db-card-hover p-4 h-100">
                <div className="db-icon-box mb-3">{item.icon}</div>
                <h4 className="fw-bold">{item.title}</h4>
                <p className="mb-0" style={{ color: 'var(--db-text-muted)', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="db-card p-4 p-md-5">
          <h3 className="fw-bold mb-4 text-center">Core Banking Pillars</h3>
          <div className="row g-4">
            {servicesSummary.map((s) => (
              <div className="col-md-4" key={s.title}>
                <div className="d-flex align-items-start gap-3">
                  <div className="db-icon-box">{s.icon}</div>
                  <div>
                    <h6 className="fw-bold mb-1">{s.title}</h6>
                    <p className="small mb-0" style={{ color: 'var(--db-text-muted)' }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
