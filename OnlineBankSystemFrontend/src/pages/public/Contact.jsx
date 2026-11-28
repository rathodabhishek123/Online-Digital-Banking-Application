import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Full name is required.";
    } else if (form.name.length > 100) {
      nextErrors.name = "Name cannot exceed 100 characters.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    } else if (form.email.length > 150) {
      nextErrors.email = "Email cannot exceed 150 characters.";
    }

    if (!form.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    } else if (form.subject.length > 200) {
      nextErrors.subject = "Subject cannot exceed 200 characters.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    } else if (form.message.length > 5000) {
      nextErrors.message = "Message cannot exceed 5000 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const response = await axios.post("http://localhost:8080/api/contact", {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      await Swal.fire({
        icon: "success",
        title: "Message Received!",
        text:
          response.data.message ||
          `Thank you, ${form.name}. Our DIGITALBANK support team will respond to ${form.email} shortly.`,
        confirmButtonColor: "#1d4ed8",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error("Contact form error:", error);

      const errorMessage =
        error.response?.data?.message ||
        (error.response?.status === 400
          ? "Please check your form details and try again."
          : error.response?.status === 500
            ? "Server error. Please try again later."
            : "Unable to send your message. Please check your connection and try again.");

      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: errorMessage,
        confirmButtonColor: "#1d4ed8",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-center mb-5"
        >
          <span className="text-primary fw-semibold small text-uppercase">
            Contact Us
          </span>

          <h1 className="display-5 fw-bold mt-2 mb-3">
            We&rsquo;re Here to Help
          </h1>

          <p
            className="mx-auto"
            style={{ maxWidth: "600px", color: "var(--db-text-muted)" }}
          >
            Questions about opening an account, deposits, or account support?
            Reach out to our team.
          </p>
        </motion.div>

        <div className="row g-4">
          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="db-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h4 className="fw-bold mb-3">DIGITALBANK Support Desk</h4>

                <p
                  className="small mb-4"
                  style={{ color: "var(--db-text-muted)" }}
                >
                  Available Monday through Saturday, 9:00 AM to 7:00 PM IST for
                  account assistance.
                </p>

                <div className="d-flex flex-column gap-4">
                  {/* Email */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="db-icon-box">
                      <FiMail />
                    </div>

                    <div>
                      <div className="fw-semibold">Email</div>

                      <div
                        className="small"
                        style={{ color: "var(--db-text-muted)" }}
                      >
                        support@digitalbank.example
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="db-icon-box">
                      <FiPhone />
                    </div>

                    <div>
                      <div className="fw-semibold">Phone</div>

                      <div
                        className="small"
                        style={{ color: "var(--db-text-muted)" }}
                      >
                        +91 7083531756
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="d-flex align-items-start gap-3">
                    <div className="db-icon-box">
                      <FiMapPin />
                    </div>

                    <div>
                      <div className="fw-semibold">Address</div>

                      <div
                        className="small"
                        style={{ color: "var(--db-text-muted)" }}
                      >
                        DIGITALBANK Tower, Karvenager, Pune, Maharashtra 411015,
                        India
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="db-card p-4 p-md-5">
              <h4 className="fw-bold mb-4">Send Us a Message</h4>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  {/* Name */}
                  <div className="col-md-6">
                    <label className="form-label fw-medium">Full Name</label>

                    <input
                      type="text"
                      className={`form-control ${
                        errors.name ? "is-invalid" : ""
                      }`}
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />

                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="col-md-6">
                    <label className="form-label fw-medium">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className={`form-control ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                    />

                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  {/* Subject */}
                  <div className="col-12">
                    <label className="form-label fw-medium">Subject</label>

                    <input
                      type="text"
                      className={`form-control ${
                        errors.subject ? "is-invalid" : ""
                      }`}
                      placeholder="How can we assist you?"
                      value={form.subject}
                      onChange={(e) =>
                        setForm({ ...form, subject: e.target.value })
                      }
                    />

                    {errors.subject && (
                      <div className="invalid-feedback">{errors.subject}</div>
                    )}
                  </div>

                  {/* Message */}
                  <div className="col-12">
                    <label className="form-label fw-medium">Message</label>

                    <textarea
                      rows="4"
                      className={`form-control ${
                        errors.message ? "is-invalid" : ""
                      }`}
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                    />

                    {errors.message && (
                      <div className="invalid-feedback">{errors.message}</div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="col-12 mt-3">
                    <button
                      type="submit"
                      className="btn btn-db-primary d-inline-flex align-items-center gap-2"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
