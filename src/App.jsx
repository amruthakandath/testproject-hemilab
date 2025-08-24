import React, { useState, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import SpinWheel from './components/SpinWheel'
import FloatingBalloons from './components/FloatingBalloons'
import Fireworks from './components/Fireworks'
import DynamicBackground from './components/DynamicBackground'
import UIOverlay from './components/UIOverlay'
import { wheelData } from './data/wheelData'
import { useSpinLogic } from './hooks/useSpinLogic'
import { useConfetti } from './hooks/useConfetti'
import { useResponsive } from './hooks/useResponsive'

function App() {
  const [winner, setWinner] = useState(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [history, setHistory] = useState([])
  const [seed, setSeed] = useState(12345)
  const { deviceType } = useResponsive()
  
  const wheelRef = useRef()
  const { spin, currentRotation, isSpinning: wheelSpinning, setSpinCompleteCallback } = useSpinLogic(seed)
  const { triggerConfetti } = useConfetti()

  // Responsive camera settings
  const cameraSettings = {
    mobile: { position: [0, 0, 6], fov: 70 },
    tablet: { position: [0, 0, 7], fov: 65 },
    desktop: { position: [0, 0, 8], fov: 60 }
  }

  // Responsive OrbitControls settings
  const orbitSettings = {
    mobile: { minDistance: 4, maxDistance: 12, maxPolarAngle: Math.PI / 2, minPolarAngle: Math.PI / 6 },
    tablet: { minDistance: 4.5, maxDistance: 13, maxPolarAngle: Math.PI / 2, minPolarAngle: Math.PI / 6 },
    desktop: { minDistance: 5, maxDistance: 15, maxPolarAngle: Math.PI / 2, minPolarAngle: Math.PI / 6 }
  }

  const currentCamera = cameraSettings[deviceType] || cameraSettings.desktop
  const currentOrbit = orbitSettings[deviceType] || orbitSettings.desktop

  useEffect(() => {
    setIsSpinning(wheelSpinning)
  }, [wheelSpinning])

  // Set up the spin complete callback
  useEffect(() => {
    setSpinCompleteCallback((result) => {
      if (result) {
        setWinner(result)
        setHistory(prev => [result, ...prev.slice(0, 4)])
        triggerConfetti()
      }
    })
  }, [setSpinCompleteCallback, triggerConfetti])

  const handleSpin = () => {
    if (isSpinning) return
    
    // Clear previous winner when starting new spin
    setWinner(null)
    spin()
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isSpinning) {
      handleSpin()
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [isSpinning])

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#ffffff' }}>
      <Canvas
        camera={{ 
          position: currentCamera.position, 
          fov: currentCamera.fov 
        }}
        style={{ background: 'transparent' }}
        performance={{ min: 0.5 }}
        dpr={deviceType === 'mobile' ? [1, 2] : [1, 2]}
      >
        {/* Dynamic background */}
        <DynamicBackground seed={seed} />
        
        {/* Dynamic lighting based on theme */}
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.4} color="#ffffff" />
        <pointLight position={[-5, -5, 5]} intensity={0.3} color="#ffffff" />
        <pointLight position={[0, 0, 10]} intensity={0.2} color="#ffffff" />
        
        {/* Floating balloons */}
     
        
        {/* Fireworks in background */}
        <Fireworks seed={seed} />
        
        <SpinWheel
          ref={wheelRef}
          data={wheelData}
          rotation={currentRotation}
          isSpinning={isSpinning}
        />
        
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={currentOrbit.minDistance}
          maxDistance={currentOrbit.maxDistance}
          maxPolarAngle={currentOrbit.maxPolarAngle}
          minPolarAngle={currentOrbit.minPolarAngle}
          enableDamping={deviceType !== 'mobile'}
          dampingFactor={0.05}
        />
      </Canvas>

      <UIOverlay
        winner={winner}
        isSpinning={isSpinning}
        onSpin={handleSpin}
        history={history}
        seed={seed}
        onSeedChange={setSeed}
      />
    </div>
  )
}

export default App
