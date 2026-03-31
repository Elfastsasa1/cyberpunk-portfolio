"use client"

import { useEffect, useRef } from "react"
import QR from "qrcode"

export default function QRCode({ text, size = 128 }: { text: string; size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    if (!canvasRef.current) return
    QR.toCanvas(canvasRef.current, text, {
      width: size,
      margin: 0,
      color: {
        dark: "#00fff7",
        light: "#0a0a0a",
      },
    }).catch(() => {})
  }, [text, size])
  return <canvas ref={canvasRef} width={size} height={size} />
}
