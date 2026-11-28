import { Link } from 'react-router-dom';
import { RiBankLine } from 'react-icons/ri';
import { FiMail, FiMapPin, FiPhone, FiShield } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="db-footer pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="db-brand-badge">
                <RiBankLine size={20} />
              </span>
              <span className="font-display fs-5 fw-bold text-white">
                DIGITAL<span className="text-info">BANK</span>
              </span>
            </div>
            <p className="small text-secondary mb-3" style={{ maxWidth: '340px', lineHeight: 1.7 }}>
              Modern digital banking built for speed, clarity, and everyday financial control.
              Open Savings or Current accounts in minutes and manage transactions seamlessly.
            </p>
            <div className="d-inline-flex align-items-center gap-2 small text-info">
              <FiShield size={15} />
              <span>256-Bit Encrypted Transport Ready</span>
            </div>
          </div>

          <div className="col-6 col-lg-2">
            <h6 className="text-white fw-semibold mb-3">Company</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="text-white fw-semibold mb-3">Banking Portals</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/register">Open New Account</Link></li>
              <li><Link to="/login">Customer Login</Link></li>
              <li><Link to="/customer/dashboard">Customer Dashboard</Link></li>
              <li><Link to="/admin/login">Admin Portal</Link></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h6 className="text-white fw-semibold mb-3">Headquarters</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-secondary">
              <li className="d-flex align-items-start gap-2">
                <FiMapPin className="mt-1 flex-shrink-0 text-info" />
                <span>DIGITALBANK Tower, Baner Road, Pune, Maharashtra 411045</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiPhone className="flex-shrink-0 text-info" />
                <span>+91 20 6789 4321</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiMail className="flex-shrink-0 text-info" />
                <span>support@digitalbank.example</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-3 gap-2 small text-secondary">
          <span>&copy; {new Date().getFullYear()} DIGITALBANK Online Banking System. All rights reserved.</span>
          <span>Powered by React.js &amp; Spring Boot</span>
        </div>
      </div>
    </footer>
  );
}
