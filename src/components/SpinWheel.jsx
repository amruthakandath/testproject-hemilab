import React, { forwardRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

const SpinWheel = forwardRef(({ data, rotation, isSpinning }, ref) => {
  const segments = useMemo(() => {
    const segmentCount = data.length
    const segmentAngle = (2 * Math.PI) / segmentCount
    
    return data.map((item, index) => {
      const startAngle = index * segmentAngle
      const endAngle = startAngle + segmentAngle
      const midAngle = startAngle + segmentAngle / 2
      
      return {
        ...item,
        startAngle,
        endAngle,
        midAngle,
        index
      }
    })
  }, [data])

  const wheelGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    const radius = 3
    
    // Create simple circle shape
    shape.moveTo(0, 0)
    shape.lineTo(radius, 0)
    shape.arc(0, 0, radius, 0, 2 * Math.PI, false)
    shape.lineTo(0, 0)
    
    const extrudeSettings = {
      depth: 0.1,
      bevelEnabled: false
    }
    
    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  const segmentGeometries = useMemo(() => {
    return segments.map(segment => {
      const shape = new THREE.Shape()
      const radius = 3
      const innerRadius = 0.3
      
      // Create simple pie slice
      shape.moveTo(0, 0)
      shape.lineTo(radius * Math.cos(segment.startAngle), radius * Math.sin(segment.startAngle))
      shape.arc(0, 0, radius, segment.startAngle, segment.endAngle, false)
      shape.lineTo(innerRadius * Math.cos(segment.endAngle), innerRadius * Math.sin(segment.endAngle))
      shape.arc(0, 0, innerRadius, segment.endAngle, segment.startAngle, true)
      shape.lineTo(0, 0)
      
      const extrudeSettings = {
        depth: 0.15,
        bevelEnabled: false
      }
      
      return new THREE.ExtrudeGeometry(shape, extrudeSettings)
    })
  }, [segments])

  useFrame(() => {
    if (ref?.current) {
      ref.current.rotation.z = rotation
    }
  })

  return (
    <group ref={ref}>
      {/* Wheel base - simple white circle */}
      {/* <mesh geometry={wheelGeometry} position={[0, 0, -0.05]}>
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.1}
          roughness={0.8}
        />
      </mesh>
       */}
      {/* Segments with bright colors */}
      {segments.map((segment, index) => (
        <mesh
          key={segment.id}
          geometry={segmentGeometries[index]}
          position={[0, 0, 0]}
        >
          <meshStandardMaterial 
            color={segment.color}
            metalness={0.1}
            roughness={0.7}
            transparent={true}
            opacity={0.9}
          />
        </mesh>
      ))}
      
      {/* Segment labels */}
      {segments.map((segment) => (
        <group key={`label-${segment.id}`} position={[0, 0, 0.2]}>
          <Text
            position={[
              2.1 * Math.cos(segment.midAngle),
              2.1 * Math.sin(segment.midAngle),
              0
            ]}
            rotation={[0, 0, segment.midAngle + Math.PI / 2]}
            fontSize={0.2}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000000"
            maxWidth={1.2}
            textAlign="center"
          >
            {segment.label}
          </Text>
          
          {/* Prize amount */}
          <Text
            position={[
              1.5 * Math.cos(segment.midAngle),
              1.5 * Math.sin(segment.midAngle),
              0
            ]}
            rotation={[0, 0, segment.midAngle + Math.PI / 2]}
            fontSize={0.15}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000000"
            maxWidth={1.0}
            textAlign="center"
          >
            {segment.prize}
          </Text>
        </group>
      ))}
      
      {/* Center hub - simple circle */}
      <mesh position={[0, 0, 0.1]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial 
          color="#333333" 
          metalness={0.1} 
          roughness={0.8}
        />
      </mesh>
      
      {/* Center hub border */}
      <mesh position={[0, 0, 0.15]}>
        <torusGeometry args={[0.3, 0.02, 16, 100]} />
        <meshStandardMaterial 
          color="#ffffff" 
          metalness={0.1} 
          roughness={0.8}
        />
      </mesh>
      
      {/* Outer rim */}
      <mesh position={[0, 0, 0.08]}>
        <torusGeometry args={[3, 0.05, 16, 100]} />
        <meshStandardMaterial 
          color="#333333" 
          metalness={0.1} 
          roughness={0.8}
        />
      </mesh>
      
      {/* Inner rim */}
      <mesh position={[0, 0, 0.08]}>
        <torusGeometry args={[0.3, 0.05, 16, 100]} />
        <meshStandardMaterial 
          color="#333333" 
          metalness={0.1} 
          roughness={0.8}
        />
      </mesh>
      
      {/* Segment dividers */}
      {segments.map((segment) => (
        <mesh
          key={`divider-${segment.id}`}
          position={[
            3 * Math.cos(segment.startAngle),
            3 * Math.sin(segment.startAngle),
            0.08
          ]}
          rotation={[0, 0, segment.startAngle]}
        >
          <boxGeometry args={[0.02, 0.3, 0.1]} />
          <meshStandardMaterial 
            color="#333333" 
            metalness={0.1} 
            roughness={0.8}
          />
        </mesh>
      ))}
    </group>
  )
})

SpinWheel.displayName = 'SpinWheel'

export default SpinWheel
