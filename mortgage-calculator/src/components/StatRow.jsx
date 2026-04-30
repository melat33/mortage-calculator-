import React from 'react'
import './StatRow.css'

function StatRow({ label, value, highlighted = false }) {
  return (
    <div className={`stat-row ${highlighted ? 'highlighted' : ''}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  )
}

export default StatRow