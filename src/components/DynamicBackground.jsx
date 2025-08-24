import React, { useMemo, useRef, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useResponsive } from '../hooks/useResponsive'

const DynamicBackground = ({ seed }) => {
  const groupRef = useRef()
  const { deviceType, screenSize } = useResponsive()

  // Memoize responsive values to avoid recalculation
  const responsiveValues = useMemo(() => {
    const dimensions = {
      mobile: { x: 20, y: 20, z: 15, depth: 20 },
      tablet: { x: 30, y: 30, z: 20, depth: 25 },
      desktop: { x: 40, y: 40, z: 20, depth: 30 }
    }
    
    const bgDimensions = {
      mobile: { width: 50, height: 50, depth: 25 },
      tablet: { width: 70, height: 70, depth: 35 },
      desktop: { width: 100, height: 100, depth: 50 }
    }
    
    return {
      dimensions: dimensions[deviceType] || dimensions.desktop,
      bgDimensions: bgDimensions[deviceType] || bgDimensions.desktop
    }
  }, [deviceType])

  const theme = useMemo(() => {
    const themes = [
      {
        name: 'Ocean Waves',
        colors: ['#1e3a8a', '#3b82f6', '#06b6d4', '#0891b2'],
        particleCount: { mobile: 40, tablet: 70, desktop: 100 },
        speed: { mobile: 0.3, tablet: 0.4, desktop: 0.5 },
        bgColor: '#0c4a6e'
      },
      {
        name: 'Sunset Glow',
        colors: ['#dc2626', '#ea580c', '#f59e0b', '#fbbf24'],
        particleCount: { mobile: 35, tablet: 60, desktop: 90 },
        speed: { mobile: 0.2, tablet: 0.25, desktop: 0.3 },
        bgColor: '#7c2d12'
      },
      {
        name: 'Forest Mist',
        colors: ['#166534', '#16a34a', '#22c55e', '#4ade80'],
        particleCount: { mobile: 8, tablet: 12, desktop: 10 },
        speed: { mobile: 0.25, tablet: 0.35, desktop: 0.4 },
        bgColor: '#14532d'
      },
      {
        name: 'Aurora Borealis',
        colors: ['#7c3aed', '#8b5cf6', '#a855f7', '#c084fc'],
        particleCount: { mobile: 40, tablet: 70, desktop: 100 },
        speed: { mobile: 0.4, tablet: 0.5, desktop: 0.6 },
        bgColor: '#581c87'
      },
      {
        name: 'Desert Heat',
        colors: ['#92400e', '#b45309', '#d97706', '#f59e0b'],
        particleCount: { mobile: 20, tablet: 35, desktop: 50 },
        speed: { mobile: 0.15, tablet: 0.18, desktop: 0.2 },
        bgColor: '#451a03'
      },
      {
        name: 'Arctic Ice',
        colors: ['#0f766e', '#14b8a6', '#2dd4bf', '#5eead4'],
        particleCount: { mobile: 60, tablet: 110, desktop: 160 },
        speed: { mobile: 0.25, tablet: 0.3, desktop: 0.35 },
        bgColor: '#134e4a'
      },
      {
        name: 'Cherry Blossom',
        colors: ['#be185d', '#ec4899', '#f472b6', '#f9a8d4'],
        particleCount: { mobile: 30, tablet: 50, desktop: 70 },
        speed: { mobile: 0.3, tablet: 0.4, desktop: 0.45 },
        bgColor: '#831843'
      },
      {
        name: 'Golden Hour',
        colors: ['#f59e0b', '#fbbf24', '#fde047', '#fef3c7'],
        particleCount: { mobile: 55, tablet: 95, desktop: 140 },
        speed: { mobile: 0.18, tablet: 0.22, desktop: 0.25 },
        bgColor: '#92400e'
      }
    ]

    const themeIndex = Math.abs(seed) % themes.length
    return themes[themeIndex]
  }, [seed])

  // Get responsive values based on device type
  const getResponsiveValue = useCallback((value) => {
    if (typeof value === 'object') {
      return value[deviceType] || value.desktop
    }
    return value
  }, [deviceType])

  // Create floating spheres with responsive settings
  const particles = useMemo(() => {
    const particleCount = getResponsiveValue(theme.particleCount)
    const baseSpeed = getResponsiveValue(theme.speed)
    const dims = responsiveValues.dimensions
    
    const arr = []
    for (let i = 0; i < particleCount; i++) {
      arr.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * dims.x,
          (Math.random() - 0.5) * dims.y,
          (Math.random() - 0.5) * dims.z - dims.depth
        ),
        color: new THREE.Color(
          theme.colors[Math.floor(Math.random() * theme.colors.length)]
        ),
        size: Math.random() * getResponsiveValue({ mobile: 0.3, tablet: 0.35, desktop: 0.4 }) + 
               getResponsiveValue({ mobile: 0.08, tablet: 0.09, desktop: 0.1 }),
        speed: Math.random() * baseSpeed + getResponsiveValue({ mobile: 0.15, tablet: 0.18, desktop: 0.2 }),
      })
    }
    return arr
  }, [theme, deviceType, getResponsiveValue, responsiveValues.dimensions])

  // Optimized animation frame
  useFrame((state) => {
    if (!groupRef.current) return
    
    const time = state.clock.elapsedTime
    const speedMultiplier = getResponsiveValue({ mobile: 0.7, tablet: 0.85, desktop: 1 })
    
    groupRef.current.children.forEach((child, i) => {
      if (i < particles.length) {
        const p = particles[i]
        child.position.y = p.position.y + Math.sin(time * p.speed * speedMultiplier + i) * 
                           getResponsiveValue({ mobile: 0.3, tablet: 0.4, desktop: 0.5 })
        child.position.x = p.position.x + Math.cos(time * p.speed * speedMultiplier + i) * 
                           getResponsiveValue({ mobile: 0.15, tablet: 0.18, desktop: 0.2 })
      }
    })
  })

  return (
    <group>
      {/* Background color plane */}
      <mesh position={[0, 0, -responsiveValues.bgDimensions.depth]}>
        <planeGeometry args={[responsiveValues.bgDimensions.width, responsiveValues.bgDimensions.height]} />
        <meshBasicMaterial color={theme.bgColor} transparent opacity={0.9} />
      </mesh>

      {/* Floating spheres */}
      <group ref={groupRef}>
        {particles.map((p, i) => (
          <mesh key={i} position={p.position}>
            <sphereGeometry args={[p.size, 
              getResponsiveValue({ mobile: 8, tablet: 12, desktop: 16 }), 
              getResponsiveValue({ mobile: 8, tablet: 12, desktop: 16 })
            ]} />
            <meshStandardMaterial 
              color={p.color} 
              emissive={p.color} 
              emissiveIntensity={getResponsiveValue({ mobile: 0.5, tablet: 0.55, desktop: 0.6 })} 
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export default DynamicBackground
