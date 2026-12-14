
import { useState } from 'react'
import {
  Calculator,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react'

import LoanForm from './components/LoanForm'
import EMIResult from './components/EMIResult'
import { calculateEMI } from './utils/calcEMI'

const initialValues = {
  amount: '1000000',
  rate: '8.5',
  tenure: '5',
}

function App() {
  const [values, setValues] = useState(initialValues)

  const amount = Number(values.amount)
  const rate = Number(values.rate)
  const tenure = Number(values.tenure)

  const errors = {}

  if (!values.amount || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Enter an amount greater than zero.'
  } else if (amount > 1000000000) {
    errors.amount = 'Maximum loan amount is ₹100 crore.'
  }

  if (values.rate === '' || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter a rate between 0 and 100%.'
  }

  if (!values.tenure || !Number.isInteger(tenure) || tenure < 1 || tenure > 30) {
    errors.tenure = 'Enter tenure between 1 and 30 years.'
  }

  const isValid = Object.keys(errors).length === 0

  const result = isValid
    ? calculateEMI(amount, rate, tenure * 12)
    : null

  const handleReset = () => {
    setValues(initialValues)
  }

  return (
    <main className="min-h-screen bg-[#f4f7fc] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
            <Calculator size={27} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Smart Financial Planning
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Loan EMI Calculator
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Plan your loan with confidence. Calculate your monthly
            payments, interest and total repayment instantly.
          </p>
        </header>

        {/* Main calculator */}
        <section className="grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50 md:grid-cols-2">

          {/* Input panel */}
          <div className="p-6 sm:p-9">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Loan Details
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Adjust the values below
                </p>
              </div>

              <button
                onClick={handleReset}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            <LoanForm
              values={values}
              onChange={setValues}
              errors={errors}
            />
          </div>

          {/* Results panel */}
          <div className="bg-slate-50/80 p-6 sm:p-9">
            <div className="mb-8">
              <h2 className="text-xl font-bold text-slate-900">
                Your EMI Summary
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Your estimated repayment details
              </p>
            </div>

            <EMIResult result={result} />

            <div className="mt-7 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={19} />
              <p className="text-xs leading-5 text-blue-800">
                This calculation is an estimate based on the reducing
                balance method. Actual loan terms may vary by lender.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-center gap-2 text-xs text-slate-400 sm:flex-row">
          <span>Made for smarter financial decisions</span>
          <ArrowRight size={13} className="hidden sm:block" />
          <span>Loan EMI Calculator</span>
        </footer>
      </div>
    </main>
  )
}

export default App
