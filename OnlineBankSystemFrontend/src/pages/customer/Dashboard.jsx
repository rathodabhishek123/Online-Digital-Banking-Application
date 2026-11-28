import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiClock,
  FiCreditCard,
  FiDollarSign,
  FiRefreshCw,
  FiTrendingDown,
  FiTrendingUp,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import StatCard from "../../components/StatCard";
import AnimatedBalance from "../../components/AnimatedBalance";
import { CardSkeleton, TableSkeleton } from "../../components/Loader";
import {
  formatAccountNumber,
  formatCurrency,
  formatDateTime,
  formatTransactionLabel,
  isDepositTransaction,
} from "../../utils/formatters";

export default function Dashboard() {
  const { customer, updateCustomerSession, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadDashboardData = useCallback(
    async (isRefresh = false) => {
      if (!customer?.id || !customer?.accno) return;
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("token");
        const config = {
          timeout: 15000,
          ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
        };

        const [accountRes, txRes] = await Promise.all([
          axios.get(
            `http://localhost:8080/account/${encodeURIComponent(customer.accno)}`,
            config,
          ),
          axios.get(
            `http://localhost:8080/viewTransactionById/${encodeURIComponent(customer.id)}`,
            config,
          ),
        ]);

        if (accountRes.data && accountRes.data.id) {
          updateCustomerSession(accountRes.data);
        }

        const txList = Array.isArray(txRes.data) ? txRes.data : [];
        const sorted = [...txList].sort((a, b) => (b.tid || 0) - (a.tid || 0));
        setTransactions(sorted);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          logoutCustomer();
          navigate("/login", { replace: true });
          return;
        }
        const serverMsg =
          typeof err.response?.data === "string"
            ? err.response.data
            : err.response?.data?.message || err.response?.data?.error;
        setError(
          serverMsg ||
            (!err.response
              ? `Unable to reach DIGITALBANK server on http://localhost:8080.`
              : "Failed to load dashboard data."),
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [
      customer?.id,
      customer?.accno,
      updateCustomerSession,
      logoutCustomer,
      navigate,
    ],
  );

  useEffect(() => {
    loadDashboardData(false);
  }, [loadDashboardData]);

  const { totalDeposits, totalWithdrawals } = useMemo(() => {
    return transactions.reduce(
      (acc, tx) => {
        const amt = Number(tx.traAmount) || 0;
        if (isDepositTransaction(tx.traType)) {
          acc.totalDeposits += amt;
        } else {
          acc.totalWithdrawals += amt;
        }
        return acc;
      },
      { totalDeposits: 0, totalWithdrawals: 0 },
    );
  }, [transactions]);

  const recentTransactions = transactions.slice(0, 5);

  const quickActions = [
    {
      label: "Deposit",
      to: "/customer/deposit",
      icon: <FiArrowDownCircle size={20} />,
      color: "var(--db-success)",
      bg: "var(--db-success-soft)",
    },
    {
      label: "Withdraw",
      to: "/customer/withdraw",
      icon: <FiArrowUpCircle size={20} />,
      color: "var(--db-danger)",
      bg: "var(--db-danger-soft)",
    },
    {
      label: "Check Balance",
      to: "/customer/balance",
      icon: <FiDollarSign size={20} />,
      color: "var(--db-royal)",
      bg: "var(--db-royal-soft)",
    },
    {
      label: "Transaction History",
      to: "/customer/transactions",
      icon: <FiClock size={20} />,
      color: "#06b6d4",
      bg: "rgba(6, 182, 212, 0.14)",
    },
    {
      label: "View Profile",
      to: "/customer/profile",
      icon: <FiUser size={20} />,
      color: "#7c3aed",
      bg: "rgba(124, 58, 237, 0.14)",
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <div>
          <h3 className="fw-bold mb-1">
            Welcome back, {customer?.fullName || customer?.username}!
          </h3>
          <p className="mb-0 small" style={{ color: "var(--db-text-muted)" }}>
            Here is your live account overview and recent banking activity.
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => loadDashboardData(true)}
          disabled={refreshing}
          className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2 align-self-start"
        >
          <FiRefreshCw size={15} />
          <span>{refreshing ? "Refreshing..." : "Refresh Overview"}</span>
        </motion.button>
      </div>

      {error && (
        <div className="alert alert-danger mb-0" role="alert">
          {error}
        </div>
      )}

      {/* Virtual Card + Stats */}
      <div className="row g-4">
        <div className="col-lg-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35 }}
            className="db-virtual-card h-100 d-flex flex-column justify-content-between"
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="badge bg-white bg-opacity-25 text-white px-3 py-1 rounded-pill">
                {customer?.accountType || "SAVING"} ACCOUNT
              </span>
              <span className="badge bg-success text-white px-3 py-1 rounded-pill">
                {customer?.accountStatus || "Active"}
              </span>
            </div>

            <div className="my-2">
              <div className="small opacity-75">Account Number</div>
              <div className="fs-4 fw-bold font-monospace">
                {formatAccountNumber(customer?.accno)}
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-end mt-3 pt-3 border-top border-white border-opacity-25">
              <div>
                <div className="small opacity-75">Current Balance</div>
                <div className="fs-2 fw-bold">
                  <AnimatedBalance value={customer?.balance} />
                </div>
              </div>
              <FiCreditCard size={28} className="opacity-75" />
            </div>
          </motion.div>
        </div>

        <div className="col-lg-7">
          {loading ? (
            <CardSkeleton count={3} />
          ) : (
            <div className="row g-4 h-100">
              <div className="col-sm-6">
                <StatCard
                  title="Total Deposits"
                  value={<AnimatedBalance value={totalDeposits} />}
                  subtitle="Cumulative credits"
                  icon={<FiTrendingUp />}
                  accentColor="var(--db-success)"
                  accentBg="var(--db-success-soft)"
                  delay={0.05}
                />
              </div>
              <div className="col-sm-6">
                <StatCard
                  title="Total Withdrawals"
                  value={<AnimatedBalance value={totalWithdrawals} />}
                  subtitle="Cumulative debits"
                  icon={<FiTrendingDown />}
                  accentColor="var(--db-danger)"
                  accentBg="var(--db-danger-soft)"
                  delay={0.1}
                />
              </div>
              <div className="col-12">
                <div className="db-card p-4">
                  <h6 className="fw-bold mb-3">Quick Actions</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {quickActions.map((action) => (
                      <motion.div
                        key={action.to}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <Link
                          to={action.to}
                          className="btn btn-sm d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold"
                          style={{
                            backgroundColor: action.bg,
                            color: action.color,
                            border: "1px solid transparent",
                          }}
                        >
                          {action.icon}
                          <span>{action.label}</span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="db-card overflow-hidden">
        <div
          className="p-4 d-flex justify-content-between align-items-center border-bottom"
          style={{ borderColor: "var(--db-border)" }}
        >
          <div>
            <h5 className="fw-bold mb-0">Recent Transactions</h5>
            <small style={{ color: "var(--db-text-muted)" }}>
              Latest activity on account {customer?.accno}
            </small>
          </div>
          <Link
            to="/customer/transactions"
            className="btn btn-db-outline btn-sm"
          >
            View All
          </Link>
        </div>

        {loading ? (
          <div className="p-3">
            <TableSkeleton rows={4} cols={5} />
          </div>
        ) : recentTransactions.length === 0 ? (
          <div className="text-center py-5 px-3">
            <FiClock
              size={36}
              className="mb-2"
              style={{ color: "var(--db-text-subtle)" }}
            />
            <h6 className="fw-bold">No Transactions Yet</h6>
            <p className="small mb-3" style={{ color: "var(--db-text-muted)" }}>
              Make your first deposit or withdrawal to see your ledger history
              here.
            </p>
            <Link to="/customer/deposit" className="btn btn-db-primary btn-sm">
              Make a Deposit
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table db-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th className="text-end">Amount</th>
                  <th className="text-end">Closing Balance</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx, idx) => {
                  const isDeposit = isDepositTransaction(tx.traType);
                  return (
                    <motion.tr
                      key={tx.tid}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <td className="fw-semibold">#{tx.tid}</td>
                      <td>
                        <span
                          className={
                            isDeposit ? "db-badge-deposit" : "db-badge-withdraw"
                          }
                        >
                          {isDeposit ? (
                            <FiArrowDownCircle />
                          ) : (
                            <FiArrowUpCircle />
                          )}
                          {formatTransactionLabel(tx.traType)}
                        </span>
                      </td>
                      <td
                        className="small"
                        style={{ color: "var(--db-text-muted)" }}
                      >
                        {formatDateTime(tx.traDate)}
                      </td>
                      <td
                        className={`text-end fw-bold ${
                          isDeposit ? "text-success" : "text-danger"
                        }`}
                      >
                        {isDeposit ? "+" : "-"} {formatCurrency(tx.traAmount)}
                      </td>
                      <td className="text-end fw-semibold">
                        {formatCurrency(tx.closingBalance)}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
