import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { FiArrowLeft, FiSave } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { SpinnerLoader } from "../../components/Loader";

export default function UpdateCustomer() {
  const { accno } = useParams();
  const { logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [customerId, setCustomerId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    contact: "",
    dob: "",
    age: "",
    gender: "Male",
    accountType: "SAVING",
    accountStatus: "Active",
  });

  useEffect(() => {
    const loadCustomer = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `http://localhost:8080/account/${encodeURIComponent(accno)}`,
          {
            timeout: 15000,
            ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
          },
        );

        const data = response.data;
        if (!data || !data.id) {
          setError("Customer account not found.");
          return;
        }
        setCustomerId(data.id);
        setForm({
          fullName: data.fullName || "",
          email: data.email || "",
          contact: data.contact ? String(data.contact) : "",
          dob: data.dob || "",
          age: data.age ? String(data.age) : "",
          gender: data.gender || "Male",
          accountType: data.accountType || "SAVING",
          accountStatus: data.accountStatus || "Active",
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
    loadCustomer();
  }, [accno, logoutAdmin, navigate]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email is required.";
    }
    if (!/^\d{10}$/.test(form.contact.trim())) {
      next.contact = "Enter a 10-digit contact number.";
    }
    if (!form.dob) next.dob = "Date of birth is required.";
    const ageNum = Number(form.age);
    if (!form.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
      next.age = "Age must be between 18 and 120.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || !validate() || !customerId) return;

    setSaving(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/admin/update/${encodeURIComponent(customerId)}`,
        {
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          contact: Number(form.contact.trim()),
          dob: form.dob,
          age: Number(form.age),
          gender: form.gender,
          accountType: form.accountType,
          accountStatus: form.accountStatus,
        },
        {
          timeout: 15000,
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        },
      );

      await Swal.fire({
        icon: "success",
        title: "Customer Updated",
        text: `Details for ${form.fullName} have been saved.`,
        confirmButtonColor: "#1d4ed8",
      });
      navigate("/admin/customers");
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
      const msg =
        serverMsg ||
        (!err.response
          ? `Unable to reach DIGITALBANK server on http://localhost:8080.`
          : "Unable to update customer.");
      setError(msg);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: msg,
        confirmButtonColor: "#1d4ed8",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <SpinnerLoader label="Loading customer record..." />;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-9">
        <div className="mb-3">
          <Link
            to="/admin/customers"
            className="btn btn-db-outline btn-sm d-inline-flex align-items-center gap-2"
          >
            <FiArrowLeft />
            <span>Back to All Customers</span>
          </Link>
        </div>

        <div className="db-card p-4 p-md-5">
          <h3 className="fw-bold mb-1">Update Customer Account</h3>
          <p className="small mb-4" style={{ color: "var(--db-text-muted)" }}>
            Account Number:{" "}
            <span className="font-monospace fw-semibold">{accno}</span>
          </p>

          {error && (
            <div className="alert alert-danger small" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-medium">Full Name</label>
                <input
                  type="text"
                  className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                />
                {errors.fullName && (
                  <div className="invalid-feedback">{errors.fullName}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-medium">Email</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Contact Number</label>
                <input
                  type="tel"
                  maxLength={10}
                  className={`form-control ${errors.contact ? "is-invalid" : ""}`}
                  value={form.contact}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      contact: e.target.value.replace(/\D/g, ""),
                    })
                  }
                />
                {errors.contact && (
                  <div className="invalid-feedback">{errors.contact}</div>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Date of Birth</label>
                <input
                  type="date"
                  className={`form-control ${errors.dob ? "is-invalid" : ""}`}
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                />
                {errors.dob && (
                  <div className="invalid-feedback">{errors.dob}</div>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Age</label>
                <input
                  type="number"
                  min="18"
                  max="120"
                  className={`form-control ${errors.age ? "is-invalid" : ""}`}
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                />
                {errors.age && (
                  <div className="invalid-feedback">{errors.age}</div>
                )}
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Gender</label>
                <select
                  className="form-select"
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Account Type</label>
                <select
                  className="form-select"
                  value={form.accountType}
                  onChange={(e) =>
                    setForm({ ...form, accountType: e.target.value })
                  }
                >
                  <option value="SAVING">SAVING</option>
                  <option value="CURRENT">CURRENT</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-medium">Account Status</label>
                <select
                  className="form-select"
                  value={form.accountStatus}
                  onChange={(e) =>
                    setForm({ ...form, accountStatus: e.target.value })
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>

            <div className="mt-4 d-flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="btn btn-db-primary d-inline-flex align-items-center gap-2"
              >
                {saving ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                    />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <FiSave size={16} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
              <Link to="/admin/customers" className="btn btn-db-outline">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
