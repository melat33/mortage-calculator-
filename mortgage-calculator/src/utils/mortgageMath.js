/**
 * Calculate monthly mortgage payment
 * Formula: P * (r * (1 + r)^n) / ((1 + r)^n - 1)
 * @param {number} principal - Loan amount (home price - down payment)
 * @param {number} annualRate - Annual interest rate (e.g., 6.7 for 6.7%)
 * @param {number} years - Loan term in years
 * @returns {number} Monthly payment amount
 */
export const calculateMonthlyPayment = (principal, annualRate, years) => {
  if (principal <= 0) return 0
  
  const monthlyRate = annualRate / 100 / 12
  const numberOfPayments = years * 12
  
  if (monthlyRate === 0) {
    return principal / numberOfPayments
  }
  
  const numerator = monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)
  const denominator = Math.pow(1 + monthlyRate, numberOfPayments) - 1
  const monthlyPayment = principal * (numerator / denominator)
  
  return monthlyPayment
}

/**
 * Calculate total interest paid over loan life
 * @param {number} principal - Loan amount
 * @param {number} totalPayments - Total of all monthly payments
 * @returns {number} Total interest paid
 */
export const calculateTotalInterest = (principal, totalPayments) => {
  return totalPayments - principal
}

/**
 * Calculate payoff date
 * @param {string} startDate - Start date in YYYY-MM-DD format
 * @param {number} years - Loan term in years
 * @returns {Date} Payoff date
 */
export const calculatePayoffDate = (startDate, years) => {
  const date = new Date(startDate)
  date.setFullYear(date.getFullYear() + years)
  return date
}

/**
 * Calculate loan principal
 * @param {number} homePrice - Home purchase price
 * @param {number} downPayment - Down payment amount
 * @returns {number} Loan principal
 */
export const calculatePrincipal = (homePrice, downPayment) => {
  return Math.max(0, homePrice - downPayment)
}

/**
 * Calculate total number of payments
 * @param {number} years - Loan term in years
 * @returns {number} Number of monthly payments
 */
export const calculateNumberOfPayments = (years) => {
  return years * 12
}