"use client"

import Image from "next/image"
import { useState } from "react"

export default function AboutMe() {
  const [scan, setScan] = useState(false)
  return (
    <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-2 gap-8 items-center">
      <div className="order-2 md:order-1">
        <div className="terminal glass-panel p-5 rounded-lg border border-neon-cyan/40">
          <pre className="font-mono text-sm leading-6">
            {`> whoami
Sugeng Trianto :: Fullstack Developer & AI Enthusiast

A dynamic software developer with 3+ years of experience in fullstack development, RESTful APIs, AI-driven solutions, smart contract development, and scalable system architecture. Passionate about blending cutting-edge technology with creativity.`}
          </pre>
        </div>
      </div>
      <div className="order-1 md:order-2 flex items-center justify-center">
        <div
          className="relative hologram-frame hover:neon-glow"
          onMouseEnter={() => setScan(true)}
          onMouseLeave={() => setScan(false)}
        >
          <Image
            src="/images/sugeng-trianto-portrait.jpg"
            alt="Hologram portrait of Sugeng Trianto"
            width={420}
            height={520}
            className="rounded-lg hologram-image"
            priority
          />
          <div className="scanlines" />
          {scan && <div className="scanbar" aria-hidden />}
        </div>
      </div>
    </div>
  )
}
