
import { describe, it, expect } from 'vitest'
import { calculateEMI } from './calcEMI'

describe('calculateEMI', () => {
  it('calculates EMI for a standard loan', () => {
    const result = calculateEMI(1000000, 8.5, 60)

    expect(result.emi).toBeCloseTo(20516.65, 0)
    expect(result.principal).toBe(1000000)
  })

  it('handles zero interest rate', () => {
    const result = calculateEMI(120000, 0, 12)

    expect(result.emi).toBe(10000)
    expect(result.totalInterest).toBe(0)
    expect(result.totalPayment).toBe(120000)
  })

  it('calculates total interest correctly', () => {
    const result = calculateEMI(1000000, 8.5, 60)

    expect(result.totalInterest).toBeGreaterThan(0)
    expect(result.totalPayment).toBeCloseTo(
      result.principal + result.totalInterest,
      8
    )
  })

  it('rejects zero principal', () => {
    expect(calculateEMI(0, 8.5, 60)).toBeNull()
  })

  it('rejects negative interest rate', () => {
    expect(calculateEMI(100000, -5, 12)).toBeNull()
  })

  it('rejects invalid tenure', () => {
    expect(calculateEMI(100000, 8.5, 0)).toBeNull()
  })
})
