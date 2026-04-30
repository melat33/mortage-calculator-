import React, { useState, useEffect } from 'react'
import './DatePicker.css'

function DatePicker({ label, value, onChange }) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  
  const currentDate = value ? new Date(value) : new Date()
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth())
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())

  // Generate years (current year - 30 to current year + 30)
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 61 }, (_, i) => currentYear - 30 + i)

  useEffect(() => {
    const newDate = new Date(selectedYear, selectedMonth, 1)
    onChange(newDate.toISOString().split('T')[0])
  }, [selectedMonth, selectedYear, onChange])

  const getMonthYearString = () => {
    return `${months[selectedMonth]} ${selectedYear}`
  }

  return (
    <div className="date-picker-group">
      <label className="date-picker-label">{label}</label>
      <div className="date-picker-wrapper">
        <div className="date-display">
          {getMonthYearString()}
        </div>
        <div className="date-selectors">
          <select 
            className="month-select"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
          >
            {months.map((month, index) => (
              <option key={index} value={index}>{month}</option>
            ))}
          </select>
          <select 
            className="year-select"
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default DatePicker