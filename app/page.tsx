'use client'

import { useState, useRef, useEffect } from 'react'

export default function Home() {
  const [style, setStyle] = useState('action')
  const [scene, setScene] = useState('sunset')
  const [character, setCharacter] = useState('hero')
  const [text, setText] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [videoGenerated, setVideoGenerated] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  const generateVideo = () => {
    setIsGenerating(true)
    setVideoGenerated(false)

    setTimeout(() => {
      setIsGenerating(false)
      setVideoGenerated(true)
      startAnimation()
    }, 2000)
  }

  const startAnimation = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 800
    canvas.height = 450

    let frame = 0
    const totalFrames = 300

    const animate = () => {
      frame++
      if (frame > totalFrames) {
        frame = 0
      }

      // Clear canvas
      ctx.fillStyle = getBackgroundColor()
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw animated background
      drawBackground(ctx, frame, canvas.width, canvas.height)

      // Draw character
      drawCharacter(ctx, frame, canvas.width, canvas.height)

      // Draw effects
      drawEffects(ctx, frame, canvas.width, canvas.height)

      // Draw text
      if (text) {
        drawText(ctx, text, canvas.width, canvas.height)
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()
  }

  const getBackgroundColor = () => {
    switch (scene) {
      case 'sunset':
        return 'linear-gradient(180deg, #FF6B6B, #FFD93D, #FF8C42)'
      case 'night':
        return '#0a0e27'
      case 'forest':
        return '#1a4d2e'
      case 'city':
        return '#2c3e50'
      case 'beach':
        return '#87CEEB'
      default:
        return '#667eea'
    }
  }

  const drawBackground = (ctx: CanvasRenderingContext2D, frame: number, width: number, height: number) => {
    // Create gradient based on scene
    let gradient
    switch (scene) {
      case 'sunset':
        gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, '#FF6B6B')
        gradient.addColorStop(0.5, '#FFD93D')
        gradient.addColorStop(1, '#FF8C42')
        break
      case 'night':
        gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, '#0a0e27')
        gradient.addColorStop(1, '#1a1a2e')
        break
      case 'forest':
        gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, '#1a4d2e')
        gradient.addColorStop(1, '#4f772d')
        break
      case 'city':
        gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, '#2c3e50')
        gradient.addColorStop(1, '#34495e')
        break
      case 'beach':
        gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, '#87CEEB')
        gradient.addColorStop(0.6, '#4FC3F7')
        gradient.addColorStop(1, '#F4A460')
        break
      default:
        gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, '#667eea')
        gradient.addColorStop(1, '#764ba2')
    }

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // Draw animated elements based on scene
    if (scene === 'night') {
      // Stars
      for (let i = 0; i < 50; i++) {
        const x = (i * 137.5 + frame * 0.5) % width
        const y = (i * 73.7) % height
        const size = (Math.sin(frame * 0.05 + i) + 1) * 1.5
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (scene === 'forest') {
      // Trees
      for (let i = 0; i < 10; i++) {
        const x = (i * 100 + width * 0.1)
        const y = height * 0.6
        ctx.fillStyle = '#2d5016'
        ctx.fillRect(x - 10, y, 20, height - y)
        ctx.fillStyle = '#4f772d'
        ctx.beginPath()
        ctx.moveTo(x, y - 50)
        ctx.lineTo(x - 30, y)
        ctx.lineTo(x + 30, y)
        ctx.fill()
      }
    } else if (scene === 'city') {
      // Buildings
      for (let i = 0; i < 8; i++) {
        const x = i * 120
        const buildingHeight = 150 + (i % 3) * 50
        ctx.fillStyle = '#1a252f'
        ctx.fillRect(x, height - buildingHeight, 100, buildingHeight)

        // Windows
        ctx.fillStyle = (frame + i * 10) % 60 < 30 ? '#FFD700' : '#FFA500'
        for (let j = 0; j < 5; j++) {
          for (let k = 0; k < 8; k++) {
            ctx.fillRect(x + 10 + j * 18, height - buildingHeight + 20 + k * 15, 10, 10)
          }
        }
      }
    } else if (scene === 'beach') {
      // Sun
      const sunY = height * 0.2 + Math.sin(frame * 0.02) * 10
      ctx.fillStyle = '#FDB813'
      ctx.beginPath()
      ctx.arc(width * 0.8, sunY, 40, 0, Math.PI * 2)
      ctx.fill()

      // Waves
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 3
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        for (let x = 0; x < width; x += 10) {
          const y = height * 0.7 + i * 20 + Math.sin((x + frame * 2) * 0.02) * 5
          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      }
    }
  }

  const drawCharacter = (ctx: CanvasRenderingContext2D, frame: number, width: number, height: number) => {
    const centerX = width / 2
    const centerY = height / 2
    const bounce = Math.sin(frame * 0.05) * 10

    // Character position based on style
    let charX = centerX
    let charY = centerY + bounce

    if (style === 'action') {
      charX = centerX + Math.sin(frame * 0.1) * 50
    }

    // Draw character based on type
    ctx.save()
    ctx.translate(charX, charY)

    if (character === 'hero') {
      // Hero character
      // Head
      ctx.fillStyle = '#FFD1A4'
      ctx.beginPath()
      ctx.arc(0, -40, 25, 0, Math.PI * 2)
      ctx.fill()

      // Hair
      ctx.fillStyle = '#2C1810'
      ctx.beginPath()
      ctx.arc(-10, -50, 15, 0, Math.PI * 2)
      ctx.arc(0, -55, 15, 0, Math.PI * 2)
      ctx.arc(10, -50, 15, 0, Math.PI * 2)
      ctx.fill()

      // Eyes
      ctx.fillStyle = '#000'
      ctx.fillRect(-12, -45, 8, 4)
      ctx.fillRect(4, -45, 8, 4)

      // Body
      ctx.fillStyle = '#4A90E2'
      ctx.fillRect(-20, -15, 40, 50)

      // Arms
      const armRotation = Math.sin(frame * 0.1) * 0.3
      ctx.fillStyle = '#4A90E2'
      ctx.fillRect(-30 + Math.cos(armRotation) * 5, -10, 10, 40)
      ctx.fillRect(20 - Math.cos(armRotation) * 5, -10, 10, 40)

      // Legs
      ctx.fillStyle = '#2C5282'
      ctx.fillRect(-15, 35, 12, 35)
      ctx.fillRect(3, 35, 12, 35)

    } else if (character === 'warrior') {
      // Warrior character
      ctx.fillStyle = '#FFD1A4'
      ctx.beginPath()
      ctx.arc(0, -40, 25, 0, Math.PI * 2)
      ctx.fill()

      // Helmet
      ctx.fillStyle = '#C0C0C0'
      ctx.fillRect(-25, -60, 50, 25)
      ctx.fillStyle = '#FFD700'
      ctx.fillRect(-20, -65, 40, 5)

      // Eyes
      ctx.fillStyle = '#000'
      ctx.fillRect(-12, -45, 8, 4)
      ctx.fillRect(4, -45, 8, 4)

      // Body armor
      ctx.fillStyle = '#8B4513'
      ctx.fillRect(-25, -15, 50, 55)

      // Sword
      ctx.fillStyle = '#C0C0C0'
      ctx.fillRect(30, -20, 8, 60)
      ctx.fillStyle = '#8B4513'
      ctx.fillRect(28, 40, 12, 15)

      // Legs
      ctx.fillStyle = '#654321'
      ctx.fillRect(-18, 40, 15, 35)
      ctx.fillRect(3, 40, 15, 35)

    } else if (character === 'magical-girl') {
      // Magical girl character
      ctx.fillStyle = '#FFE4E1'
      ctx.beginPath()
      ctx.arc(0, -40, 25, 0, Math.PI * 2)
      ctx.fill()

      // Hair
      ctx.fillStyle = '#FFB6C1'
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath()
        ctx.arc(i * 12, -50, 15, 0, Math.PI * 2)
        ctx.fill()
      }

      // Eyes (larger anime style)
      ctx.fillStyle = '#4169E1'
      ctx.beginPath()
      ctx.ellipse(-8, -42, 6, 8, 0, 0, Math.PI * 2)
      ctx.ellipse(8, -42, 6, 8, 0, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#FFF'
      ctx.beginPath()
      ctx.arc(-7, -44, 3, 0, Math.PI * 2)
      ctx.arc(9, -44, 3, 0, Math.PI * 2)
      ctx.fill()

      // Dress
      ctx.fillStyle = '#FF69B4'
      ctx.beginPath()
      ctx.moveTo(0, -15)
      ctx.lineTo(-30, 40)
      ctx.lineTo(30, 40)
      ctx.closePath()
      ctx.fill()

      // Wand
      ctx.strokeStyle = '#FFD700'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(35, -10)
      ctx.lineTo(45, -30)
      ctx.stroke()

      // Star on wand
      ctx.fillStyle = '#FFD700'
      ctx.beginPath()
      for (let i = 0; i < 5; i++) {
        const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2
        const x = 45 + Math.cos(angle) * 8
        const y = -30 + Math.sin(angle) * 8
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.fill()

      // Legs
      ctx.fillStyle = '#FFE4E1'
      ctx.fillRect(-12, 40, 10, 35)
      ctx.fillRect(2, 40, 10, 35)
    }

    ctx.restore()

    // Action effects
    if (style === 'action') {
      // Speed lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
      ctx.lineWidth = 2
      for (let i = 0; i < 10; i++) {
        const y = (frame * 5 + i * 45) % height
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(100, y)
        ctx.stroke()
      }
    }
  }

  const drawEffects = (ctx: CanvasRenderingContext2D, frame: number, width: number, height: number) => {
    if (style === 'action') {
      // Energy particles
      for (let i = 0; i < 20; i++) {
        const x = (width / 2 + Math.cos(frame * 0.05 + i) * 100 + i * 30) % width
        const y = (height / 2 + Math.sin(frame * 0.05 + i) * 100 + i * 20) % height
        const size = Math.sin(frame * 0.1 + i) * 3 + 4

        ctx.fillStyle = `rgba(255, ${200 - i * 5}, 0, 0.7)`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (style === 'romance') {
      // Floating hearts
      for (let i = 0; i < 15; i++) {
        const x = (i * 57 + frame * 2) % width
        const y = (height - (frame * 2 + i * 40) % height)
        const size = 10 + (i % 3) * 5

        ctx.fillStyle = `rgba(255, ${100 + i * 10}, ${150 + i * 7}, 0.6)`
        ctx.save()
        ctx.translate(x, y)
        ctx.scale(size / 20, size / 20)
        ctx.beginPath()
        ctx.moveTo(0, 5)
        ctx.bezierCurveTo(-10, -5, -20, 0, 0, 15)
        ctx.bezierCurveTo(20, 0, 10, -5, 0, 5)
        ctx.fill()
        ctx.restore()
      }
    } else if (style === 'comedy') {
      // Bouncing shapes
      for (let i = 0; i < 10; i++) {
        const x = (i * 80 + Math.sin(frame * 0.1 + i) * 50) % width
        const y = 50 + Math.abs(Math.sin(frame * 0.05 + i)) * 100
        const size = 15 + (i % 4) * 5

        ctx.fillStyle = `hsl(${(frame + i * 36) % 360}, 70%, 50%)`
        if (i % 3 === 0) {
          ctx.fillRect(x - size / 2, y - size / 2, size, size)
        } else if (i % 3 === 1) {
          ctx.beginPath()
          ctx.arc(x, y, size / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.moveTo(x, y - size / 2)
          ctx.lineTo(x + size / 2, y + size / 2)
          ctx.lineTo(x - size / 2, y + size / 2)
          ctx.closePath()
          ctx.fill()
        }
      }
    } else if (style === 'fantasy') {
      // Magic sparkles
      for (let i = 0; i < 30; i++) {
        const angle = (frame * 0.02 + i * 0.2)
        const radius = 100 + Math.sin(frame * 0.05 + i) * 50
        const x = width / 2 + Math.cos(angle) * radius
        const y = height / 2 + Math.sin(angle) * radius
        const size = Math.sin(frame * 0.1 + i) * 2 + 3

        ctx.fillStyle = `hsla(${(280 + i * 12) % 360}, 100%, 70%, 0.8)`
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()

        // Star sparkle
        ctx.strokeStyle = ctx.fillStyle
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x - size * 2, y)
        ctx.lineTo(x + size * 2, y)
        ctx.moveTo(x, y - size * 2)
        ctx.lineTo(x, y + size * 2)
        ctx.stroke()
      }
    }
  }

  const drawText = (ctx: CanvasRenderingContext2D, text: string, width: number, height: number) => {
    // Text box at bottom
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    ctx.fillRect(0, height - 100, width, 100)

    // Text
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 24px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    // Word wrap
    const words = text.split(' ')
    let line = ''
    let y = height - 60

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' '
      const metrics = ctx.measureText(testLine)

      if (metrics.width > width - 40 && i > 0) {
        ctx.fillText(line, width / 2, y)
        line = words[i] + ' '
        y += 30
      } else {
        line = testLine
      }
    }
    ctx.fillText(line, width / 2, y)
  }

  const downloadVideo = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Create a video capture (simplified - just captures current frame as image)
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'anime-video.png'
        a.click()
        URL.revokeObjectURL(url)
      }
    })
  }

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div className="container">
      <div className="header">
        <h1>🎬 Anime Video Generator</h1>
        <p>Create your own anime-style animated videos</p>
      </div>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="style">Animation Style:</label>
          <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
          >
            <option value="action">Action</option>
            <option value="romance">Romance</option>
            <option value="comedy">Comedy</option>
            <option value="fantasy">Fantasy</option>
            <option value="slice-of-life">Slice of Life</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="scene">Scene Background:</label>
          <select
            id="scene"
            value={scene}
            onChange={(e) => setScene(e.target.value)}
          >
            <option value="sunset">Sunset</option>
            <option value="night">Night Sky</option>
            <option value="forest">Forest</option>
            <option value="city">City</option>
            <option value="beach">Beach</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="character">Character Type:</label>
          <select
            id="character"
            value={character}
            onChange={(e) => setCharacter(e.target.value)}
          >
            <option value="hero">Hero</option>
            <option value="warrior">Warrior</option>
            <option value="magical-girl">Magical Girl</option>
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="text">Dialogue Text (optional):</label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter dialogue or caption text..."
          />
        </div>

        <button
          className="button"
          onClick={generateVideo}
          disabled={isGenerating}
        >
          {isGenerating ? 'Generating...' : '✨ Generate Anime Video'}
        </button>
      </div>

      {isGenerating && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Creating your anime video...</p>
        </div>
      )}

      {videoGenerated && (
        <div className="video-container">
          <h2>Your Anime Video</h2>
          <canvas ref={canvasRef} className="video-canvas" />
          <button className="button download-btn" onClick={downloadVideo}>
            📥 Download Frame
          </button>
        </div>
      )}
    </div>
  )
}
