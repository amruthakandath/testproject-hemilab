import { useCallback } from 'react'

// Confetti particle class
class ConfettiParticle {
  constructor(x, y, color) {
    this.x = x
    this.y = y
    this.vx = (Math.random() - 0.5) * 8
    this.vy = (Math.random() - 0.5) * 8 - 2
    this.color = color
    this.size = Math.random() * 4 + 2
    this.rotation = Math.random() * 360
    this.rotationSpeed = (Math.random() - 0.5) * 10
    this.gravity = 0.1
    this.friction = 0.99
    this.opacity = 1
    this.fadeSpeed = 0.02
  }

  update() {
    this.x += this.vx
    this.y += this.vy
    this.vy += this.gravity
    this.vx *= this.friction
    this.vy *= this.friction
    this.rotation += this.rotationSpeed
    this.opacity -= this.fadeSpeed
    
    return this.opacity > 0
  }

  draw(ctx) {
    ctx.save()
    ctx.globalAlpha = this.opacity
    ctx.translate(this.x, this.y)
    ctx.rotate((this.rotation * Math.PI) / 180)
    
    ctx.fillStyle = this.color
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size)
    
    ctx.restore()
  }
}

// Firework particle class
class FireworkParticle {
  constructor(x, y, color) {
    this.x = x
    this.y = y
    this.vx = (Math.random() - 0.5) * 6
    this.vy = (Math.random() - 0.5) * 6
    this.color = color
    this.size = Math.random() * 3 + 1
    this.life = 1
    this.decay = Math.random() * 0.02 + 0.01
  }

  update() {
    this.x += this.vx
    this.y += this.vy
    this.vx *= 0.98
    this.vy *= 0.98
    this.life -= this.decay
    
    return this.life > 0
  }

  draw(ctx) {
    ctx.save()
    ctx.globalAlpha = this.life
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
}

export const useConfetti = () => {
  const triggerConfetti = useCallback(() => {
    // Create canvas for confetti
    const canvas = document.createElement('canvas')
    canvas.style.position = 'fixed'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '1000'
    document.body.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const fireworkParticles = []
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#FFD700', '#FF69B4']

    // Create confetti particles
    for (let i = 0; i < 150; i++) {
      const x = Math.random() * canvas.width
      const y = -10
      const color = colors[Math.floor(Math.random() * colors.length)]
      particles.push(new ConfettiParticle(x, y, color))
    }

    // Create firework particles
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    for (let i = 0; i < 100; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)]
      fireworkParticles.push(new FireworkParticle(centerX, centerY, color))
    }

    let animationId

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw confetti
      for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].update()) {
          particles.splice(i, 1)
        } else {
          particles[i].draw(ctx)
        }
      }

      // Update and draw firework particles
      for (let i = fireworkParticles.length - 1; i >= 0; i--) {
        if (!fireworkParticles[i].update()) {
          fireworkParticles.splice(i, 1)
        } else {
          fireworkParticles[i].draw(ctx)
        }
      }

      // Continue animation if there are particles
      if (particles.length > 0 || fireworkParticles.length > 0) {
        animationId = requestAnimationFrame(animate)
      } else {
        // Clean up
        document.body.removeChild(canvas)
        cancelAnimationFrame(animationId)
      }
    }

    animate()

    // Clean up after 5 seconds regardless
    setTimeout(() => {
      if (document.body.contains(canvas)) {
        document.body.removeChild(canvas)
        cancelAnimationFrame(animationId)
      }
    }, 5000)
  }, [])

  return { triggerConfetti }
}

