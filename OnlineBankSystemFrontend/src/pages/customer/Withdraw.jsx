import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { FiArrowUpCircle, FiCheckCircle } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { formatAccountNumber, formatCurrency } from "../../utils/formatters";

export default function Withdraw() {
  const { customer, updateCustomerSession, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const availableBalance = Number(customer?.balance ?? 0);
  const quickAmounts = [500, 1000, 2000, 5000];

  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    const numAmount = Number(amount);

    if (!amount || Number.isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid withdrawal amount greater than 0.");
      return;
    }

    if (numAmount > availableBalance) {
      setError(
        `Insufficient balance. Available balance is ${formatCurrency(availableBalance)}.`,
      );
      return;
    }

    const confirm = await Swal.fire({
      icon: "question",
      title: "Confirm Withdrawal",
      text: `Withdraw ${formatCurrency(numAmount)} from account ${customer?.accno}?`,
      showCancelButton: true,
      confirmButtonText: "Yes, Withdraw",
      confirmButtonColor: "#dc2626",
    });

    if (!confirm.isConfirmed) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const config = {
        timeout: 15000,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      };

      const withdrawRes = await axios.post(
        `http://localhost:8080/withdrawal/${encodeURIComponent(numAmount)}/${encodeURIComponent(customer.accno)}`,
        null,
        config,
      );

      const msg = withdrawRes.data;
      const isSuccess = String(msg).toLowerCase().includes("success");

      if (!isSuccess) {
        throw new Error(msg || "Withdrawal failed.");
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
        title: "Withdrawal Successful",
        text: `${formatCurrency(numAmount)} withdrawn. Remaining balance: ${formatCurrency(
          updated?.balance ?? availableBalance - numAmount,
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
        "Unable to process withdrawal.";
      setError(errMsg);
      Swal.fire({
        icon: "error",
        title: "Withdrawal Failed",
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
                backgroundColor: "var(--db-danger-soft)",
                color: "var(--db-danger)",
              }}
            >
              <FiArrowUpCircle />
            </div>
            <div>
              <h3 className="fw-bold mb-0">Withdraw Funds</h3>
              <small style={{ color: "var(--db-text-muted)" }}>
                Safely withdraw up to your available account balance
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
                Available Balance
              </div>
              <div className="fw-bold text-primary fs-5">
                {formatCurrency(availableBalance)}
              </div>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger small" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleWithdraw} noValidate>
            <div className="mb-3">
              <label className="form-label fw-medium">
                Withdrawal Amount (₹)
              </label>
              <input
                type="number"
                min="1"
                step="0.01"
                max={availableBalance}
                className="form-control form-control-lg"
                placeholder="Enter amount (e.g. 1000)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="d-flex flex-wrap gap-2 mb-4">
              {quickAmounts.map((val) => (
                <button
                  key={val}
                  type="button"
                  disabled={val > availableBalance}
                  onClick={() => setAmount(String(val))}
                  className="btn btn-sm rounded-pill px-3"
                  style={{
                    backgroundColor: "var(--db-royal-soft)",
                    color: "var(--db-royal)",
                    fontWeight: 600,
                  }}
                >
                  ₹{val.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-db-navy w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                  />
                  <span>Processing Withdrawal...</span>
                </>
              ) : (
                <>
                  <FiCheckCircle size={18} />
                  <span>Confirm Withdrawal</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
