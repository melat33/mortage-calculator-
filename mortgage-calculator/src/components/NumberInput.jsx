import React from 'react'
import './NumberInput.css'

function NumberInput({ label, value, onChange, prefix = '', suffix = '', step = 1000, min = 0, max = Infinity, decimal = 2 }) {
  
  const formatValue = (val) => {
    if (decimal === 0) {
      return Math.round(val).toLocaleString()
    }
    return val.toLocaleString(undefined, {
      minimumFractionDigits: decimal,
      maximumFractionDigits: decimal
    })
  }

  const handleChange = (e) => {
    let rawValue = e.target.value.replace(/[^0-9.-]/g, '')
    let numValue = parseFloat(rawValue)
    
    if (isNaN(numValue)) {
      numValue = 0
    }
    
    // Apply min/max constraints
    numValue = Math.max(min, Math.min(max, numValue))
    
    onChange(numValue)
  }

  const increment = () => {
    let newValue = value + step
    newValue = Math.min(max, newValue)
    onChange(newValue)
  }

  const decrement = () => {
    let newValue = value - step
    newValue = Math.max(min, newValue)
    onChange(newValue)
  }

  return (
    <div className="number-input-group">
      <label className="number-input-label">{label}</label>
      <div className="number-input-wrapper">
        {prefix && <span className="input-prefix">{prefix}</span>}
        <input
          type="text"
          className="number-input"
          value={`${prefix ? '' : ''}${formatValue(value)}${suffix ? ' ' + suffix : ''}`}
          onChange={handleChange}
          inputMode="decimal"
        />
        <div className="number-input-buttons">
          <button type="button" className="increment-btn" onClick={increment}>▲</button>
          <button type="button" className="decrement-btn" onClick={decrement}>▼</button>
        </div>
      </div>
      {suffix && <span className="input-suffix">{suffix}</span>}
    </div>
  )
}

export default NumberInput