import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import {
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiShield,
  FiUserPlus,
} from "react-icons/fi";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    password: "",
    email: "",
    dob: "",
    contact: "",
    age: "",
    gender: "Male",
    accountType: "SAVING",
    balance: "",
  });

  const handleDobChange = (dobValue) => {
    let computedAge = form.age;
    if (dobValue) {
      const birth = new Date(dobValue);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      if (age >= 0 && age <= 120) {
        computedAge = String(age);
      }
    }
    setForm((prev) => ({ ...prev, dob: dobValue, age: computedAge }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.username.trim() || form.username.trim().length < 3) {
      next.username = "Username must be at least 3 characters.";
    }
    if (!form.password || form.password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Valid email address is required.";
    }
    if (!form.dob) next.dob = "Date of birth is required.";
    if (!/^\d{10}$/.test(form.contact.trim())) {
      next.contact = "Enter a valid 10-digit contact number.";
    }
    const ageNum = Number(form.age);
    if (!form.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
      next.age = "Applicant must be between 18 and 120 years old.";
    }
    if (!form.gender) next.gender = "Please select gender.";
    if (!["SAVING", "CURRENT"].includes(form.accountType)) {
      next.accountType = "Select SAVING or CURRENT.";
    }
    const balNum = Number(form.balance);
    if (form.balance === "" || Number.isNaN(balNum) || balNum < 0) {
      next.balance = "Initial balance must be 0 or greater.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setApiError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        fullName: form.fullName.trim(),
        username: form.username.trim(),
        password: form.password,
        email: form.email.trim(),
        dob: form.dob,
        contact: Number(form.contact.trim()),
        age: Number(form.age),
        gender: form.gender,
        accountType: form.accountType,
        balance: Number(form.balance),
      };

      const response = await axios.post(
        `http://localhost:8080/register`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 15000,
        },
      );

      const created = response.data;

      if (!created || !created.accno) {
        throw new Error(
          "Registration succeeded, but no account number was returned by the server.",
        );
      }

      await Swal.fire({
        icon: "success",
        title: "Account Created Successfully!",
        html: `
          <div style="text-align:center;">
            <p class="mb-2">Welcome to <strong>DIGITALBANK</strong>, ${created.fullName}!</p>
            <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:14px;margin:12px 0;">
              <div style="font-size:12px;text-transform:uppercase;color:#1d4ed8;font-weight:700;">
                Your Generated Account Number
              </div>
              <div style="font-size:22px;font-weight:800;color:#0a2540;letter-spacing:1.5px;margin-top:4px;">
                ${created.accno}
              </div>
            </div>
            <p style="font-size:13px;color:#64748b;margin-bottom:0;">
              Please save this account number. You can now sign in with your username.
            </p>
          </div>
        `,
        confirmButtonText: "Proceed to Login",
        confirmButtonColor: "#1d4ed8",
      });

      navigate("/login");
    } catch (err) {
      const serverMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.message || err.response?.data?.error;
      const msg =
        serverMsg ||
        (!err.response
          ? `Unable to reach DIGITALBANK server. Please ensure the backend is running on http://localhost:8080.`
          : err.message) ||
        "Registration failed. Username or email may already exist.";
      setApiError(msg);
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: msg,
        confirmButtonColor: "#1d4ed8",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-xl-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="db-card p-4 p-md-5"
            >
              <div
                className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom"
                style={{ borderColor: "var(--db-border)" }}
              >
                <div>
                  <span className="text-primary fw-semibold small text-uppercase">
                    New Customer Onboarding
                  </span>
                  <h2 className="fw-bold mb-1 mt-1">
                    Open Your DIGITALBANK Account
                  </h2>
                  <p
                    className="small mb-0"
                    style={{ color: "var(--db-text-muted)" }}
                  >
                    Your unique 12-digit account number is automatically
                    generated by our server upon registration.
                  </p>
                </div>
                <div
                  className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 small fw-semibold"
                  style={{
                    backgroundColor: "var(--db-royal-soft)",
                    color: "var(--db-royal)",
                  }}
                >
                  <FiShield size={16} />
                  <span>Auto Account ID</span>
                </div>
              </div>

              {apiError && (
                <div
                  className="alert alert-danger d-flex align-items-center gap-2"
                  role="alert"
                >
                  <span>{apiError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-medium">Full Name</label>
                    <input
                      type="text"
                      className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                      placeholder="e.g. Aarav Sharma"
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
                    <label className="form-label fw-medium">Username</label>
                    <input
                      type="text"
                      className={`form-control ${errors.username ? "is-invalid" : ""}`}
                      placeholder="Choose a unique username"
                      value={form.username}
                      onChange={(e) =>
                        setForm({ ...form, username: e.target.value })
                      }
                    />
                    {errors.username && (
                      <div className="invalid-feedback">{errors.username}</div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-medium">Password</label>
                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        className={`form-control ${errors.password ? "is-invalid" : ""}`}
                        placeholder="Minimum 6 characters"
                        value={form.password}
                        onChange={(e) =>
                          setForm({ ...form, password: e.target.value })
                        }
                      />
                      <button
                        type="button"
                        className="btn border"
                        style={{
                          borderColor: "var(--db-border)",
                          color: "var(--db-text-muted)",
                        }}
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                      {errors.password && (
                        <div className="invalid-feedback">
                          {errors.password}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="name@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-medium">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      className={`form-control ${errors.dob ? "is-invalid" : ""}`}
                      value={form.dob}
                      onChange={(e) => handleDobChange(e.target.value)}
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
                      placeholder="18+"
                      value={form.age}
                      onChange={(e) =>
                        setForm({ ...form, age: e.target.value })
                      }
                    />
                    {errors.age && (
                      <div className="invalid-feedback">{errors.age}</div>
                    )}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-medium">Gender</label>
                    <select
                      className={`form-select ${errors.gender ? "is-invalid" : ""}`}
                      value={form.gender}
                      onChange={(e) =>
                        setForm({ ...form, gender: e.target.value })
                      }
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.gender && (
                      <div className="invalid-feedback">{errors.gender}</div>
                    )}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-medium">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      className={`form-control ${errors.contact ? "is-invalid" : ""}`}
                      placeholder="10-digit mobile"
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
                    <label className="form-label fw-medium">Account Type</label>
                    <select
                      className={`form-select ${errors.accountType ? "is-invalid" : ""}`}
                      value={form.accountType}
                      onChange={(e) =>
                        setForm({ ...form, accountType: e.target.value })
                      }
                    >
                      <option value="SAVING">SAVING</option>
                      <option value="CURRENT">CURRENT</option>
                    </select>
                    {errors.accountType && (
                      <div className="invalid-feedback">
                        {errors.accountType}
                      </div>
                    )}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label fw-medium">
                      Initial Deposit (₹)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className={`form-control ${errors.balance ? "is-invalid" : ""}`}
                      placeholder="e.g. 5000"
                      value={form.balance}
                      onChange={(e) =>
                        setForm({ ...form, balance: e.target.value })
                      }
                    />
                    {errors.balance && (
                      <div className="invalid-feedback">{errors.balance}</div>
                    )}
                  </div>
                </div>

                <div
                  className="mt-4 p-3 rounded-3 d-flex align-items-center gap-2 small"
                  style={{
                    backgroundColor: "var(--db-surface-alt)",
                    color: "var(--db-text-muted)",
                  }}
                >
                  <FiCheckCircle
                    className="text-success flex-shrink-0"
                    size={17}
                  />
                  <span>
                    No manual account number required — DIGITALBANK assigns a
                    unique 12-digit account number upon submission.
                  </span>
                </div>

                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-db-primary btn-lg d-inline-flex align-items-center justify-content-center gap-2 px-4"
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm"
                          role="status"
                        />
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <FiUserPlus size={18} />
                        <span>Create Account</span>
                      </>
                    )}
                  </button>

                  <span
                    className="small"
                    style={{ color: "var(--db-text-muted)" }}
                  >
                    Already have an account?{" "}
                    <Link to="/login" className="fw-semibold text-primary">
                      Sign In
                    </Link>
                  </span>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
