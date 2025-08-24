import { useState, useRef, useCallback } from 'react'
import { wheelData } from '../data/wheelData'

// Linear Congruential Generator for seeded randomness
class LCG {
  constructor(seed) {
    this.seed = seed
  }
  
  next() {
    this.seed = (this.seed * 1664525 + 1013904223) % Math.pow(2, 32)
    return this.seed / Math.pow(2, 32)
  }
}

export const useSpinLogic = (seed) => {
  const [currentRotation, setCurrentRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const animationRef = useRef()
  const lcgRef = useRef(new LCG(seed))
  const onSpinCompleteRef = useRef(null)
  
  // Update LCG when seed changes
  if (lcgRef.current.seed !== seed) {
    lcgRef.current = new LCG(seed)
  }

  const calculateWinner = useCallback((finalRotation) => {
    const normalizedRotation = ((finalRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
    const segmentCount = wheelData.length
    const segmentAngle = (2 * Math.PI) / segmentCount
    
    // Pointer is at the top (0 radians), so we need to find which segment it points to
    // We subtract the rotation since the wheel rotates, not the pointer
    const pointerAngle = (2 * Math.PI - normalizedRotation) % (2 * Math.PI)
    const segmentIndex = Math.floor(pointerAngle / segmentAngle)
    
    return wheelData[segmentIndex] || wheelData[0]
  }, [])

  const spin = useCallback(() => {
    if (isSpinning) return null
    
    setIsSpinning(true)
    
    // Generate random spin parameters using seeded randomness
    const lcg = lcgRef.current
    const baseSpeed = 15 + lcg.next() * 10 // 15-25 rad/s
    const duration = 3 + lcg.next() * 2 // 3-5 seconds
    const targetRotation = currentRotation + (Math.PI * 2 * (5 + lcg.next() * 5)) // 5-10 full rotations
    
    const startTime = performance.now()
    const startRotation = currentRotation
    
    const animate = (currentTime) => {
      const elapsed = (currentTime - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing function: ease-out with friction
      const easeOut = 1 - Math.pow(1 - progress, 3)
      
      // Apply friction as the spin progresses
      const friction = 1 - (progress * 0.8)
      
      // Calculate new rotation
      const newRotation = startRotation + (targetRotation - startRotation) * easeOut
      setCurrentRotation(newRotation)
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        // Spin finished
        setIsSpinning(false)
        const winner = calculateWinner(newRotation)
        // Call the callback with the winner
        if (onSpinCompleteRef.current) {
          onSpinCompleteRef.current(winner)
        }
      }
    }
    
    animationRef.current = requestAnimationFrame(animate)
    return null
  }, [currentRotation, isSpinning, calculateWinner])

  // Set callback for when spin completes
  const setSpinCompleteCallback = useCallback((callback) => {
    onSpinCompleteRef.current = callback
  }, [])

  // Cleanup animation on unmount
  const cleanup = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return {
    spin,
    currentRotation,
    isSpinning,
    setSpinCompleteCallback,
    cleanup
  }
}
