import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiClock,
  FiDollarSign,
  FiHome,
  FiLogOut,
  FiShield,
  FiUser,
  FiUsers,
  FiX,
} from 'react-icons/fi';
import { RiBankLine } from 'react-icons/ri';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ role = 'customer', isOpen, onClose }) {
  const { customer, admin, logoutCustomer, logoutAdmin } = useAuth();
  const navigate = useNavigate();

  const customerLinks = [
    { to: '/customer/dashboard', label: 'Dashboard', icon: <FiHome size={18} /> },
    { to: '/customer/deposit', label: 'Deposit Funds', icon: <FiArrowDownCircle size={18} /> },
    { to: '/customer/withdraw', label: 'Withdraw Funds', icon: <FiArrowUpCircle size={18} /> },
    { to: '/customer/balance', label: 'Check Balance', icon: <FiDollarSign size={18} /> },
    { to: '/customer/transactions', label: 'Transaction History', icon: <FiClock size={18} /> },
    { to: '/customer/profile', label: 'My Profile', icon: <FiUser size={18} /> },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Admin Overview', icon: <FiHome size={18} /> },
    { to: '/admin/customers', label: 'All Customers', icon: <FiUsers size={18} /> },
    { to: '/admin/transactions', label: 'All Transactions', icon: <FiClock size={18} /> },
  ];

  const links = role === 'admin' ? adminLinks : customerLinks;

  const handleLogout = () => {
    if (role === 'admin') {
      logoutAdmin();
      navigate('/admin/login');
    } else {
      logoutCustomer();
      navigate('/login');
    }
    onClose?.();
  };

  return (
    <>
      {isOpen && <div className="db-sidebar-backdrop d-lg-none" onClick={onClose} />}
      <aside className={`db-sidebar p-3 ${isOpen ? 'open' : ''}`}>
        <div className="d-flex align-items-center justify-content-between mb-4 px-2 pt-1">
          <Link to="/" className="d-flex align-items-center gap-2 text-white">
            <span className="db-brand-badge">
              <RiBankLine size={20} />
            </span>
            <span className="font-display fs-5 fw-bold">
              DIGITAL<span className="text-info">BANK</span>
            </span>
          </Link>
          <button
            type="button"
            className="btn btn-sm text-white d-lg-none"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <FiX size={20} />
          </button>
        </div>

        <div
          className="rounded-3 p-3 mb-4"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
        >
          <div className="d-flex align-items-center gap-2 mb-1">
            {role === 'admin' ? (
              <FiShield className="text-info" size={16} />
            ) : (
              <FiUser className="text-info" size={16} />
            )}
            <span className="small text-uppercase fw-semibold text-info">
              {role === 'admin' ? 'Admin Portal' : 'Customer Portal'}
            </span>
          </div>
          <div className="fw-semibold text-white text-truncate">
            {role === 'admin'
              ? admin?.adminName || admin?.username || 'Administrator'
              : customer?.fullName || customer?.username || 'Customer'}
          </div>
          {role === 'customer' && customer?.accno && (
            <div className="small text-secondary mt-1">A/C: {customer.accno}</div>
          )}
        </div>

        <nav className="d-flex flex-column gap-1 flex-grow-1">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `db-sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="pt-3 border-top border-secondary border-opacity-25">
          <button
            type="button"
            onClick={handleLogout}
            className="btn w-100 d-flex align-items-center justify-content-center gap-2 text-white rounded-3 py-2"
            style={{ backgroundColor: 'rgba(220, 38, 38, 0.2)', border: '1px solid rgba(220, 38, 38, 0.35)' }}
          >
            <FiLogOut size={17} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
