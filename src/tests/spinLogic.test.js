// Simple test for spin logic (can be run with vitest)
import { describe, it, expect } from 'vitest'

// Mock the wheel data for testing
const mockWheelData = [
  { id: 1, label: "Test1", color: "#FF0000", probability: 0.5 },
  { id: 2, label: "Test2", color: "#00FF00", probability: 0.5 }
]

// Test winner calculation logic
const calculateWinner = (finalRotation, segmentCount) => {
  const normalizedRotation = ((finalRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
  const segmentAngle = (2 * Math.PI) / segmentCount
  
  // Pointer is at the top (0 radians)
  const pointerAngle = (2 * Math.PI - normalizedRotation) % (2 * Math.PI)
  const segmentIndex = Math.floor(pointerAngle / segmentAngle)
  
  return mockWheelData[segmentIndex] || mockWheelData[0]
}

describe('Spin Logic Tests', () => {
  it('should calculate correct winner for rotation 0', () => {
    const winner = calculateWinner(0, 2)
    expect(winner.label).toBe('Test1')
  })

  it('should calculate correct winner for rotation π', () => {
    const winner = calculateWinner(Math.PI, 2)
    expect(winner.label).toBe('Test2')
  })

  it('should handle full rotations correctly', () => {
    const winner = calculateWinner(2 * Math.PI, 2)
    expect(winner.label).toBe('Test1')
  })

  it('should handle negative rotations', () => {
    const winner = calculateWinner(-Math.PI, 2)
    expect(winner.label).toBe('Test2')
  })
})

// Test LCG (Linear Congruential Generator)
class LCG {
  constructor(seed) {
    this.seed = seed
  }
  
  next() {
    this.seed = (this.seed * 1664525 + 1013904223) % Math.pow(2, 32)
    return this.seed / Math.pow(2, 32)
  }
}

describe('LCG Tests', () => {
  it('should generate consistent sequence with same seed', () => {
    const lcg1 = new LCG(12345)
    const lcg2 = new LCG(12345)
    
    expect(lcg1.next()).toBe(lcg2.next())
    expect(lcg1.next()).toBe(lcg2.next())
  })

  it('should generate different sequences with different seeds', () => {
    const lcg1 = new LCG(12345)
    const lcg2 = new LCG(54321)
    
    expect(lcg1.next()).not.toBe(lcg2.next())
  })

  it('should generate values between 0 and 1', () => {
    const lcg = new LCG(12345)
    
    for (let i = 0; i < 100; i++) {
      const value = lcg.next()
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(1)
    }
  })
})

