
import { IndianRupee, Percent, CalendarDays } from 'lucide-react'

function LoanForm({ values, onChange, errors }) {
  const update = (field, value) => {
    onChange({ ...values, [field]: value })
  }

  const fields = [
    {
      key: 'amount',
      label: 'Loan Amount',
      icon: IndianRupee,
      min: 10000,
      max: 10000000,
      step: 10000,
      suffix: '',
    },
    {
      key: 'rate',
      label: 'Interest Rate',
      icon: Percent,
      min: 0,
      max: 20,
      step: 0.1,
      suffix: '%',
    },
    {
      key: 'tenure',
      label: 'Loan Tenure',
      icon: CalendarDays,
      min: 1,
      max: 30,
      step: 1,
      suffix: 'Years',
    },
  ]

  return (
    <div className="space-y-7">
      {fields.map(({ key, label, icon: Icon, min, max, step, suffix }) => (
        <div key={key}>
          <div className="mb-3 flex items-center justify-between">
            <label htmlFor={key} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon size={17} />
              </span>
              {label}
            </label>
          </div>

          <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
            <input
              id={key}
              type="number"
              min={min}
              max={max}
              step={step}
              value={values[key]}
              onChange={(e) => update(key, e.target.value)}
              className="w-full py-3.5 text-lg font-semibold text-slate-900 outline-none"
            />
            {suffix && (
              <span className="ml-2 text-sm font-medium text-slate-400">
                {suffix}
              </span>
            )}
          </div>

          {errors[key] && (
            <p className="mt-2 text-xs font-medium text-red-500">
              {errors[key]}
            </p>
          )}

          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={Math.min(max, Math.max(min, Number(values[key]) || min))}
            onChange={(e) => update(key, e.target.value)}
            className="mt-4 w-full cursor-pointer accent-blue-600"
          />

          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>{key === 'amount' ? '₹10,000' : min + (suffix === '%' ? '%' : '')}</span>
            <span>{key === 'amount' ? '₹1 Crore' : max + (suffix === '%' ? '%' : suffix === 'Years' ? ' Years' : '')}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default LoanForm
