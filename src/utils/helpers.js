/**
 * VoteMap — Shared utility helpers
 * Pure functions, no side-effects, fully testable.
 */

/**
 * Convert a hex colour string to rgba() with an alpha channel.
 * @param {string} hex  - e.g. '#63B3ED'
 * @param {number} alpha - 0–1
 * @returns {string} e.g. 'rgba(99,179,237,0.5)'
 */
export const hexToRgba = (hex, alpha) => {
  if (!hex || hex.length < 7) return `rgba(0,0,0,${alpha})`;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

/**
 * Clamp a number between min and max (inclusive).
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/**
 * Calculate readiness percentage from checklist items.
 * @param {Array<{done: boolean}>} items
 * @returns {number} 0–100
 */
export const calcReadinessPct = (items) => {
  if (!items || items.length === 0) return 0;
  return Math.round((items.filter(i => i.done).length / items.length) * 100);
};

/**
 * Sanitise a user-supplied string: trim, strip script blocks + HTML tags.
 * Used before sending chat messages to the API.
 * @param {string} str
 * @param {number} [maxLen=2000]
 * @returns {string}
 */
export const sanitiseInput = (str, maxLen = 2000) => {
  if (typeof str !== 'string') return '';
  return str
    .trim()
    // Strip <script>...</script> blocks including their content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Strip all remaining HTML tags
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, maxLen);
};

/**
 * Format a score as a percentage string.
 * @param {number} score
 * @param {number} total
 * @returns {string} e.g. '75%'
 */
export const formatScore = (score, total) => {
  if (!total) return '0%';
  return `${Math.round((score / total) * 100)}%`;
};
