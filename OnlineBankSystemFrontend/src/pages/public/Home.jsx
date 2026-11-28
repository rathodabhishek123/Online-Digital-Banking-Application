import { Link } from "react-router-dom";
import bankBackground from "../../assets/bank-background.png";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiCreditCard,
  FiDollarSign,
  FiLock,
  FiShield,
  FiTrendingUp,
  FiUserCheck,
  FiZap,
} from "react-icons/fi";
import { RiBankLine } from "react-icons/ri";
import AnimatedCounter from "../../components/AnimatedCounter";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.09, ease: "easeOut" },
  }),
};

export default function Home() {
  // 3D Tilt Motion Values for Virtual Debit Card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 20,
  });

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const services = [
    {
      icon: <FiCreditCard />,
      title: "Savings & Current Accounts",
      desc: "Open a personal Savings or business Current account in minutes with instant 12-digit account generation.",
    },
    {
      icon: <FiTrendingUp />,
      title: "Instant Deposits",
      desc: "Credit funds directly into your account with immediate balance updates and automated ledger recording.",
    },
    {
      icon: <FiDollarSign />,
      title: "Seamless Withdrawals",
      desc: "Withdraw funds safely with real-time balance validation that prevents overdrafts.",
    },
    {
      icon: <FiClock />,
      title: "Real-Time Transaction History",
      desc: "Track every deposit and withdrawal with timestamps, transaction IDs, and closing balances.",
    },
  ];

  const whyChoose = [
    {
      icon: <FiZap />,
      title: "Instant Account Number",
      desc: "No manual entry needed — your unique 12-digit account number is generated securely upon registration.",
    },
    {
      icon: <FiShield />,
      title: "Reliable Ledger Accuracy",
      desc: "Every transaction updates your closing balance atomically in our Spring Boot & MySQL backend.",
    },
    {
      icon: <FiUserCheck />,
      title: "Dedicated Portals",
      desc: "Clean, role-separated portals for everyday customers and bank operations administrators.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Create Your Account",
      desc: "Fill in your profile details and choose Savings or Current. Your unique account number is generated automatically.",
    },
    {
      step: "02",
      title: "Sign In Securely",
      desc: "Access your personalized Customer Dashboard using your registered username and password.",
    },
    {
      step: "03",
      title: "Transact & Monitor",
      desc: "Deposit, withdraw, verify your balance, and audit your complete transaction history anytime.",
    },
  ];

  const testimonials = [
    {
      name: "Aarav Mehta",
      role: "Software Engineer, Pune",
      quote:
        "Opening my savings account took less than two minutes, and seeing my account number generated immediately made onboarding effortless.",
    },
    {
      name: "Priya Nair",
      role: "Boutique Business Owner",
      quote:
        "The Current Account dashboard gives me instant clarity on daily deposits, withdrawals, and closing balances without clutter.",
    },
    {
      name: "Rohan Kulkarni",
      role: "Financial Analyst",
      quote:
        "The neo-fintech dark mode, smooth animations, and zero-lag balance checks make DIGITALBANK feel like a flagship modern bank.",
    },
  ];

  return (
    <div>
      {/* AURORA MESH HERO SECTION */}
      <section
        className="db-hero py-5 py-lg-6"
        style={{
          backgroundImage: `linear-gradient(
      90deg,
      rgba(6, 9, 20, 0.75) 0%,
      rgba(6, 9, 20, 0.45) 50%,
      rgba(6, 9, 20, 0.15) 100%
    ), url("${bankBackground}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "650px",
        }}
      >
        <div className="container position-relative py-4 py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="db-hero-glass">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.1 } },
                  }}
                >
                  <motion.span
                    variants={fadeUp}
                    className="badge rounded-pill px-3 py-2 mb-3 border border-info border-opacity-25"
                    style={{
                      backgroundColor: "rgba(34, 211, 238, 0.14)",
                      color: "#22d3ee",
                    }}
                  >
                    Next-Gen Digital Banking
                  </motion.span>

                  <motion.h1
                    variants={fadeUp}
                    className="display-4 fw-bold mb-3 lh-sm text-white"
                  >
                    Smart, Transparent Banking Built for{" "}
                    <span
                      style={{
                        background:
                          "linear-gradient(90deg, #22d3ee, #818cf8, #10b981)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Every Milestone
                    </span>
                  </motion.h1>

                  <motion.p
                    variants={fadeUp}
                    className="lead text-light opacity-75 mb-4"
                  >
                    Manage Savings and Current accounts, execute instant
                    deposits and withdrawals, and track every rupee in real time
                    with DIGITALBANK.
                  </motion.p>

                  <motion.div
                    variants={fadeUp}
                    className="d-flex flex-wrap gap-3"
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        to="/register"
                        className="btn btn-db-primary btn-lg d-inline-flex align-items-center gap-2"
                      >
                        Open an Account
                        <FiArrowRight />
                      </Link>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        to="/login"
                        className="btn btn-outline-light btn-lg rounded-3 px-4"
                      >
                        Customer Login
                      </Link>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* 3D Interactive Tilt Virtual Card */}
            <div className="col-lg-6 db-perspective">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="db-glass-card p-4 p-md-5"
              >
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="d-flex align-items-center gap-2">
                    <RiBankLine size={24} style={{ color: "#22d3ee" }} />
                    <span className="fw-bold text-white">
                      DIGITALBANK Obsidian
                    </span>
                  </div>
                  <span
                    className="badge px-3 py-2 rounded-pill"
                    style={{
                      backgroundColor: "rgba(16, 185, 129, 0.2)",
                      color: "#34d399",
                    }}
                  >
                    Live Ledger
                  </span>
                </div>

                <div className="db-virtual-card mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="small text-uppercase opacity-75">
                      Savings Account
                    </span>
                    <FiShield size={20} style={{ color: "#22d3ee" }} />
                  </div>
                  <div className="fs-4 fw-bold mb-3 font-monospace">
                    4829 •••• •••• 9104
                  </div>
                  <div className="d-flex justify-content-between align-items-end">
                    <div>
                      <div className="small opacity-75">Available Balance</div>
                      <div className="fs-3 fw-bold">₹1,48,250.00</div>
                    </div>
                    <span className="small opacity-75">12-Digit Auto ID</span>
                  </div>
                </div>

                <div className="row g-3 text-white">
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-white bg-opacity-10">
                      <div className="small opacity-75">Last Deposit</div>
                      <div className="fw-bold" style={{ color: "#34d399" }}>
                        + ₹25,000.00
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 bg-white bg-opacity-10">
                      <div className="small opacity-75">Security</div>
                      <div className="fw-bold" style={{ color: "#22d3ee" }}>
                        Real-Time Audit
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATED STATISTICS */}
      <section
        className="py-5 border-bottom"
        style={{ borderColor: "var(--db-border)" }}
      >
        <div className="container">
          <div className="row g-4 text-center">
            {[
              { target: 50000, suffix: "+", label: "Active Customers" },
              {
                target: 1200,
                prefix: "₹",
                suffix: "Cr+",
                label: "Transactions Processed",
              },
              { target: 99, suffix: ".9%", label: "Platform Uptime" },
              { target: 24, suffix: "/7", label: "Digital Access" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="col-6 col-md-3"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
              >
                <div className="db-card db-card-hover p-4 h-100">
                  <h2
                    className="fw-bold mb-1"
                    style={{ color: "var(--db-cobalt)" }}
                  >
                    <AnimatedCounter
                      target={stat.target}
                      prefix={stat.prefix || ""}
                      suffix={stat.suffix || ""}
                    />
                  </h2>
                  <p
                    className="mb-0 small"
                    style={{ color: "var(--db-text-muted)" }}
                  >
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE DIGITALBANK */}
      <section className="py-5 my-3">
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="fw-semibold small text-uppercase"
              style={{ color: "var(--db-cobalt)" }}
            >
              Why Choose Us
            </span>
            <h2 className="fw-bold mt-1">
              Designed for Speed, Clarity &amp; Trust
            </h2>
            <p
              className="mx-auto"
              style={{ maxWidth: "600px", color: "var(--db-text-muted)" }}
            >
              Every workflow is engineered to eliminate friction from personal
              and business banking.
            </p>
          </div>
          <div className="row g-4">
            {whyChoose.map((item, idx) => (
              <motion.div
                key={item.title}
                className="col-md-4"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
              >
                <div className="db-card db-card-hover db-card-gradient-border p-4 h-100">
                  <div className="db-icon-box mb-3">{item.icon}</div>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p
                    className="mb-0 small"
                    style={{ color: "var(--db-text-muted)", lineHeight: 1.65 }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section
        className="py-5"
        style={{ backgroundColor: "var(--db-surface-alt)" }}
      >
        <div className="container py-2">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
            <div>
              <span
                className="fw-semibold small text-uppercase"
                style={{ color: "var(--db-cobalt)" }}
              >
                Our Services
              </span>
              <h2 className="fw-bold mt-1 mb-0">Core Banking Capabilities</h2>
            </div>
            <Link to="/services" className="btn btn-db-outline btn-sm">
              Explore All Services
            </Link>
          </div>
          <div className="row g-4">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.title}
                className="col-md-6 col-lg-3"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
              >
                <div className="db-card db-card-hover p-4 h-100">
                  <div className="db-icon-box mb-3">{srv.icon}</div>
                  <h6 className="fw-bold mb-2">{srv.title}</h6>
                  <p
                    className="mb-0 small"
                    style={{ color: "var(--db-text-muted)", lineHeight: 1.6 }}
                  >
                    {srv.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5 my-3">
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="fw-semibold small text-uppercase"
              style={{ color: "var(--db-cobalt)" }}
            >
              How It Works
            </span>
            <h2 className="fw-bold mt-1">Start Banking in 3 Simple Steps</h2>
          </div>
          <div className="row g-4">
            {steps.map((s, idx) => (
              <motion.div
                key={s.step}
                className="col-md-4"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
              >
                <div className="db-card db-card-hover p-4 h-100 position-relative">
                  <span
                    className="fw-bold d-inline-block mb-3 px-3 py-1 rounded-pill small"
                    style={{
                      backgroundColor: "var(--db-royal-soft)",
                      color: "var(--db-cobalt)",
                    }}
                  >
                    Step {s.step}
                  </span>
                  <h5 className="fw-bold">{s.title}</h5>
                  <p
                    className="mb-0 small"
                    style={{ color: "var(--db-text-muted)", lineHeight: 1.65 }}
                  >
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY & TRUST */}
      <section
        className="py-5"
        style={{ backgroundColor: "var(--db-surface-alt)" }}
      >
        <div className="container">
          <div className="db-card db-card-gradient-border p-4 p-lg-5">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <div
                  className="d-inline-flex align-items-center gap-2 fw-semibold small mb-2"
                  style={{ color: "var(--db-cobalt)" }}
                >
                  <FiLock />
                  <span>SECURITY &amp; TRUST</span>
                </div>
                <h2 className="fw-bold mb-3">
                  Protected Accounts &amp; Verified Balances
                </h2>
                <p className="mb-4" style={{ color: "var(--db-text-muted)" }}>
                  DIGITALBANK validates every withdrawal against your live
                  balance, generates collision-free 12-digit account numbers
                  using cryptographic randomness on the server, and keeps
                  customer and administrator portals strictly separated.
                </p>
                <div className="row g-3">
                  {[
                    "Server-generated unique 12-digit account numbers",
                    "Overdraft-protected withdrawal validation",
                    "Role-separated Customer & Admin routes",
                    "Complete audit trail with closing balances",
                  ].map((point) => (
                    <div className="col-sm-6" key={point}>
                      <div className="d-flex align-items-center gap-2 small fw-medium">
                        <FiCheckCircle className="text-success flex-shrink-0" />
                        <span>{point}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-5 text-center">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="p-4 rounded-4 mx-auto db-virtual-card"
                  style={{ maxWidth: "340px" }}
                >
                  <FiShield
                    size={54}
                    style={{ color: "#22d3ee" }}
                    className="mb-3"
                  />
                  <h5 className="fw-bold">Zero-Guessing Account IDs</h5>
                  <p className="small opacity-75 mb-0">
                    Every account number is uniquely assigned and verified by
                    the Spring Boot backend at registration.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-5 my-3">
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="fw-semibold small text-uppercase"
              style={{ color: "var(--db-cobalt)" }}
            >
              Testimonials
            </span>
            <h2 className="fw-bold mt-1">
              Trusted by Everyday Savers &amp; Businesses
            </h2>
          </div>
          <div className="row g-4">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                className="col-md-4"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
              >
                <div className="db-card db-card-hover p-4 h-100 d-flex flex-column justify-content-between">
                  <p
                    className="mb-4 fst-italic"
                    style={{ color: "var(--db-text-muted)", lineHeight: 1.7 }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div className="fw-bold">{t.name}</div>
                    <div
                      className="small"
                      style={{ color: "var(--db-text-subtle)" }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-5">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-4 p-4 p-md-5 text-center text-white db-hero"
          >
            <h2 className="fw-bold mb-2">
              Ready to Open Your DIGITALBANK Account?
            </h2>
            <p
              className="opacity-75 mb-4 mx-auto"
              style={{ maxWidth: "540px" }}
            >
              Register in under two minutes and receive your unique account
              number immediately.
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Link
                to="/register"
                className="btn btn-light btn-lg fw-semibold px-4"
                style={{ color: "#3b5bff" }}
              >
                Open Account Now
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg px-4">
                Contact Support
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
