"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import QRCode from "./qr-code"
import { useState } from "react"
import useSfx from "@/hooks/use-sfx"

type Props = {
  title: string
  role: string
  stack: string[]
  url: string
  repo?: string
}

export default function ProjectCard({ title, role, stack, url, repo }: Props) {
  const [hovered, setHovered] = useState(false)
  const { playGlitch } = useSfx()

  return (
    <div
      className="group relative rounded-lg p-4 border border-neon-magenta/30 bg-black/30 backdrop-blur-sm hover:border-neon-cyan/60 transition-colors glitch-hover"
      onMouseEnter={() => {
        setHovered(true)
        playGlitch(0.2)
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-headings text-lg text-neon-cyan">{title}</h3>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
        <div className="w-16 h-16 shrink-0 border border-neon-cyan/40 rounded-md overflow-hidden bg-black/50">
          <QRCode text={url} size={64} />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {stack.map((s) => (
          <Badge key={s} variant="secondary" className="bg-neon-magenta/15 text-neon-magenta border-neon-magenta/40">
            {s}
          </Badge>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        <Link href={url} target="_blank" className="text-neon-cyan hover:text-neon-yellow neon-underline">
          Visit
        </Link>
        {repo && (
          <Link href={repo} target="_blank" className="text-neon-cyan hover:text-neon-yellow neon-underline">
            GitHub
          </Link>
        )}
      </div>

      <div
        className={`absolute inset-0 pointer-events-none transition-opacity ${hovered ? "opacity-100" : "opacity-0"}`}
      >
        <div className="absolute inset-0 bg-neon-magenta/5 mix-blend-screen" />
      </div>
    </div>
  )
}
