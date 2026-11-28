# DIGITALBANK — Online Banking System Frontend

A modern, responsive React.js + Vite frontend for the **DIGITALBANK** Spring Boot & MySQL Online Banking System.

## Tech Stack

- **React 18 + Vite**
- **React Router DOM v6** (Public, Customer, and Admin route protection)
- **Axios** (Direct component-level `axios.get()`, `axios.post()`, `axios.put()`, and `axios.delete()` integration inside each `.jsx` page)
- **Bootstrap 5 + Custom CSS** (Light & Dark mode support)
- **Framer Motion** (Smooth page transitions, card hover effects, animated counters)
- **SweetAlert2** (Confirmation dialogs and success/error alerts)
- **React Icons** & **Context API** (`AuthContext`, `ThemeContext`)

## Prerequisites

- **Node.js** 18+ and **npm** 9+
- **DIGITALBANK Spring Boot Backend** running on `http://localhost:8080` with MySQL configured (`application.properties`)

## Installation & Running

1. Extract the project archive and navigate into the folder:
   ```bash
   cd online_digitalBank_Fronend
   ```

2. Configure environment variables (optional, defaults to `http://localhost:8080`):
   ```bash
   cp .env.example .env
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   Open the URL shown in your terminal (default: `http://localhost:5173`).

5. Build for production:
   ```bash
   npm run build
   ```

## Backend API Mapping (`BankController.java`)

| Feature | Method | Endpoint | Component File |
| --- | --- | --- | --- |
| Register Customer | `POST` | `/register` | `src/pages/customer/Register.jsx` |
| Customer Login | `GET` | `/login/{username}/{password}` | `src/pages/customer/CustomerLogin.jsx` |
| Get Account | `GET` | `/account/{accno}` | `Dashboard.jsx`, `CheckBalance.jsx`, `Deposit.jsx`, `Withdraw.jsx`, `Profile.jsx`, `CustomerDetails.jsx`, `UpdateCustomer.jsx` |
| Check Balance | `GET` | `/balance/{accno}` | `src/pages/customer/CheckBalance.jsx` |
| Customer Transactions | `GET` | `/viewTransactionById/{id}` | `Dashboard.jsx`, `TransactionHistory.jsx`, `CustomerDetails.jsx` |
| Deposit | `POST` | `/deposite/{balance}/{accno}` | `src/pages/customer/Deposit.jsx` |
| Withdrawal | `POST` | `/withdrawal/{balance}/{accno}` | `src/pages/customer/Withdraw.jsx` |
| Admin Login | `GET` | `/admin/login/{username}/{password}` | `src/pages/admin/AdminLogin.jsx` |
| View All Customers | `GET` | `/admin/viewAllCustomer` | `AdminDashboard.jsx`, `AllCustomers.jsx` |
| View All Transactions | `GET` | `/admin/viewTransaction` | `AdminDashboard.jsx`, `AllTransactions.jsx` |
| Update Customer | `PUT` | `/admin/update/{id}` | `src/pages/admin/UpdateCustomer.jsx` |
| Search Customers | `GET` | `/search?query={query}` | `AdminDashboard.jsx`, `AllCustomers.jsx` |
| Delete Customer | `DELETE` | `/delete/{id}` | `src/pages/admin/AllCustomers.jsx` |
