"use client"

import { useCallback } from "react"

// Singleton AudioContext to satisfy autoplay policies and reuse nodes
let audioCtx: AudioContext | null = null

function getAudioContext() {
  if (typeof window === "undefined") return null
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
    } catch {
      audioCtx = null
    }
  }
  return audioCtx
}

// Small helper to create a gain envelope and avoid clicks
function applyEnvelope(gain: GainNode, ctx: AudioContext, peak: number, attack = 0.005, decay = 0.15) {
  const now = ctx.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.linearRampToValueAtTime(peak, now + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay)
  return { now, stopAt: now + attack + decay + 0.03 }
}

export default function useSfx() {
  const ensureCtx = useCallback(async () => {
    const ctx = getAudioContext()
    if (!ctx) return null
    try {
      // Resume on first interaction if needed (hover/click will usually count)
      if (ctx.state === "suspended") {
        await ctx.resume()
      }
    } catch {
      // ignore resume errors
    }
    return ctx
  }, [])

  const playBeep = useCallback(
    async (vol?: number) => {
      const ctx = await ensureCtx()
      if (!ctx) return
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = "sine"
      osc.frequency.setValueAtTime(880, ctx.currentTime) // A5-ish
      const peak = Math.max(0.0001, Math.min(vol ?? 0.25, 1))
      const { stopAt } = applyEnvelope(gain, ctx, peak, 0.005, 0.15)
      osc.connect(gain).connect(ctx.destination)
      osc.start()
      osc.stop(stopAt)
    },
    [ensureCtx],
  )

  const playTyping = useCallback(async () => {
    const ctx = await ensureCtx()
    if (!ctx) return
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    // Short, clicky key sound
    osc.type = "square"
    osc.frequency.setValueAtTime(1200, ctx.currentTime)
    const { stopAt } = applyEnvelope(gain, ctx, 0.2, 0.003, 0.06)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(stopAt)
  }, [ensureCtx])

  const playGlitch = useCallback(
    async (vol?: number) => {
      const ctx = await ensureCtx()
      if (!ctx) return
      // Create short noise buffer
      const duration = 0.12
      const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        // White noise
        data[i] = (Math.random() * 2 - 1) * 0.8
      }

      const noise = ctx.createBufferSource()
      noise.buffer = buffer

      // Band-pass filter for a cyber glitch timbre
      const filter = ctx.createBiquadFilter()
      filter.type = "bandpass"
      filter.frequency.setValueAtTime(2000 + Math.random() * 2000, ctx.currentTime)
      filter.Q.setValueAtTime(8, ctx.currentTime)

      const gain = ctx.createGain()
      const peak = Math.max(0.0001, Math.min(vol ?? 0.2, 1))
      const { stopAt } = applyEnvelope(gain, ctx, peak, 0.002, 0.12)

      noise.connect(filter).connect(gain).connect(ctx.destination)
      noise.start()
      noise.stop(stopAt)
    },
    [ensureCtx],
  )

  return { playTyping, playBeep, playGlitch }
}
