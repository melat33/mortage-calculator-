import { useState, useEffect } from 'react'
import { calculateMonthlyPayment, calculateTotalInterest, calculatePayoffDate } from '../utils/mortgageMath'
import { formatMonthYear } from '../utils/dateHelpers'

function useMortgageCalc(inputs) {
  const [results, setResults] = useState({
    monthlyPayment: 0,
    totalInterest: 0,
    monthlyTax: 0,
    annualPayment: 0,
    totalOfPayments: 0,
    totalPayments: 0,
    payoffDate: ''
  })

  useEffect(() => {
    const { homePrice, downPayment, loanTerm, interestRate, startDate } = inputs
    
    // Calculate principal
    const principal = homePrice - downPayment
    
    // Calculate monthly payment
    const monthlyPayment = calculateMonthlyPayment(principal, interestRate, loanTerm)
    
    // Calculate total payments (monthly * number of months)
    const numberOfMonths = loanTerm * 12
    const totalOfPayments = monthlyPayment * numberOfMonths
    
    // Calculate total interest
    const totalInterest = calculateTotalInterest(principal, totalOfPayments)
    
    // Calculate monthly tax (assuming 0.5% property tax rate)
    const propertyTaxRate = 0.005 // 0.5% annually
    const monthlyTax = (homePrice * propertyTaxRate) / 12
    
    // Calculate annual payment
    const annualPayment = monthlyPayment * 12
    
    // Calculate payoff date
    const payoffDateObj = calculatePayoffDate(startDate, loanTerm)
    const payoffDate = formatMonthYear(payoffDateObj)
    
    setResults({
      monthlyPayment,
      totalInterest,
      monthlyTax,
      annualPayment,
      totalOfPayments,
      totalPayments: numberOfMonths,
      payoffDate
    })
  }, [inputs])

  return results
}

export default useMortgageCalc