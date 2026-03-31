"use client"

import { useCallback } from "react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  const scrollToPortfolio = useCallback(() => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <div className="relative flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-headings text-pretty text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neon-cyan glitch">
        {"Sugeng Trianto // Software Developer"}
      </h1>
      <p className="max-w-2xl text-balance text-muted-foreground font-mono text-sm sm:text-base leading-relaxed">
        {"Crafting scalable digital realities with AI, Blockchain, and Cybernetic Code."}
      </p>
      <div className="mt-4">
        <Button
          className="bg-neon-cyan text-bg-black hover:bg-neon-magenta hover:text-bg-black neon-glow"
          onClick={scrollToPortfolio}
        >
          {"Enter the System"}
        </Button>
      </div>
    </div>
  )
}
