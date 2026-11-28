import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicLayout from "./layouts/PublicLayout";
import CustomerLayout from "./layouts/CustomerLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Contact from "./pages/public/Contact";

import Register from "./pages/customer/Register";
import CustomerLogin from "./pages/customer/CustomerLogin";
import Dashboard from "./pages/customer/Dashboard";
import Deposit from "./pages/customer/Deposit";
import Withdraw from "./pages/customer/Withdraw";
import CheckBalance from "./pages/customer/CheckBalance";
import TransactionHistory from "./pages/customer/TransactionHistory";
import Profile from "./pages/customer/Profile";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AllCustomers from "./pages/admin/AllCustomers";
import CustomerDetails from "./pages/admin/CustomerDetails";
import UpdateCustomer from "./pages/admin/UpdateCustomer";
import AllTransactions from "./pages/admin/AllTransactions";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<CustomerLogin />} />
              <Route path="/admin/login" element={<AdminLogin />} />
            </Route>

            {/* Protected Customer Routes */}
            <Route
              path="/customer"
              element={
                <ProtectedRoute role="customer">
                  <CustomerLayout />
                </ProtectedRoute>
              }
            >
              <Route
                index
                element={<Navigate to="/customer/dashboard" replace />}
              />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="deposit" element={<Deposit />} />
              <Route path="withdraw" element={<Withdraw />} />
              <Route path="balance" element={<CheckBalance />} />
              <Route path="transactions" element={<TransactionHistory />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route
                index
                element={<Navigate to="/admin/dashboard" replace />}
              />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="customers" element={<AllCustomers />} />
              <Route path="customers/:accno" element={<CustomerDetails />} />
              <Route
                path="customers/edit/:accno"
                element={<UpdateCustomer />}
              />
              <Route path="transactions" element={<AllTransactions />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
