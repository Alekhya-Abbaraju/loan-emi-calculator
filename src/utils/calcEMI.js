
export function calculateEMI(principal, annualRate, tenureMonths) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isInteger(tenureMonths) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureMonths <= 0
  ) {
    return null
  }
  const monthlyRate = annualRate / (12 * 100)
  let emi
  if (monthlyRate === 0) {
    emi = principal / tenureMonths
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths)
    emi =
      (principal * monthlyRate * factor) /
      (factor - 1)
  }
  const totalPayment = emi * tenureMonths
  const totalInterest = totalPayment - principal

  return {
    principal,
    emi,
    totalInterest,
    totalPayment,
  }
}
