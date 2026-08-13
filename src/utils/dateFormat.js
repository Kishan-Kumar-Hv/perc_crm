/**
 * Indian Date Formatting Utilities
 * Standard convention: Day-Month-Year (DD/MM/YYYY or DD MMM YYYY)
 */

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Formats a date string (YYYY-MM-DD or ISO) into Indian format (DD/MM/YYYY or DD MMM YYYY)
 * @param {string|Date} dateInput - Date string or object
 * @param {'numeric'|'short'|'full'|'dayMonth'|'dayMonthNumeric'} format
 * - 'numeric': "01/07/2026" (DD/MM/YYYY)
 * - 'short': "01 Jul 2026"
 * - 'dayMonth': "01 Jul"
 * - 'dayMonthNumeric': "01/07" (DD/MM)
 * - 'full': "01 July 2026"
 */
export function formatIndianDate(dateInput, format = 'numeric') {
  if (!dateInput) return '';

  let day, month, year;

  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateInput)) {
    const parts = dateInput.split('T')[0].split('-');
    year = parts[0];
    month = parseInt(parts[1], 10);
    day = parts[2];
  } else {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    day = String(d.getDate()).padStart(2, '0');
    month = d.getMonth() + 1;
    year = String(d.getFullYear());
  }

  const mm = String(month).padStart(2, '0');
  const monthNameShort = MONTHS_SHORT[month - 1] || mm;
  const monthNameFull = MONTHS_FULL[month - 1] || mm;

  switch (format) {
    case 'dayMonth':
      return `${day} ${monthNameShort}`; // e.g. "01 Jul"
    case 'dayMonthNumeric':
      return `${day}/${mm}`; // e.g. "01/07"
    case 'short':
      return `${day} ${monthNameShort} ${year}`; // e.g. "01 Jul 2026"
    case 'full':
      return `${day} ${monthNameFull} ${year}`; // e.g. "01 July 2026"
    case 'numeric':
    default:
      return `${day}/${mm}/${year}`; // e.g. "01/07/2026"
  }
}

export default formatIndianDate;
