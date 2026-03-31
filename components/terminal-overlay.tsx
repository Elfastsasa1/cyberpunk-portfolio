"use client"

import { useEffect, useRef, useState } from "react"
import useSfx from "@/hooks/use-sfx"

const helpText = `Commands:
  help       Show this help
  whoami     About section
  projects   Experience & Projects
  tech       Tech Stack
  awards     Awards
  contact    Contact section
  clear      Clear the console`

export default function TerminalOverlay() {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<string[]>(["type 'help' to begin"])
  const inputRef = useRef<HTMLInputElement | null>(null)
  const { playTyping, playBeep } = useSfx()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "~") {
        setOpen((v) => !v)
        playBeep(0.2)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [playBeep])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const run = (cmd: string) => {
    playTyping()
    const c = cmd.trim().toLowerCase()
    if (!c) return
    if (c === "help") append(helpText)
    else if (c === "whoami") go("#about")
    else if (c === "projects") go("#portfolio")
    else if (c === "tech") go("#tech")
    else if (c === "awards") go("#awards")
    else if (c === "contact") go("#contact")
    else if (c === "clear") setLines([])
    else append(`command not found: ${c}`)
  }

  const go = (hash: string) => {
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const append = (text: string) => setLines((ls) => [...ls, text])

  return (
    <div
      className={`fixed inset-0 z-40 transition-all duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="absolute left-1/2 top-12 w-[90vw] max-w-3xl -translate-x-1/2 rounded-lg border border-neon-cyan/30 bg-black/70 p-4 glass-panel">
        <div className="text-neon-cyan font-mono text-sm">{"~ console mode — type 'help' | press ~ to close"}</div>
        <div className="mt-3 max-h-[40vh] overflow-auto space-y-2 text-xs font-mono">
          {lines.map((ln, i) => (
            <pre key={i} className="whitespace-pre-wrap">
              {ln}
            </pre>
          ))}
        </div>
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault()
            const val = inputRef.current?.value || ""
            if (!val) return
            setLines((ls) => [...ls, `> ${val}`])
            run(val)
            if (inputRef.current) inputRef.current.value = ""
          }}
        >
          <input ref={inputRef} className="input-neon w-full" placeholder="Type a command…" />
        </form>
      </div>
    </div>
  )
}
