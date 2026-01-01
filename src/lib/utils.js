/**
 * Utility functions for the CLI To-Do application
 */

/**
 * Format a date string for display
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date string
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString();
}

/**
 * Validate if a task ID is valid
 * @param {string|number} taskId - The task ID to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidTaskId(taskId) {
  return taskId !== null && taskId !== undefined && taskId !== '';
}

/**
 * Pad a string to a specific length
 * @param {string} str - The string to pad
 * @param {number} length - The target length
 * @param {string} padChar - The character to pad with
 * @returns {string} - The padded string
 */
function padString(str, length, padChar = ' ') {
  const s = String(str);
  return s.length >= length ? s : s + padChar.repeat(length - s.length);
}

module.exports = {
  formatDate,
  isValidTaskId,
  padString
};