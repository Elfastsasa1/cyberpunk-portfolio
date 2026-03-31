"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import NeonBackground from "@/components/neon-background"
import Hero from "@/components/hero"
import AboutMe from "@/components/about"
import Projects from "@/components/projects"
import TechStack from "@/components/tech-stack"
import Awards from "@/components/awards"
import Contact from "@/components/contact"
import TerminalOverlay from "@/components/terminal-overlay"
import useSfx from "@/hooks/use-sfx"

export default function Page() {
  const [showMatrix, setShowMatrix] = useState(false)
  const lastY = useRef(0)
  const lastT = useRef(0)
  const { playBeep } = useSfx()

  useEffect(() => {
    const onScroll = () => {
      const now = performance.now()
      const dy = Math.abs(window.scrollY - lastY.current)
      const dt = Math.max(1, now - lastT.current)
      const velocity = dy / dt // px per ms
      lastY.current = window.scrollY
      lastT.current = now
      if (velocity > 1.2) {
        // threshold for "fast" scroll
        setShowMatrix(true)
        playBeep(0.2)
        const t = setTimeout(() => setShowMatrix(false), 1500)
        return () => clearTimeout(t)
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [playBeep])

  return (
    <main className={cn("relative min-h-dvh overflow-x-clip")}>
      <NeonBackground showMatrix={showMatrix} />
      <TerminalOverlay />
      <section id="hero" className="relative">
        <Hero />
      </section>
      <section id="about" className="relative py-16 md:py-24">
        <AboutMe />
      </section>
      <section id="portfolio" className="relative py-16 md:py-24">
        <Projects />
      </section>
      <section id="tech" className="relative py-16 md:py-24">
        <TechStack />
      </section>
      <section id="awards" className="relative py-16 md:py-24">
        <Awards />
      </section>
      <section id="contact" className="relative py-16 md:py-24">
        <Contact />
      </section>
    </main>
  )
}
