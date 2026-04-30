import React from 'react'
import StatRow from './StatRow'
import './ResultCard.css'

function ResultCard({ results }) {
  return (
    <div className="result-card">
      <div className="monthly-payment-section">
        <div className="monthly-payment-label">Total Monthly Payment</div>
        <div className="monthly-payment-amount">
          ${results.monthlyPayment.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </div>
      </div>

      <div className="stats-grid">
        <StatRow 
          label="Loan pay off date" 
          value={results.payoffDate}
          highlighted={false}
        />
        <StatRow 
          label="Total Interest Paid" 
          value={`$${results.totalInterest.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}`}
          highlighted={false}
        />
      </div>

      <div className="stats-grid">
        <StatRow 
          label="Monthly Tax Paid" 
          value={`$${results.monthlyTax.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}`}
          highlighted={false}
        />
        <StatRow 
          label="Annual Payment Amount" 
          value={`$${results.annualPayment.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}`}
          highlighted={false}
        />
      </div>

      <div className="total-payments-section">
        <StatRow 
          label={`Total of ${results.totalPayments} Payments`}
          value={`$${results.totalOfPayments.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}`}
          highlighted={true}
        />
      </div>
    </div>
  )
}

export default ResultCard