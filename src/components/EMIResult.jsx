
import { IndianRupee, TrendingUp, Wallet, PieChart } from 'lucide-react'

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function EMIResult({ result }) {
  if (!result) {
    return (
      <div className="flex min-h-60 items-center justify-center text-center text-sm text-slate-400">
        Enter valid loan details to see your EMI calculation.
      </div>
    )
  }

  const principalPercentage =
    (result.principal / result.totalPayment) * 100

  const interestPercentage = 100 - principalPercentage

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-600 p-6 text-white shadow-lg shadow-blue-200">
        <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-white/10" />

        <div className="relative">
          <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
            <IndianRupee size={17} />
            Monthly EMI
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {formatCurrency(result.emi)}
          </h2>

          <p className="mt-3 text-xs text-blue-100">
            Your estimated monthly repayment
          </p>
        </div>
      </div>
      <div>
        <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-800">
          <PieChart size={17} className="text-blue-600" />
          Payment Breakdown
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-blue-600" />
              <span className="text-sm text-slate-600">Principal Amount</span>
            </div>
            <span className="text-sm font-bold text-slate-900">
              {formatCurrency(result.principal)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="text-sm text-slate-600">Total Interest</span>
            </div>
            <span className="text-sm font-bold text-slate-900">
              {formatCurrency(result.totalInterest)}
            </span>
          </div>
        </div>
        <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="bg-blue-600 transition-all duration-300"
            style={{ width: `${principalPercentage}%` }}
          />
          <div
            className="bg-amber-400 transition-all duration-300"
            style={{ width: `${interestPercentage}%` }}
          />
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Wallet size={17} />
            Total Payment
          </div>

          <span className="text-lg font-bold text-slate-900">
            {formatCurrency(result.totalPayment)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <TrendingUp size={15} />
        Includes principal and interest over the full tenure.
      </div>
    </div>
  )
}

export default EMIResult
