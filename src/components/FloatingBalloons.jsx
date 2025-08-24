import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const FloatingBalloons = ({ seed }) => {
  const balloonsRef = useRef()

  const balloons = useMemo(() => {
    const themes = [
      ['#FF69B4', '#87CEEB', '#98FB98', '#F0E68C', '#DDA0DD', '#FFA07A', '#FFD700', '#00CED1'], // Ocean
      ['#FF6B6B', '#FF8E53', '#FFB347', '#FFD93D', '#FFE66D', '#FFA07A', '#FFB6C1', '#FFC0CB'], // Sunset
      ['#228B22', '#32CD32', '#90EE90', '#98FB98', '#00FF7F', '#00FA9A', '#7CFC00', '#ADFF2F'], // Forest
      ['#9370DB', '#8A2BE2', '#9400D3', '#9932CC', '#BA55D3', '#DDA0DD', '#E6E6FA', '#F0E6FF'], // Aurora
      ['#D2691E', '#CD853F', '#DEB887', '#F4A460', '#D2B48C', '#BC8F8F', '#F5DEB3', '#DEB887'], // Desert
      ['#20B2AA', '#48D1CC', '#40E0D0', '#7FFFD4', '#66CDAA', '#98FB98', '#90EE90', '#87CEEB'], // Arctic
      ['#FF1493', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FFE4E1', '#FFF0F5', '#FFE4F3', '#FFE6F2'], // Cherry
      ['#FFD700', '#FFA500', '#FF8C00', '#FF7F50', '#FF6347', '#FF4500', '#FFA07A', '#FFB6C1']  // Golden
    ]
    
    const themeIndex = Math.abs(seed) % themes.length
    const colors = themes[themeIndex]
    
    const positions = [
      [-8, 4, -5], [8, 6, -3], [-6, 8, -4], [6, 5, -6],
      [-4, 7, -2], [4, 9, -5], [-7, 5, -3], [7, 7, -4]
    ]
    
    return positions.map((pos, index) => ({
      position: pos,
      color: colors[index % colors.length],
      size: 0.8 + Math.random() * 0.4,
      speed: 0.5 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2
    }))
  }, [seed])

  const stringGeometry = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.1, -0.5, 0),
      new THREE.Vector3(-0.1, -1, 0),
      new THREE.Vector3(0, -1.5, 0)
    )
    return new THREE.TubeGeometry(curve, 8, 0.02, 8, false)
  }, [])

  useFrame((state) => {
    if (balloonsRef.current) {
      balloonsRef.current.children.forEach((balloon, index) => {
        const balloonData = balloons[index]
        const time = state.clock.elapsedTime

        // Floating animation
        balloon.position.y = balloonData.position[1] + Math.sin(time * balloonData.speed + balloonData.offset) * 0.3
        
        // Gentle swaying
        balloon.rotation.z = Math.sin(time * 0.5 + balloonData.offset) * 0.1
        balloon.rotation.x = Math.sin(time * 0.3 + balloonData.offset) * 0.05
      })
    }
  })

  return (
    <group ref={balloonsRef}>
      {balloons.map((balloon, index) => (
        <group key={index} position={balloon.position}>
          {/* Balloon (Sphere) */}
          <mesh scale={[balloon.size, balloon.size * 1.3, balloon.size]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial 
              color={balloon.color}
              metalness={0.1}
              roughness={0.8}
              transparent={true}
              opacity={0.9}
            />
          </mesh>

          {/* Balloon string */}
          <mesh position={[0, -balloon.size * 1.3, 0]}>
            <primitive object={stringGeometry} />
            <meshStandardMaterial 
              color="#8B4513"
              metalness={0.1}
              roughness={0.9}
            />
          </mesh>

          {/* Balloon highlight */}
          <mesh position={[balloon.size * 0.3, balloon.size * 0.4, balloon.size * 0.1]}>
            <sphereGeometry args={[balloon.size * 0.15, 8, 6]} />
            <meshStandardMaterial 
              color="#FFFFFF"
              transparent={true}
              opacity={0.6}
              metalness={0.1}
              roughness={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default FloatingBalloons
