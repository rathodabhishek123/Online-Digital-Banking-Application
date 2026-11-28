import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import {
  FiEdit2,
  FiEye,
  FiRefreshCw,
  FiSearch,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { TableSkeleton } from "../../components/Loader";
import { formatAccountNumber, formatCurrency } from "../../utils/formatters";

export default function AllCustomers() {
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState("");

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:8080/admin/viewAllCustomer",
        {
          timeout: 15000,
          ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
        },
      );
      const list = Array.isArray(response.data)
        ? response.data.map(({ password, ...safe }) => safe)
        : [];
      setCustomers(list);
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
            : "Failed to load customers."),
      );
    } finally {
      setLoading(false);
    }
  }, [logoutAdmin, navigate]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      fetchCustomers();
      return;
    }
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:8080/search", {
        params: { query: q },
        timeout: 15000,
        ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      });
      const results = Array.isArray(response.data)
        ? response.data.map(({ password, ...safe }) => safe)
        : [];
      setCustomers(results);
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
      setError(serverMsg || "Search failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (customer) => {
    const confirm = await Swal.fire({
      icon: "warning",
      title: "Delete Customer Account?",
      text: `This will permanently delete ${customer.fullName} (Account ${customer.accno}) and their transaction history.`,
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      confirmButtonColor: "#ef4444",
    });

    if (!confirm.isConfirmed) return;

    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `http://localhost:8080/delete/${encodeURIComponent(customer.id)}`,
        {
          timeout: 15000,
          ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
        },
      );
      const msg = response.data;
      setCustomers((prev) => prev.filter((item) => item.id !== customer.id));
      Swal.fire({
        icon: "success",
        title: "Deleted",
        text: msg || "Customer account deleted successfully.",
        confirmButtonColor: "#3b5bff",
      });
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
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: serverMsg || "Unable to delete customer.",
        confirmButtonColor: "#3b5bff",
      });
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <div>
          <h3 className="fw-bold mb-1">All Customers</h3>
          <p className="mb-0 small" style={{ color: "var(--db-text-muted)" }}>
            Manage customer accounts, view profiles, update details, or remove
            accounts
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSearchQuery("");
            fetchCustomers();
          }}
          disabled={loading}
          className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2 align-self-start"
        >
          <FiRefreshCw size={14} />
          <span>Refresh List</span>
        </button>
      </div>

      <div className="db-card p-3">
        <form onSubmit={handleSearch} className="row g-2 align-items-center">
          <div className="col-md-9">
            <div className="input-group">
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
                placeholder="Search by full name, username, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-3 d-flex gap-2">
            <button type="submit" className="btn btn-db-primary flex-fill">
              Search
            </button>
            {searchQuery && (
              <button
                type="button"
                className="btn btn-db-outline"
                onClick={() => {
                  setSearchQuery("");
                  fetchCustomers();
                }}
              >
                Reset
              </button>
            )}
          </div>
        </form>
      </div>

      {error && (
        <div className="alert alert-danger mb-0" role="alert">
          {error}
        </div>
      )}

      <div className="db-card overflow-hidden">
        {loading ? (
          <div className="p-3">
            <TableSkeleton rows={6} cols={7} />
          </div>
        ) : customers.length === 0 ? (
          <div className="text-center py-5">
            <FiUsers
              size={38}
              className="mb-2"
              style={{ color: "var(--db-text-subtle)" }}
            />
            <h5 className="fw-bold">No Customers Found</h5>
            <p className="small mb-0" style={{ color: "var(--db-text-muted)" }}>
              Try clearing your search filter or register a new customer.
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table db-table">
              <thead>
                <tr>
                  <th>Account Number</th>
                  <th>Full Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th className="text-end">Balance</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c, idx) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(idx * 0.03, 0.35) }}
                  >
                    <td className="font-monospace fw-semibold">
                      {formatAccountNumber(c.accno)}
                    </td>
                    <td className="fw-semibold">{c.fullName}</td>
                    <td
                      className="small"
                      style={{ color: "var(--db-text-muted)" }}
                    >
                      @{c.username}
                    </td>
                    <td className="small">{c.email}</td>
                    <td className="small">{c.contact}</td>
                    <td>{c.accountType}</td>
                    <td>
                      <span
                        className={
                          String(c.accountStatus).toLowerCase() === "active"
                            ? "db-badge-active"
                            : "db-badge-inactive"
                        }
                      >
                        {c.accountStatus}
                      </span>
                    </td>
                    <td className="text-end fw-bold">
                      {formatCurrency(c.balance)}
                    </td>
                    <td className="text-end">
                      <div className="d-inline-flex gap-1">
                        <Link
                          to={`/admin/customers/${c.accno}`}
                          className="btn btn-sm btn-outline-primary"
                          title="View Details"
                        >
                          <FiEye size={14} />
                        </Link>
                        <Link
                          to={`/admin/customers/edit/${c.accno}`}
                          className="btn btn-sm btn-outline-secondary"
                          title="Update Customer"
                        >
                          <FiEdit2 size={14} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(c)}
                          className="btn btn-sm btn-outline-danger"
                          title="Delete Customer"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
