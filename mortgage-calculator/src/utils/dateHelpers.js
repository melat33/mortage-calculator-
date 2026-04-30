/**
 * Format date to month and year (e.g., "May 2023")
 * @param {Date} date - Date object
 * @returns {string} Formatted date string
 */
export const formatMonthYear = (date) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[date.getMonth()]} ${date.getFullYear()}`
}

/**
 * Format date to full month and year (e.g., "May 2023")
 * @param {Date} date - Date object
 * @returns {string} Full formatted date string
 */
export const formatFullMonthYear = (date) => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return `${months[date.getMonth()]} ${date.getFullYear()}`
}

/**
 * Parse month and year to Date object
 * @param {string} monthYear - Month and year string (e.g., "May 2023")
 * @returns {Date} Date object
 */
export const parseMonthYear = (monthYear) => {
  const [month, year] = monthYear.split(' ')
  const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(month)
  return new Date(parseInt(year), monthIndex, 1)
}

/**
 * Calculate number of months between two dates
 * @param {Date} startDate - Start date
 * @param {Date} endDate - End date
 * @returns {number} Number of months
 */
export const monthsBetween = (startDate, endDate) => {
  const months = (endDate.getFullYear() - startDate.getFullYear()) * 12
  return months + (endDate.getMonth() - startDate.getMonth())
}