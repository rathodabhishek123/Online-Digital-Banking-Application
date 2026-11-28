import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FiActivity,
  FiCreditCard,
  FiDollarSign,
  FiRefreshCw,
  FiSearch,
  FiUsers,
  FiMail,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/StatCard";
import { CardSkeleton, TableSkeleton } from "../../components/Loader";
import { formatAccountNumber, formatCurrency } from "../../utils/formatters";

export default function AdminDashboard() {
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [displayedCustomers, setDisplayedCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  // Load dashboard data
  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const config = {
        timeout: 15000,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      };

      const [custRes, txRes, contactRes] = await Promise.all([
        axios.get("http://localhost:8080/admin/viewAllCustomer", config),
        axios.get("http://localhost:8080/admin/viewTransaction", config),
        axios.get("http://localhost:8080/admin/viewContactMessage", config),
      ]);

      console.log("Customer API Response:", custRes.data);

      // Remove customer password before storing frontend data
      const custList = Array.isArray(custRes.data)
        ? custRes.data.map(({ password, ...safe }) => safe)
        : [];

      const txList = Array.isArray(txRes.data) ? txRes.data : [];

      const contactList = Array.isArray(contactRes.data) ? contactRes.data : [];

      const sortedCust = [...custList].sort(
        (a, b) => (b.id || 0) - (a.id || 0),
      );

      setCustomers(sortedCust);
      setDisplayedCustomers(sortedCust);
      setTransactions(txList);
      setContactMessages(contactList);
    } catch (err) {
      console.error("Dashboard loading error:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        logoutAdmin();
        navigate("/admin/login", { replace: true });
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load dashboard data. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [logoutAdmin, navigate]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  // Customer search
  const handleSearch = (value) => {
    setSearchQuery(value);
    setSearching(true);

    const query = value.trim().toLowerCase();

    if (!query) {
      setDisplayedCustomers(customers);
      setSearching(false);
      return;
    }

    const filtered = customers.filter((customer) => {
      const name = customer.name?.toLowerCase() || "";
      const email = customer.email?.toLowerCase() || "";
      const account = String(customer.accno || "");
      const id = String(customer.id || "");

      return (
        name.includes(query) ||
        email.includes(query) ||
        account.includes(query) ||
        id.includes(query)
      );
    });

    setDisplayedCustomers(filtered);
    setSearching(false);
  };

  // Dashboard calculations
  const totalCustomers = customers.length;

  const totalAccounts = customers.filter(
    (customer) => customer.accno != null,
  ).length;

  const totalBalance = customers.reduce((total, customer) => {
    if (customer.accounts && Array.isArray(customer.accounts)) {
      return (
        total +
        customer.accounts.reduce(
          (accountTotal, account) =>
            accountTotal + Number(account.balance || 0),
          0,
        )
      );
    }

    return total + Number(customer.balance || 0);
  }, 0);

  const totalTransactions = transactions.length;

  return (
    <div className="container-fluid py-4">
      {/* Dashboard Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4"
      >
        <div>
          <h2 className="fw-bold mb-1">Admin Dashboard</h2>

          <p className="mb-0" style={{ color: "var(--db-text-muted)" }}>
            Overview of your banking system.
          </p>
        </div>

        <button
          className="btn-db-outline d-flex align-items-center gap-2"
          onClick={loadOverview}
          disabled={loading}
        >
          <FiRefreshCw className={loading ? "spin" : ""} />
          Refresh
        </button>
      </motion.div>

      {/* Error Message */}
      {error && <div className="alert alert-danger mb-4">{error}</div>}

      {/* Statistics */}
      {loading ? (
        <div className="row g-4 mb-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div className="col-sm-6 col-lg-4 col-xl-3" key={item}>
              <CardSkeleton />
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="row g-4 mb-4"
        >
          {/* Total Customers */}
          <div className="col-sm-6 col-xl-3">
            <StatCard
              title="Total Customers"
              value={totalCustomers}
              subtitle="Registered customers"
              icon={<FiUsers />}
              accentColor="#2563eb"
              accentBg="rgba(37, 99, 235, 0.12)"
              delay={0}
            />
          </div>

          {/* Total Accounts */}
          <div className="col-sm-6 col-xl-3">
            <StatCard
              title="Total Accounts"
              value={totalAccounts}
              subtitle="Bank accounts"
              icon={<FiCreditCard />}
              accentColor="#7c3aed"
              accentBg="rgba(124, 58, 237, 0.12)"
              delay={0.1}
            />
          </div>

          {/* Total Balance */}
          <div className="col-sm-6 col-xl-3">
            <StatCard
              title="Total Bank Liquidity"
              value={formatCurrency(totalBalance)}
              subtitle="Total account balances"
              icon={<FiDollarSign />}
              accentColor="#059669"
              accentBg="rgba(5, 150, 105, 0.12)"
              delay={0.2}
            />
          </div>

          {/* Total Transactions */}
          <div className="col-sm-6 col-xl-3">
            <StatCard
              title="Total Transactions"
              value={totalTransactions}
              subtitle="Recorded transactions"
              icon={<FiActivity />}
              accentColor="#ea580c"
              accentBg="rgba(234, 88, 12, 0.12)"
              delay={0.3}
            />
          </div>

          {/* Contact Requests */}
          <div className="col-sm-6 col-xl-3">
            <StatCard
              title="Contact Requests"
              value={contactMessages.length}
              subtitle="Customer enquiries"
              icon={<FiMail />}
              accentColor="#db2777"
              accentBg="rgba(219, 39, 119, 0.12)"
              delay={0.4}
            />
          </div>
        </motion.div>
      )}

      {/* Recent Customers */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="db-card overflow-hidden mb-4"
      >
        {/* Customer Header */}
        <div
          className="p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 border-bottom"
          style={{ borderColor: "var(--db-border)" }}
        >
          <div>
            <h5 className="fw-bold mb-1">
              <FiUsers className="me-2" />
              Recent Customers
            </h5>

            <small style={{ color: "var(--db-text-muted)" }}>
              Manage and view registered customers.
            </small>
          </div>

          <Link
            to="/admin/customers"
            className="btn-db-outline text-decoration-none"
          >
            View All Customers
          </Link>
        </div>

        {/* Search */}
        <div className="p-3 border-bottom">
          <div className="position-relative">
            <FiSearch
              className="position-absolute top-50 translate-middle-y ms-3"
              style={{ color: "var(--db-text-muted)" }}
            />

            <input
              type="text"
              className="form-control ps-5"
              placeholder="Search customers by name, email, account or ID..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Customer Table */}
        {loading ? (
          <div className="p-3">
            <TableSkeleton rows={5} cols={5} />
          </div>
        ) : displayedCustomers.length === 0 ? (
          <div className="text-center py-5">
            <FiUsers
              size={40}
              className="mb-3"
              style={{ color: "var(--db-text-muted)" }}
            />

            <h6 className="fw-bold">No Customers Found</h6>

            <p className="mb-0" style={{ color: "var(--db-text-muted)" }}>
              {searchQuery
                ? "No customers match your search."
                : "Customers will appear here."}
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table db-table align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Account</th>
                  <th>Balance</th>
                </tr>
              </thead>

              <tbody>
                {displayedCustomers.slice(0, 10).map((customer) => (
                  <tr key={customer.id}>
                    <td className="font-monospace">#{customer.id}</td>

                    <td className="fw-semibold">
                      {customer.name || customer.fullName || "N/A"}
                    </td>

                    <td>{customer.email || "N/A"}</td>

                    <td className="font-monospace">
                      {customer.accno != null
                        ? formatAccountNumber(customer.accno)
                        : "N/A"}
                    </td>

                    <td className="fw-semibold">
                      {formatCurrency(
                        customer.balance ||
                          customer.accounts?.[0]?.balance ||
                          0,
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Customer Footer */}
        {!loading && displayedCustomers.length > 0 && (
          <div
            className="p-3 border-top d-flex justify-content-between align-items-center"
            style={{ borderColor: "var(--db-border)" }}
          >
            <small style={{ color: "var(--db-text-muted)" }}>
              Showing {Math.min(displayedCustomers.length, 10)} of{" "}
              {displayedCustomers.length} customers
            </small>
          </div>
        )}
      </motion.div>

      {/* Contact Requests */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="db-card overflow-hidden mb-4"
      >
        {/* Contact Header */}
        <div
          className="p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 border-bottom"
          style={{ borderColor: "var(--db-border)" }}
        >
          <div>
            <h5 className="fw-bold mb-1 d-flex align-items-center gap-2">
              <FiMail />
              Contact Requests
            </h5>

            <small style={{ color: "var(--db-text-muted)" }}>
              Messages submitted by customers through the Contact page.
            </small>
          </div>

          <span className="db-badge-active">
            {contactMessages.length} Messages
          </span>
        </div>

        {/* Contact Table */}
        {loading ? (
          <div className="p-3">
            <TableSkeleton rows={3} cols={5} />
          </div>
        ) : contactMessages.length === 0 ? (
          <div className="text-center py-5">
            <FiMail
              size={40}
              className="mb-3"
              style={{ color: "var(--db-text-muted)" }}
            />

            <h6 className="fw-bold">No Contact Requests</h6>

            <p className="mb-0" style={{ color: "var(--db-text-muted)" }}>
              Customer enquiries will appear here when submitted.
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table db-table align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                </tr>
              </thead>

              <tbody>
                {[...contactMessages]
                  .sort((a, b) => (b.id || 0) - (a.id || 0))
                  .map((message) => (
                    <tr key={message.id}>
                      <td className="font-monospace">#{message.id}</td>

                      <td className="fw-semibold text-nowrap">
                        {message.name || "N/A"}
                      </td>

                      <td>
                        <a href={`mailto:${message.email}`}>
                          {message.email || "N/A"}
                        </a>
                      </td>

                      <td>{message.subject || "N/A"}</td>

                      <td
                        style={{
                          minWidth: "280px",
                          maxWidth: "450px",
                        }}
                      >
                        <div
                          style={{
                            whiteSpace: "pre-wrap",
                            overflowWrap: "anywhere",
                          }}
                        >
                          {message.message || "N/A"}
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  );
}
