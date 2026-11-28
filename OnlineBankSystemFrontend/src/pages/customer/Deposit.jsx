import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { FiArrowDownCircle, FiCheckCircle } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { formatAccountNumber, formatCurrency } from "../../utils/formatters";

export default function Deposit() {
  const { customer, updateCustomerSession, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const quickAmounts = [500, 1000, 5000, 10000];

  const handleDeposit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    const numAmount = Number(amount);

    if (!amount || Number.isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid deposit amount greater than 0.");
      return;
    }

    const confirm = await Swal.fire({
      icon: "question",
      title: "Confirm Deposit",
      text: `Deposit ${formatCurrency(numAmount)} into account ${customer?.accno}?`,
      showCancelButton: true,
      confirmButtonText: "Yes, Deposit",
      confirmButtonColor: "#059669",
    });

    if (!confirm.isConfirmed) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const config = {
        timeout: 15000,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      };

      const depositRes = await axios.post(
        `http://localhost:8080/deposite/${encodeURIComponent(numAmount)}/${encodeURIComponent(customer.accno)}`,
        null,
        config,
      );

      const msg = depositRes.data;
      const isSuccess = String(msg).toLowerCase().includes("success");

      if (!isSuccess) {
        throw new Error(msg || "Deposit failed.");
      }

      const accountRes = await axios.get(
        `http://localhost:8080/account/${encodeURIComponent(customer.accno)}`,
        config,
      );
      const updated =
        accountRes.data && accountRes.data.id
          ? updateCustomerSession(accountRes.data)
          : null;

      setAmount("");

      Swal.fire({
        icon: "success",
        title: "Deposit Successful",
        text: `${formatCurrency(numAmount)} credited. Updated balance: ${formatCurrency(
          updated?.balance ?? Number(customer.balance || 0) + numAmount,
        )}`,
        confirmButtonColor: "#1d4ed8",
      });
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
      const errMsg =
        serverMsg ||
        (!err.response && err.code
          ? `Unable to reach DIGITALBANK server on http://localhost:8080.`
          : err.message) ||
        "Unable to process deposit.";
      setError(errMsg);
      Swal.fire({
        icon: "error",
        title: "Deposit Failed",
        text: errMsg,
        confirmButtonColor: "#1d4ed8",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-7 col-xl-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="db-card p-4 p-md-5"
        >
          <div className="d-flex align-items-center gap-3 mb-4">
            <div
              className="db-icon-box"
              style={{
                backgroundColor: "var(--db-success-soft)",
                color: "var(--db-success)",
              }}
            >
              <FiArrowDownCircle />
            </div>
            <div>
              <h3 className="fw-bold mb-0">Deposit Funds</h3>
              <small style={{ color: "var(--db-text-muted)" }}>
                Credit funds directly into your DIGITALBANK account
              </small>
            </div>
          </div>

          <div
            className="p-3 rounded-3 mb-4 d-flex flex-column flex-sm-row justify-content-between gap-2"
            style={{ backgroundColor: "var(--db-surface-alt)" }}
          >
            <div>
              <div className="small" style={{ color: "var(--db-text-subtle)" }}>
                Account Number
              </div>
              <div className="fw-bold font-monospace">
                {formatAccountNumber(customer?.accno)}
              </div>
            </div>
            <div className="text-sm-end">
              <div className="small" style={{ color: "var(--db-text-subtle)" }}>
                Current Balance
              </div>
              <div className="fw-bold text-primary fs-5">
                {formatCurrency(customer?.balance)}
              </div>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger small" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleDeposit} noValidate>
            <div className="mb-3">
              <label className="form-label fw-medium">Deposit Amount (₹)</label>
              <input
                type="number"
                min="1"
                step="0.01"
                className="form-control form-control-lg"
                placeholder="Enter amount (e.g. 2500)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="d-flex flex-wrap gap-2 mb-4">
              {quickAmounts.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(String(val))}
                  className="btn btn-sm rounded-pill px-3"
                  style={{
                    backgroundColor: "var(--db-royal-soft)",
                    color: "var(--db-royal)",
                    fontWeight: 600,
                  }}
                >
                  + ₹{val.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-db-primary w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                  />
                  <span>Processing Deposit...</span>
                </>
              ) : (
                <>
                  <FiCheckCircle size={18} />
                  <span>Confirm Deposit</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
