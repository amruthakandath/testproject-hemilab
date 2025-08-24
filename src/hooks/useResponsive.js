import { useState, useEffect } from 'react'

export const useResponsive = () => {
  const [deviceType, setDeviceType] = useState('desktop')
  const [screenSize, setScreenSize] = useState({ width: 1920, height: 1080 })

  useEffect(() => {
    const updateResponsiveInfo = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      
      setScreenSize({ width, height })
      
      if (width < 768) {
        setDeviceType('mobile')
      } else if (width < 1024) {
        setDeviceType('tablet')
      } else {
        setDeviceType('desktop')
      }
    }

    updateResponsiveInfo()
    window.addEventListener('resize', updateResponsiveInfo)
    
    return () => window.removeEventListener('resize', updateResponsiveInfo)
  }, [])

  return { deviceType, screenSize }
}

