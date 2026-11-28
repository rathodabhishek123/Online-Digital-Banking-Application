export const formatCurrency = (amount) => {
  const num = Number(amount);
  if (Number.isNaN(num)) return '₹0.00';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

export const formatAccountNumber = (accno) => {
  if (!accno) return '—';
  const str = String(accno);
  return str.replace(/(\d{4})(?=\d)/g, '$1 ');
};

export const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const isDepositTransaction = (traType) => {
  if (!traType) return false;
  const normalized = String(traType).toUpperCase();
  return normalized.includes('DEPOSIT') || normalized.includes('DEPOSITE');
};

export const formatTransactionLabel = (traType) => {
  if (!traType) return 'Transaction';
  if (isDepositTransaction(traType)) return 'Deposit';
  if (String(traType).toUpperCase().includes('WITHDRAW')) return 'Withdrawal';
  return traType;
};
