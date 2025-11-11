'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'mortgage' | 'rental'>('mortgage')

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 uppercase">
              Real Estate Tools
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Use our calculators to help you make informed real estate decisions
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-slate-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('mortgage')}
                className={`px-6 py-3 font-semibold transition-all duration-300 ${
                  activeTab === 'mortgage'
                    ? 'bg-white text-teal-600 shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Mortgage Calculator
              </button>
              <button
                onClick={() => setActiveTab('rental')}
                className={`px-6 py-3 font-semibold transition-all duration-300 ${
                  activeTab === 'rental'
                    ? 'bg-white text-teal-600 shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Rental Calculator
              </button>
            </div>
          </div>

          {/* Calculator Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === 'mortgage' ? (
              <MortgageCalculator />
            ) : (
              <RentalCalculator />
            )}
          </div>

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState('450000')
  const [downPayment, setDownPayment] = useState('90000')
  const [interestRate, setInterestRate] = useState('6.5')
  const [loanTerm, setLoanTerm] = useState('30')
  const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null)
  const [totalInterest, setTotalInterest] = useState<number | null>(null)
  const [totalPayment, setTotalPayment] = useState<number | null>(null)

  const calculateMortgage = () => {
    const price = parseFloat(homePrice) || 0
    const down = parseFloat(downPayment) || 0
    const rate = parseFloat(interestRate) || 0
    const term = parseFloat(loanTerm) || 30

    const loanAmount = price - down
    const monthlyRate = rate / 100 / 12
    const numPayments = term * 12

    if (loanAmount > 0 && monthlyRate > 0 && numPayments > 0) {
      const payment =
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)

      const total = payment * numPayments
      const interest = total - loanAmount

      setMonthlyPayment(payment)
      setTotalInterest(interest)
      setTotalPayment(total)
    } else {
      setMonthlyPayment(null)
      setTotalInterest(null)
      setTotalPayment(null)
    }
  }

  // Calculate on mount and when values change
  useEffect(() => {
    const price = parseFloat(homePrice) || 0
    const down = parseFloat(downPayment) || 0
    const rate = parseFloat(interestRate) || 0
    const term = parseFloat(loanTerm) || 30

    const loanAmount = price - down
    const monthlyRate = rate / 100 / 12
    const numPayments = term * 12

    if (loanAmount > 0 && monthlyRate > 0 && numPayments > 0) {
      const payment =
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)

      const total = payment * numPayments
      const interest = total - loanAmount

      setMonthlyPayment(payment)
      setTotalInterest(interest)
      setTotalPayment(total)
    } else {
      setMonthlyPayment(null)
      setTotalInterest(null)
      setTotalPayment(null)
    }
  }, [homePrice, downPayment, interestRate, loanTerm])

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    calculateMortgage()
  }

  return (
    <div className="bg-white border border-slate-200 shadow-lg p-8 rounded-lg">
      <h2 className="text-3xl font-bold text-slate-900 mb-6 uppercase">Mortgage Calculator</h2>
      
      <form onSubmit={handleCalculate} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="homePrice" className="block text-sm font-semibold text-slate-700 mb-2">
              Home Price ($)
            </label>
            <input
              type="number"
              id="homePrice"
              value={homePrice}
              onChange={(e) => setHomePrice(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
              placeholder="500000"
              required
            />
          </div>

          <div>
            <label htmlFor="downPayment" className="block text-sm font-semibold text-slate-700 mb-2">
              Down Payment ($)
            </label>
            <input
              type="number"
              id="downPayment"
              value={downPayment}
              onChange={(e) => setDownPayment(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
              placeholder="100000"
              required
            />
          </div>

          <div>
            <label htmlFor="interestRate" className="block text-sm font-semibold text-slate-700 mb-2">
              Interest Rate (%)
            </label>
            <input
              type="number"
              id="interestRate"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              step="0.01"
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
              placeholder="6.5"
              required
            />
          </div>

          <div>
            <label htmlFor="loanTerm" className="block text-sm font-semibold text-slate-700 mb-2">
              Loan Term (Years)
            </label>
            <select
              id="loanTerm"
              value={loanTerm}
              onChange={(e) => setLoanTerm(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
            >
              <option value="15">15 years</option>
              <option value="20">20 years</option>
              <option value="30">30 years</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold hover:from-teal-700 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
        >
          Calculate Mortgage
        </button>
      </form>

      {/* Results */}
      {monthlyPayment !== null && (
        <div className="mt-8 p-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg">
          <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase">Payment Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Monthly Payment</p>
              <p className="text-2xl font-bold text-slate-900">
                ${monthlyPayment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Interest</p>
              <p className="text-2xl font-bold text-slate-900">
                ${totalInterest?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Payment</p>
              <p className="text-2xl font-bold text-slate-900">
                ${totalPayment?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function RentalCalculator() {
  const [monthlyRent, setMonthlyRent] = useState('2000')
  const [annualRent, setAnnualRent] = useState<number | null>(null)
  const [propertyPrice, setPropertyPrice] = useState('300000')
  const [roi, setRoi] = useState<number | null>(null)
  const [rentToPriceRatio, setRentToPriceRatio] = useState<number | null>(null)
  const [expenses, setExpenses] = useState('500')
  const [netIncome, setNetIncome] = useState<number | null>(null)
  const [capRate, setCapRate] = useState<number | null>(null)

  const calculateRental = () => {
    const rent = parseFloat(monthlyRent) || 0
    const price = parseFloat(propertyPrice) || 0
    const monthlyExpenses = parseFloat(expenses) || 0

    if (rent > 0) {
      const annual = rent * 12
      setAnnualRent(annual)

      if (price > 0) {
        const ratio = (annual / price) * 100
        setRentToPriceRatio(ratio)

        const returnOnInvestment = ((annual - monthlyExpenses * 12) / price) * 100
        setRoi(returnOnInvestment)

        const net = annual - monthlyExpenses * 12
        setNetIncome(net)

        const cap = (net / price) * 100
        setCapRate(cap)
      } else {
        setRentToPriceRatio(null)
        setRoi(null)
        setNetIncome(null)
        setCapRate(null)
      }
    } else {
      setAnnualRent(null)
      setRentToPriceRatio(null)
      setRoi(null)
      setNetIncome(null)
      setCapRate(null)
    }
  }

  // Calculate on mount and when values change
  useEffect(() => {
    const rent = parseFloat(monthlyRent) || 0
    const price = parseFloat(propertyPrice) || 0
    const monthlyExpenses = parseFloat(expenses) || 0

    if (rent > 0) {
      const annual = rent * 12
      setAnnualRent(annual)

      if (price > 0) {
        const ratio = (annual / price) * 100
        setRentToPriceRatio(ratio)

        const returnOnInvestment = ((annual - monthlyExpenses * 12) / price) * 100
        setRoi(returnOnInvestment)

        const net = annual - monthlyExpenses * 12
        setNetIncome(net)

        const cap = (net / price) * 100
        setCapRate(cap)
      } else {
        setRentToPriceRatio(null)
        setRoi(null)
        setNetIncome(null)
        setCapRate(null)
      }
    } else {
      setAnnualRent(null)
      setRentToPriceRatio(null)
      setRoi(null)
      setNetIncome(null)
      setCapRate(null)
    }
  }, [monthlyRent, propertyPrice, expenses])

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    calculateRental()
  }

  return (
    <div className="bg-white border border-slate-200 shadow-lg p-8 rounded-lg">
      <h2 className="text-3xl font-bold text-slate-900 mb-6 uppercase">Rental Calculator</h2>
      
      <form onSubmit={handleCalculate} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="monthlyRent" className="block text-sm font-semibold text-slate-700 mb-2">
              Monthly Rent ($)
            </label>
            <input
              type="number"
              id="monthlyRent"
              value={monthlyRent}
              onChange={(e) => setMonthlyRent(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
              placeholder="2000"
              required
            />
          </div>

          <div>
            <label htmlFor="propertyPrice" className="block text-sm font-semibold text-slate-700 mb-2">
              Property Price ($)
            </label>
            <input
              type="number"
              id="propertyPrice"
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
              placeholder="300000"
            />
          </div>

          <div>
            <label htmlFor="expenses" className="block text-sm font-semibold text-slate-700 mb-2">
              Monthly Expenses ($)
            </label>
            <input
              type="number"
              id="expenses"
              value={expenses}
              onChange={(e) => setExpenses(e.target.value)}
              className="w-full px-4 py-3 border-2 border-slate-200 focus:border-teal-500 focus:outline-none"
              placeholder="500"
            />
            <p className="text-xs text-slate-500 mt-1">Include property taxes, insurance, maintenance, etc.</p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold hover:from-teal-700 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
        >
          Calculate Rental Metrics
        </button>
      </form>

      {/* Results */}
      {annualRent !== null && (
        <div className="mt-8 p-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg">
          <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase">Rental Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-600 mb-1">Annual Rental Income</p>
              <p className="text-2xl font-bold text-slate-900">
                ${annualRent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            {netIncome !== null && (
              <div>
                <p className="text-sm text-slate-600 mb-1">Net Annual Income</p>
                <p className="text-2xl font-bold text-slate-900">
                  ${netIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            )}
            {rentToPriceRatio !== null && (
              <div>
                <p className="text-sm text-slate-600 mb-1">Rent to Price Ratio</p>
                <p className="text-2xl font-bold text-slate-900">
                  {rentToPriceRatio.toFixed(2)}%
                </p>
              </div>
            )}
            {capRate !== null && (
              <div>
                <p className="text-sm text-slate-600 mb-1">Cap Rate</p>
                <p className="text-2xl font-bold text-slate-900">
                  {capRate.toFixed(2)}%
                </p>
              </div>
            )}
            {roi !== null && (
              <div>
                <p className="text-sm text-slate-600 mb-1">ROI (Return on Investment)</p>
                <p className="text-2xl font-bold text-slate-900">
                  {roi.toFixed(2)}%
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

