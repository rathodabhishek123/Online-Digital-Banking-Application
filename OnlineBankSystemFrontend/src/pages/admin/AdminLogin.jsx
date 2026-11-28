import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiLogIn,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { saveAdminSession } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!username.trim()) next.username = "Admin username is required.";
    if (!password) next.password = "Password is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg("");
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8080/admin/login/${encodeURIComponent(username.trim())}/${encodeURIComponent(password)}`,
        { timeout: 15000 },
      );

      const rawAdmin = response.data;
      if (!rawAdmin || !rawAdmin.aid) {
        throw new Error("Invalid administrator credentials.");
      }

      const token =
        rawAdmin.token ||
        response.headers?.authorization?.replace(/^Bearer\s+/i, "") ||
        null;
      const safeAdmin = saveAdminSession(rawAdmin, token);

      await Swal.fire({
        icon: "success",
        title: `Welcome, ${safeAdmin.adminName || safeAdmin.username}`,
        text: "Accessing DIGITALBANK Admin Console...",
        timer: 1200,
        showConfirmButton: false,
      });
      navigate("/admin/dashboard");
    } catch (err) {
      const serverMsg =
        typeof err.response?.data === "string"
          ? err.response.data
          : err.response?.data?.message || err.response?.data?.error;
      const msg =
        serverMsg ||
        (!err.response && err.code
          ? `Unable to reach DIGITALBANK server. Please ensure the backend is running on http://localhost:8080.`
          : err.message) ||
        "Invalid administrator username or password.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="db-card p-4 p-md-5"
            >
              <div className="text-center mb-4">
                <div
                  className="db-icon-box mx-auto mb-3"
                  style={{
                    backgroundColor: "rgba(10, 37, 64, 0.12)",
                    color: "var(--db-navy)",
                  }}
                >
                  <FiShield />
                </div>
                <h2 className="fw-bold mb-1">Admin Portal Login</h2>
                <p
                  className="small mb-0"
                  style={{ color: "var(--db-text-muted)" }}
                >
                  Authorized bank operations staff only
                </p>
              </div>

              {errorMsg && (
                <div className="alert alert-danger small" role="alert">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label fw-medium">Admin Username</label>
                  <div className="input-group">
                    <span
                      className="input-group-text"
                      style={{
                        backgroundColor: "var(--db-surface-alt)",
                        borderColor: "var(--db-border)",
                        color: "var(--db-text-muted)",
                      }}
                    >
                      <FiUser />
                    </span>
                    <input
                      type="text"
                      className={`form-control ${errors.username ? "is-invalid" : ""}`}
                      placeholder="Enter admin username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                    {errors.username && (
                      <div className="invalid-feedback">{errors.username}</div>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-medium">Password</label>
                  <div className="input-group">
                    <span
                      className="input-group-text"
                      style={{
                        backgroundColor: "var(--db-surface-alt)",
                        borderColor: "var(--db-border)",
                        color: "var(--db-text-muted)",
                      }}
                    >
                      <FiLock />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`form-control ${errors.password ? "is-invalid" : ""}`}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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
                      <div className="invalid-feedback">{errors.password}</div>
                    )}
                  </div>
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
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <FiLogIn size={17} />
                      <span>Sign In to Admin Console</span>
                    </>
                  )}
                </button>
              </form>

              <div
                className="text-center mt-4 pt-3 border-top small"
                style={{ borderColor: "var(--db-border)" }}
              >
                <Link to="/login" className="fw-semibold text-primary">
                  Switch to Customer Login
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
