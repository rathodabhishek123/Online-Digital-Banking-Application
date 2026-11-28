import { useState } from "react";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMenu, FiShield } from "react-icons/fi";

import Sidebar from "../components/Sidebar";
import ThemeToggle from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin } = useAuth();

  return (
    <div className="db-dashboard-wrapper">
      <Sidebar
        role="admin"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="db-dashboard-main">
        {/* Top Navbar */}
        <header className="db-topbar">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-sm border d-lg-none rounded-3 p-2"
              style={{
                borderColor: "var(--db-border)",
                color: "var(--db-text)",
              }}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={19} />
            </button>

            <div>
              <h6 className="mb-0 fw-bold d-flex align-items-center gap-2">
                <FiShield style={{ color: "var(--db-cobalt)" }} size={16} />
                Admin Operations Console
              </h6>

              <small style={{ color: "var(--db-text-subtle)" }}>
                Signed in as {admin?.adminName || admin?.username || "Admin"}
              </small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <ThemeToggle />
          </div>
        </header>

        {/* Page Content */}
        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="p-3 p-md-4 flex-grow-1"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}
