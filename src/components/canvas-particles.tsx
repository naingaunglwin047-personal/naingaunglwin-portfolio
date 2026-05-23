"use client"

import * as React from "react"
import { useTheme } from "next-themes"

export function CanvasParticles() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()

  // Tracks cursor metrics securely relative to viewport coordinates
  const mouseRef = React.useRef({
    x: null as number | null,
    y: null as number | null,
    radius: 160, // Field of activation around your cursor
  })

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    // Moving Background Grid Configurations
    let gridOffsetX = 0
    let gridOffsetY = 0
    const gridSpeedX = 0.08
    const gridSpeedY = 0.05
    const gridSpacing = 24

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    // Capture coordinates relative to the canvas bounding rect
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouseRef.current.x = null
      mouseRef.current.y = null
    }

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    // Particle Object Node Template
    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      baseVx: number
      baseVy: number
      radius: number

      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        // Adjusted cruise speed so baseline motion is elegant
        this.vx = (Math.random() - 0.5) * 0.6
        this.vy = (Math.random() - 0.5) * 0.6
        this.baseVx = this.vx
        this.baseVy = this.vy
        this.radius = Math.random() * 1.8 + 0.6
      }

      update() {
        const mouse = mouseRef.current

        // Interactive Cursor Acceleration Mechanics
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x
          const dy = this.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < mouse.radius) {
            // Push physics engine vectors outward away from cursor path
            const force = (mouse.radius - dist) / mouse.radius
            const forceX = (dx / dist) * force * 1.4
            const forceY = (dy / dist) * force * 1.4

            this.vx += forceX
            this.vy += forceY
          } else {
            // Deceleration cruise drag factor back down to baseline values
            this.vx += (this.baseVx - this.vx) * 0.05
            this.vy += (this.baseVy - this.vy) * 0.05
          }
        } else {
          this.vx += (this.baseVx - this.vx) * 0.03
          this.vy += (this.baseVy - this.vy) * 0.03
        }

        this.x += this.vx
        this.y += this.vy

        // Wrap around viewport boundaries cleanly
        if (this.x < 0) this.x = width
        if (this.x > width) this.x = 0
        if (this.y < 0) this.y = height
        if (this.y > height) this.y = 0
      }

      draw(context: CanvasRenderingContext2D, color: string) {
        context.beginPath()
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        context.fillStyle = color
        context.fill()
      }
    }

    // Generate balanced node density metrics
    const particleCount = Math.min(Math.floor((width * height) / 12000), 130)
    const particles: Particle[] = []
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Dynamic Context Theme Colors Mapping
    const isDark = resolvedTheme === "dark"
    const particleColor = isDark ? "rgba(167, 139, 250, 0.45)" : "rgba(99, 102, 241, 0.4)"
    const lineColor = isDark ? "rgba(167, 139, 250, 0.07)" : "rgba(99, 102, 241, 0.06)"
    const dotColor = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.05)"
    const interactiveLineColor = isDark ? "rgba(147, 51, 234, 0.25)" : "rgba(79, 70, 229, 0.2)"

    // Execution Animation Frame Render Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      const mouse = mouseRef.current

      // Step 1: Compute & Render Floating Dot Matrix Background
      gridOffsetX = (gridOffsetX + gridSpeedX) % gridSpacing
      gridOffsetY = (gridOffsetY + gridSpeedY) % gridSpacing

      ctx.fillStyle = dotColor
      for (let x = -gridSpacing + gridOffsetX; x < width + gridSpacing; x += gridSpacing) {
        for (let y = -gridSpacing + gridOffsetY; y < height + gridSpacing; y += gridSpacing) {
          ctx.beginPath()
          ctx.arc(x, y, 1, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Step 2: Compute Particle Node Trajectory 
      particles.forEach((p) => {
        p.update()
        p.draw(ctx, particleColor)
      })

      // Step 3: Draw Structural Network Link Cables
      for (let i = 0; i < particles.length; i++) {
        // Draw real-time anchor hooks tracking straight to your mouse
        if (mouse.x !== null && mouse.y !== null) {
          const mDx = particles[i].x - mouse.x
          const mDy = particles[i].y - mouse.y
          const mDist = Math.sqrt(mDx * mDx + mDy * mDy)

          if (mDist < mouse.radius) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = interactiveLineColor
            ctx.lineWidth = 1.0 // Prominent mouse tethering lines
            ctx.stroke()
          }
        }

        // Standard point-to-point constellation mesh networks
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = lineColor
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [resolvedTheme, canvasRef])

  return (
    <canvas
      ref={canvasRef}
      // CRITICAL LAYER: 'bg-background' sits here at '-z-20' so it acts as the baseline room floor
      className="absolute inset-0 w-full h-full pointer-events-none bg-background -z-20"
    />
  )
}