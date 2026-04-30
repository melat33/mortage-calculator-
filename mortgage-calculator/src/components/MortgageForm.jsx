import React from 'react'
import NumberInput from './NumberInput'
import DatePicker from './DatePicker'
import './MortgageForm.css'

function MortgageForm({ inputs, onInputChange, onCalculate }) {
  const loanTerms = [15, 20, 30]

  const handleSubmit = (e) => {
    e.preventDefault()
    onCalculate()
  }

  return (
    <form onSubmit={handleSubmit} className="mortgage-form">
      <NumberInput
        label="Home price"
        value={inputs.homePrice}
        onChange={(value) => onInputChange('homePrice', value)}
        prefix="$"
        step={1000}
        min={0}
      />

      <NumberInput
        label="Down Payment"
        value={inputs.downPayment}
        onChange={(value) => onInputChange('downPayment', value)}
        prefix="$"
        step={1000}
        min={0}
      />

      <div className="form-group">
        <label className="form-label">Loan Term</label>
        <select 
          className="form-select"
          value={inputs.loanTerm}
          onChange={(e) => onInputChange('loanTerm', Number(e.target.value))}
        >
          {loanTerms.map(term => (
            <option key={term} value={term}>{term} Years</option>
          ))}
        </select>
      </div>

      <NumberInput
        label="Interest Rate"
        value={inputs.interestRate}
        onChange={(value) => onInputChange('interestRate', value)}
        suffix="%"
        step={0.1}
        min={0}
        max={30}
        decimal={1}
      />

      <DatePicker
        label="Start Date"
        value={inputs.startDate}
        onChange={(value) => onInputChange('startDate', value)}
      />

      <button type="submit" className="calculate-button">
        Calculate
      </button>
    </form>
  )
}

export default MortgageForm