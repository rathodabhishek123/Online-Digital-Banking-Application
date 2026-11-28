import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiClock,
  FiRefreshCw,
  FiSearch,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { TableSkeleton } from "../../components/Loader";
import {
  formatCurrency,
  formatDateTime,
  formatTransactionLabel,
  isDepositTransaction,
} from "../../utils/formatters";

const FILTER_TABS = [
  { id: "ALL", label: "All" },
  { id: "DEPOSIT", label: "Deposits" },
  { id: "WITHDRAWAL", label: "Withdrawals" },
];

export default function TransactionHistory() {
  const { customer, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");

  const fetchTransactions = useCallback(async () => {
    if (!customer?.id) return;
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const config = {
        timeout: 15000,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      };

      const response = await axios.get(
        `http://localhost:8080/viewTransactionById/${encodeURIComponent(customer.id)}`,
        config,
      );

      const list = Array.isArray(response.data) ? response.data : [];
      const sorted = [...list].sort((a, b) => (b.tid || 0) - (a.tid || 0));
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
            : "Unable to load transaction history."),
      );
    } finally {
      setLoading(false);
    }
  }, [customer?.id, logoutCustomer, navigate]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const isDep = isDepositTransaction(tx.traType);
      if (typeFilter === "DEPOSIT" && !isDep) return false;
      if (typeFilter === "WITHDRAWAL" && isDep) return false;

      if (!search.trim()) return true;
      const q = search.trim().toLowerCase();
      return (
        String(tx.tid).includes(q) ||
        String(tx.traAmount).includes(q) ||
        formatTransactionLabel(tx.traType).toLowerCase().includes(q) ||
        formatDateTime(tx.traDate).toLowerCase().includes(q)
      );
    });
  }, [transactions, search, typeFilter]);

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <div>
          <h3 className="fw-bold mb-1">Transaction History</h3>
          <p className="mb-0 small" style={{ color: "var(--db-text-muted)" }}>
            Complete ledger for Account {customer?.accno}
          </p>
        </div>
        <button
          type="button"
          onClick={fetchTransactions}
          disabled={loading}
          className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2 align-self-start"
        >
          <FiRefreshCw size={14} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filters with Animated layoutId Pills */}
      <div className="db-card p-3">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div className="input-group flex-grow-1">
            <span
              className="input-group-text"
              style={{
                backgroundColor: "var(--db-surface-alt)",
                borderColor: "var(--db-border)",
                color: "var(--db-text-muted)",
              }}
            >
              <FiSearch />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by Transaction ID, amount, or date..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="db-filter-pills align-self-start align-self-md-auto">
            {FILTER_TABS.map((tab) => {
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTypeFilter(tab.id)}
                  className={`db-filter-pill ${active ? "active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="customerTxFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 28,
                      }}
                      className="db-filter-pill-bg"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger mb-0" role="alert">
          {error}
        </div>
      )}

      <div className="db-card overflow-hidden">
        {loading ? (
          <div className="p-3">
            <TableSkeleton rows={6} cols={5} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-5 px-3">
            <FiClock
              size={38}
              className="mb-2"
              style={{ color: "var(--db-text-subtle)" }}
            />
            <h5 className="fw-bold">No Transactions Found</h5>
            <p className="small mb-3" style={{ color: "var(--db-text-muted)" }}>
              {transactions.length === 0
                ? "You have not performed any deposits or withdrawals yet."
                : "No transactions match your current search or filter."}
            </p>
            {transactions.length === 0 && (
              <Link
                to="/customer/deposit"
                className="btn btn-db-primary btn-sm"
              >
                Make a Deposit
              </Link>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table db-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Type</th>
                  <th>Transaction Date</th>
                  <th className="text-end">Amount</th>
                  <th className="text-end">Closing Balance</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx, idx) => {
                  const isDep = isDepositTransaction(tx.traType);
                  return (
                    <motion.tr
                      key={tx.tid}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.03, 0.35) }}
                    >
                      <td className="fw-semibold">#{tx.tid}</td>
                      <td>
                        <span
                          className={
                            isDep ? "db-badge-deposit" : "db-badge-withdraw"
                          }
                        >
                          {isDep ? <FiArrowDownCircle /> : <FiArrowUpCircle />}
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
                        className={`text-end fw-bold ${isDep ? "text-success" : "text-danger"}`}
                      >
                        {isDep ? "+" : "-"} {formatCurrency(tx.traAmount)}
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
