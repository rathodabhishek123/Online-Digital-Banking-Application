import { createContext, useCallback, useContext, useState } from 'react';

const AuthContext = createContext();

const CUSTOMER_KEY = 'digitalbank_customer_session';
const ADMIN_KEY = 'digitalbank_admin_session';
const TOKEN_KEY = 'token';

const sanitizeUserRecord = (record) => {
  if (!record || typeof record !== 'object') return null;
  const { password, ...safeRecord } = record;
  return safeRecord;
};

const readStoredJson = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
};

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() =>
    sanitizeUserRecord(readStoredJson(CUSTOMER_KEY))
  );
  const [admin, setAdmin] = useState(() =>
    sanitizeUserRecord(readStoredJson(ADMIN_KEY))
  );

  const saveCustomerSession = useCallback((customerData, token = null) => {
    const safeData = sanitizeUserRecord(customerData);
    setCustomer(safeData);
    if (safeData) {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(safeData));
    } else {
      localStorage.removeItem(CUSTOMER_KEY);
    }
    const resolvedToken = token || customerData?.token;
    if (resolvedToken) {
      localStorage.setItem(TOKEN_KEY, resolvedToken);
    }
    return safeData;
  }, []);

  const updateCustomerSession = useCallback((customerData) => {
    const safeData = sanitizeUserRecord(customerData);
    if (!safeData) return null;
    setCustomer(safeData);
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(safeData));
    return safeData;
  }, []);

  const logoutCustomer = useCallback(() => {
    setCustomer(null);
    localStorage.removeItem(CUSTOMER_KEY);
    localStorage.removeItem(TOKEN_KEY);
  }, []);

  const saveAdminSession = useCallback((adminData, token = null) => {
    const safeData = sanitizeUserRecord(adminData);
    setAdmin(safeData);
    if (safeData) {
      localStorage.setItem(ADMIN_KEY, JSON.stringify(safeData));
    } else {
      localStorage.removeItem(ADMIN_KEY);
    }
    const resolvedToken = token || adminData?.token;
    if (resolvedToken) {
      localStorage.setItem(TOKEN_KEY, resolvedToken);
    }
    return safeData;
  }, []);

  const logoutAdmin = useCallback(() => {
    setAdmin(null);
    localStorage.removeItem(ADMIN_KEY);
    localStorage.removeItem(TOKEN_KEY);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        customer,
        isCustomerAuthenticated: Boolean(customer?.id && customer?.accno),
        saveCustomerSession,
        updateCustomerSession,
        logoutCustomer,
        admin,
        isAdminAuthenticated: Boolean(admin?.aid),
        saveAdminSession,
        logoutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
