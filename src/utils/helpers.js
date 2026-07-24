/**
 * Formats a number as a currency string (USD by default)
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

/**
 * Formats a Date object or timestamp string
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

/**
 * Returns user-friendly status badge styling classes
 */
export const getStatusBadgeClass = (status) => {
  const normalized = status?.toLowerCase();
  switch (normalized) {
    case 'completed':
    case 'paid':
    case 'active':
    case 'approved':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'pending':
    case 'in progress':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'cancelled':
    case 'failed':
    case 'offline':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    default:
      return 'bg-secondary-100 text-secondary-800 border-secondary-200';
  }
};
