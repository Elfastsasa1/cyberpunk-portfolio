"use client"

import { useEffect, useRef } from "react"

export default function NeonBackground({ showMatrix = false }: { showMatrix?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (!showMatrix || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    const columns: number[] = []
    const fontSize = 16
    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const cols = Math.floor(canvas.width / fontSize)
      columns.length = 0
      for (let i = 0; i < cols; i++) columns[i] = Math.floor(Math.random() * -50)
    }
    const chars = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    function draw() {
      if (!ctx) return
      ctx.fillStyle = "rgba(10,10,10,0.15)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--neon-cyan").trim() || "#00fff7"
      ctx.font = `${fontSize}px monospace`
      columns.forEach((y, i) => {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        ctx.fillText(text, x, y * fontSize)
        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          columns[i] = 0
        } else {
          columns[i] = y + 1
        }
      })
      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [showMatrix])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-cyber-grid opacity-40 [mask-image:radial-gradient(circle_at_center,black_60%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,247,0.08),transparent_60%)]" />
      {showMatrix && <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />}
    </div>
  )
}
