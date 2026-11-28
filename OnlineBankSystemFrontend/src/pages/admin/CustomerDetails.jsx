import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  FiArrowDownCircle,
  FiArrowLeft,
  FiArrowUpCircle,
  FiEdit2,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { SpinnerLoader } from "../../components/Loader";
import {
  formatAccountNumber,
  formatCurrency,
  formatDateTime,
  formatTransactionLabel,
  isDepositTransaction,
} from "../../utils/formatters";

export default function CustomerDetails() {
  const { accno } = useParams();
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const config = {
          timeout: 15000,
          ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
        };

        const accountRes = await axios.get(
          `http://localhost:8080/account/${encodeURIComponent(accno)}`,
          config,
        );

        const rawAccount = accountRes.data;
        if (!rawAccount || !rawAccount.id) {
          setError("Customer account not found.");
          setLoading(false);
          return;
        }

        const { password, ...safeAccount } = rawAccount;
        setCustomer(safeAccount);

        const txRes = await axios.get(
          `http://localhost:8080/viewTransactionById/${encodeURIComponent(safeAccount.id)}`,
          config,
        );
        const txList = Array.isArray(txRes.data) ? txRes.data : [];
        setTransactions(
          [...txList].sort((a, b) => (b.tid || 0) - (a.tid || 0)),
        );
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          logoutAdmin();
          navigate("/admin/login", { replace: true });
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
              : "Failed to load customer details."),
        );
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [accno, logoutAdmin, navigate]);

  if (loading) return <SpinnerLoader label="Loading customer profile..." />;

  if (error || !customer) {
    return (
      <div className="db-card p-4">
        <div className="alert alert-danger">
          {error || "Customer not found."}
        </div>
        <Link to="/admin/customers" className="btn btn-db-outline btn-sm">
          <FiArrowLeft className="me-1" /> Back to Customers
        </Link>
      </div>
    );
  }

  const fields = [
    { label: "Customer ID", value: `#${customer.id}` },
    {
      label: "Account Number",
      value: formatAccountNumber(customer.accno),
      mono: true,
    },
    { label: "Full Name", value: customer.fullName },
    { label: "Username", value: `@${customer.username}` },
    { label: "Email", value: customer.email },
    { label: "Contact", value: customer.contact },
    { label: "Date of Birth", value: customer.dob },
    { label: "Age", value: customer.age },
    { label: "Gender", value: customer.gender },
    { label: "Account Type", value: customer.accountType },
    { label: "Account Status", value: customer.accountStatus },
    {
      label: "Current Balance",
      value: formatCurrency(customer.balance),
      highlight: true,
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <Link
          to="/admin/customers"
          className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2"
        >
          <FiArrowLeft />
          <span>Back to All Customers</span>
        </Link>
        <Link
          to={`/admin/customers/edit/${customer.accno}`}
          className="btn btn-db-primary btn-sm d-inline-flex align-items-center gap-2"
        >
          <FiEdit2 size={14} />
          <span>Update Customer</span>
        </Link>
      </div>

      <div className="db-card p-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="db-icon-box">
            <FiUser />
          </div>
          <div>
            <h4 className="fw-bold mb-0">{customer.fullName}</h4>
            <small style={{ color: "var(--db-text-muted)" }}>
              Account {customer.accno} • {customer.accountType}
            </small>
          </div>
        </div>

        <div className="row g-3">
          {fields.map((f) => (
            <div className="col-sm-6 col-lg-4" key={f.label}>
              <div
                className="p-3 rounded-3"
                style={{ backgroundColor: "var(--db-surface-alt)" }}
              >
                <div
                  className="small mb-1"
                  style={{ color: "var(--db-text-subtle)" }}
                >
                  {f.label}
                </div>
                <div
                  className={`fw-semibold ${f.mono ? "font-monospace" : ""} ${
                    f.highlight ? "text-primary fs-5 fw-bold" : ""
                  }`}
                >
                  {f.value ?? "—"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="db-card overflow-hidden">
        <div
          className="p-4 border-bottom"
          style={{ borderColor: "var(--db-border)" }}
        >
          <h5 className="fw-bold mb-0">
            Customer Transactions ({transactions.length})
          </h5>
        </div>
        {transactions.length === 0 ? (
          <div
            className="p-4 text-center small"
            style={{ color: "var(--db-text-muted)" }}
          >
            No transactions recorded for this customer.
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
                {transactions.map((tx) => {
                  const isDep = isDepositTransaction(tx.traType);
                  return (
                    <tr key={tx.tid}>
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
                    </tr>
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
