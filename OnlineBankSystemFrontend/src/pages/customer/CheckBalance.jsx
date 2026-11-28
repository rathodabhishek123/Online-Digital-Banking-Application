import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FiDollarSign, FiRefreshCw, FiShield } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { formatAccountNumber, formatCurrency } from "../../utils/formatters";
import { SpinnerLoader } from "../../components/Loader";

export default function CheckBalance() {
  const { customer, updateCustomerSession, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [liveBalance, setLiveBalance] = useState(customer?.balance ?? null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBalance = useCallback(async () => {
    if (!customer?.accno) return;
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const config = {
        timeout: 15000,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      };

      const [balanceRes, accountRes] = await Promise.all([
        axios.get(
          `http://localhost:8080/balance/${encodeURIComponent(customer.accno)}`,
          config,
        ),
        axios.get(
          `http://localhost:8080/account/${encodeURIComponent(customer.accno)}`,
          config,
        ),
      ]);

      setLiveBalance(balanceRes.data);
      if (accountRes.data && accountRes.data.id) {
        updateCustomerSession(accountRes.data);
      }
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
            : "Unable to retrieve account balance."),
      );
    } finally {
      setLoading(false);
    }
  }, [customer?.accno, updateCustomerSession, logoutCustomer, navigate]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7 col-xl-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="db-card p-4 p-md-5"
        >
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex align-items-center gap-3">
              <div className="db-icon-box">
                <FiDollarSign />
              </div>
              <div>
                <h3 className="fw-bold mb-0">Balance Enquiry</h3>
                <small style={{ color: "var(--db-text-muted)" }}>
                  Live balance from DIGITALBANK core
                </small>
              </div>
            </div>
            <button
              type="button"
              onClick={fetchBalance}
              disabled={loading}
              className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2"
            >
              <FiRefreshCw size={14} />
              <span>Refresh</span>
            </button>
          </div>

          {error && (
            <div className="alert alert-danger small" role="alert">
              {error}
            </div>
          )}

          {loading ? (
            <SpinnerLoader label="Fetching live account balance..." />
          ) : (
            <div className="db-virtual-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="small text-uppercase opacity-75">
                  {customer?.accountType || "SAVING"} ACCOUNT
                </span>
                <span className="badge bg-white bg-opacity-25 text-white px-3 py-1 rounded-pill">
                  {customer?.accountStatus || "Active"}
                </span>
              </div>

              <div className="mb-3">
                <div className="small opacity-75">Available Balance</div>
                <div className="display-5 fw-bold">
                  {formatCurrency(liveBalance)}
                </div>
              </div>

              <div className="pt-3 border-top border-white border-opacity-25 d-flex justify-content-between align-items-center">
                <div>
                  <div className="small opacity-75">Account Holder</div>
                  <div className="fw-semibold">{customer?.fullName}</div>
                </div>
                <div className="text-end">
                  <div className="small opacity-75">Account Number</div>
                  <div className="fw-semibold font-monospace">
                    {formatAccountNumber(customer?.accno)}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            className="mt-4 p-3 rounded-3 d-flex align-items-center gap-2 small"
            style={{
              backgroundColor: "var(--db-surface-alt)",
              color: "var(--db-text-muted)",
            }}
          >
            <FiShield className="text-primary flex-shrink-0" />
            <span>
              Balance is fetched directly via GET /balance/{customer?.accno}.
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
