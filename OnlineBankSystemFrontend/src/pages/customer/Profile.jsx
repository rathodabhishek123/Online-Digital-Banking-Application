import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FiRefreshCw, FiUser } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { formatAccountNumber, formatCurrency } from "../../utils/formatters";

export default function Profile() {
  const { customer, updateCustomerSession, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const handleRefresh = useCallback(async () => {
    if (!customer?.accno) return;
    setRefreshing(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const config = {
        timeout: 15000,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      };

      const response = await axios.get(
        `http://localhost:8080/account/${encodeURIComponent(customer.accno)}`,
        config,
      );

      if (response.data && response.data.id) {
        updateCustomerSession(response.data);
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
            : "Unable to sync profile details."),
      );
    } finally {
      setRefreshing(false);
    }
  }, [customer?.accno, updateCustomerSession, logoutCustomer, navigate]);

  useEffect(() => {
    handleRefresh();
  }, [handleRefresh]);

  const profileFields = [
    { label: "Full Name", value: customer?.fullName },
    {
      label: "Account Number",
      value: formatAccountNumber(customer?.accno),
      mono: true,
    },
    { label: "Username", value: customer?.username },
    { label: "Email Address", value: customer?.email },
    { label: "Contact Number", value: customer?.contact },
    { label: "Date of Birth", value: customer?.dob },
    { label: "Age", value: customer?.age ? `${customer.age} Years` : "—" },
    { label: "Gender", value: customer?.gender },
    { label: "Account Type", value: customer?.accountType },
    { label: "Account Status", value: customer?.accountStatus },
    {
      label: "Current Balance",
      value: formatCurrency(customer?.balance),
      highlight: true,
    },
  ];

  return (
    <div className="row justify-content-center">
      <div className="col-lg-9">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="db-card p-4 p-md-5"
        >
          <div
            className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 pb-4 mb-4 border-bottom"
            style={{ borderColor: "var(--db-border)" }}
          >
            <div className="d-flex align-items-center gap-3">
              <div
                className="db-icon-box"
                style={{ width: "56px", height: "56px" }}
              >
                <FiUser size={24} />
              </div>
              <div>
                <h3 className="fw-bold mb-0">
                  {customer?.fullName || "Customer Profile"}
                </h3>
                <span
                  className="small"
                  style={{ color: "var(--db-text-muted)" }}
                >
                  @{customer?.username} • {customer?.accountType || "SAVING"}{" "}
                  Account
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2 align-self-start"
            >
              <FiRefreshCw size={14} />
              <span>{refreshing ? "Syncing..." : "Sync Profile"}</span>
            </button>
          </div>

          {error && (
            <div className="alert alert-danger small mb-4" role="alert">
              {error}
            </div>
          )}

          <div className="row g-3">
            {profileFields.map((field) => (
              <div className="col-sm-6" key={field.label}>
                <div
                  className="p-3 rounded-3 h-100"
                  style={{ backgroundColor: "var(--db-surface-alt)" }}
                >
                  <div
                    className="small mb-1"
                    style={{ color: "var(--db-text-subtle)" }}
                  >
                    {field.label}
                  </div>
                  <div
                    className={`fw-semibold ${field.mono ? "font-monospace" : ""} ${
                      field.highlight ? "text-primary fs-5 fw-bold" : ""
                    }`}
                  >
                    {field.value ?? "—"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
