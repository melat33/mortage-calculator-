import React, { useState } from 'react'
import MortgageForm from './components/MortgageForm'
import ResultCard from './components/ResultCard'
import useMortgageCalc from './hooks/useMortgageCalc'
import './App.css'

function App() {
  const [inputs, setInputs] = useState({
    homePrice: 40000,
    downPayment: 10000,
    loanTerm: 30,
    interestRate: 6.7,
    startDate: '2023-05-01'
  })

  const [showResults, setShowResults] = useState(false)
  
  // Calculate results only when calculate button is clicked
  const results = useMortgageCalc(inputs)

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCalculate = () => {
    setShowResults(true)
  }

  return (
    <div className="app">
      <div className="mortgage-container">
        <h1 className="title">Mortgage Calculator</h1>
        
        <div className="two-column-layout">
          {/* Left Column - Form */}
          <div className="form-column">
            <MortgageForm 
              inputs={inputs}
              onInputChange={handleInputChange}
              onCalculate={handleCalculate}
            />
          </div>
          
          {/* Right Column - Results */}
          <div className="results-column">
            {showResults ? (
              <ResultCard results={results} />
            ) : (
              <div className="empty-results">
                <p>Enter your mortgage details and click "Calculate"</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App