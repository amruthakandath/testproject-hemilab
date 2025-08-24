import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const Fireworks = ({ seed }) => {
  const fireworksRef = useRef()
  
  const fireworks = useMemo(() => {
    const themes = [
      ['#1e3a8a', '#3b82f6', '#06b6d4', '#0891b2', '#0ea5e9', '#38bdf8'], // Ocean
      ['#dc2626', '#ea580c', '#f59e0b', '#fbbf24', '#fde047', '#fef3c7'], // Sunset
      ['#166534', '#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0'], // Forest
      ['#7c3aed', '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe', '#e9d5ff'], // Aurora
      ['#92400e', '#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fde047'], // Desert
      ['#0f766e', '#14b8a6', '#2dd4bf', '#5eead4', '#99f6e4', '#ccfbf1'], // Arctic
      ['#be185d', '#ec4899', '#f472b6', '#f9a8d4', '#fbcfe8', '#fdf2f8'], // Cherry
      ['#f59e0b', '#fbbf24', '#fde047', '#fef3c7', '#fefce8', '#fffbeb']  // Golden
    ]
    
    const themeIndex = Math.abs(seed) % themes.length
    const colors = themes[themeIndex]
    
    const positions = [
      [-10, 15, -20], [10, 18, -25], [-8, 20, -30], [8, 16, -22],
      [-12, 17, -28], [12, 19, -26], [-6, 21, -24], [6, 14, -27]
    ]
    
    return positions.map((pos, index) => ({
      position: pos,
      color: colors[index % colors.length],
      particles: 50 + Math.random() * 50,
      speed: 2 + Math.random() * 3,
      size: 0.05 + Math.random() * 0.05,
      interval: 3 + Math.random() * 4,
      offset: Math.random() * Math.PI * 2
    }))
  }, [seed])

  const particleSystems = useMemo(() => {
    return fireworks.map((firework, index) => {
      const particles = new Float32Array(firework.particles * 3)
      const velocities = new Float32Array(firework.particles * 3)
      const colors = new Float32Array(firework.particles * 3)
      const sizes = new Float32Array(firework.particles)
      const lifetimes = new Float32Array(firework.particles)
      
      for (let i = 0; i < firework.particles; i++) {
        // Initial positions (all at firework center)
        particles[i * 3] = 0
        particles[i * 3 + 1] = 0
        particles[i * 3 + 2] = 0
        
        // Random velocities in all directions
        const angle = Math.random() * Math.PI * 2
        const elevation = Math.random() * Math.PI
        const speed = firework.speed * (0.5 + Math.random() * 0.5)
        
        velocities[i * 3] = Math.sin(elevation) * Math.cos(angle) * speed
        velocities[i * 3 + 1] = Math.cos(elevation) * speed
        velocities[i * 3 + 2] = Math.sin(elevation) * Math.sin(angle) * speed
        
        // Colors with slight variations
        const color = new THREE.Color(firework.color)
        color.offsetHSL(0, 0, (Math.random() - 0.5) * 0.3)
        colors[i * 3] = color.r
        colors[i * 3 + 1] = color.g
        colors[i * 3 + 2] = color.b
        
        sizes[i] = firework.size * (0.5 + Math.random() * 0.5)
        lifetimes[i] = 1.0
      }
      
      return {
        particles,
        velocities,
        colors,
        sizes,
        lifetimes,
        firework,
        lastExplosion: 0,
        active: false
      }
    })
  }, [fireworks])

  useFrame((state) => {
    if (fireworksRef.current) {
      const time = state.clock.elapsedTime
      
      particleSystems.forEach((system, index) => {
        const firework = system.firework
        
        // Check if it's time for a new explosion
        if (time - system.lastExplosion > firework.interval) {
          system.lastExplosion = time
          system.active = true
          
          // Reset particles to center
          for (let i = 0; i < firework.particles; i++) {
            system.particles[i * 3] = 0
            system.particles[i * 3 + 1] = 0
            system.particles[i * 3 + 2] = 0
            system.lifetimes[i] = 1.0
          }
        }
        
        if (system.active) {
          let allDead = true
          
          for (let i = 0; i < firework.particles; i++) {
            if (system.lifetimes[i] > 0) {
              // Update particle positions
              system.particles[i * 3] += system.velocities[i * 3] * 0.016
              system.particles[i * 3 + 1] += system.velocities[i * 3 + 1] * 0.016
              system.particles[i * 3 + 2] += system.velocities[i * 3 + 2] * 0.016
              
              // Add gravity
              system.velocities[i * 3 + 1] -= 0.01
              
              // Decrease lifetime
              system.lifetimes[i] -= 0.016
              
              if (system.lifetimes[i] > 0) {
                allDead = false
              }
            }
          }
          
          if (allDead) {
            system.active = false
          }
        }
      })
    }
  })

  return (
    <group ref={fireworksRef}>
      {particleSystems.map((system, index) => (
        <group key={index} position={system.firework.position}>
          <points>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={system.firework.particles}
                array={system.particles}
                itemSize={3}
                onUpdate={(self) => {
                  self.needsUpdate = true
                }}
              />
              <bufferAttribute
                attach="attributes-color"
                count={system.firework.particles}
                array={system.colors}
                itemSize={3}
                onUpdate={(self) => {
                  self.needsUpdate = true
                }}
              />
              <bufferAttribute
                attach="attributes-size"
                count={system.firework.particles}
                array={system.sizes}
                itemSize={1}
                onUpdate={(self) => {
                  self.needsUpdate = true
                }}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.1}
              vertexColors={true}
              transparent={true}
              opacity={0.8}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </points>
        </group>
      ))}
    </group>
  )
}

export default Fireworks
