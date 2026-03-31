"use client"

const techs: { name: string; snippet: string }[] = [
  { name: "JavaScript", snippet: "const future = AI + Blockchain" },
  { name: "TypeScript", snippet: "type Cyber<T> = { neon: T }" },
  { name: "Python", snippet: "def synth(code): return code*2" },
  { name: "PHP/Laravel", snippet: "$neon = Illuminate::glow();" },
  { name: "Django", snippet: "urlpatterns += neon_paths" },
  { name: "Node.js", snippet: "process.env.CYBER = 'ON'" },
  { name: "React/Next.js", snippet: "useEffect(()=>hack(),[])" },
  { name: "Docker", snippet: "FROM neon:base" },
  { name: "AWS/Azure", snippet: "deploy(infra.cloud())" },
  { name: "Prisma", snippet: "model Neon { id Int @id }" },
  { name: "Smart Contracts", snippet: "contract Neon { }" },
  { name: "AI Integration", snippet: "const synth = ai.generate()" },
]

export default function TechStack() {
  return (
    <div className="container mx-auto max-w-6xl px-6">
      <h2 className="font-headings text-2xl md:text-3xl mb-8 text-neon-yellow glitch-soft">Tech Stack</h2>
      <div className="relative mx-auto h-[360px] max-w-[360px]">
        <div className="neon-hex rotate-slow" />
        <ul className="absolute inset-0 grid place-items-center">
          {techs.map((t, i) => (
            <li
              key={t.name}
              style={{
                transform: `rotate(${(360 / techs.length) * i}deg) translateY(-150px) rotate(-${(360 / techs.length) * i}deg)`,
              }}
              className="absolute text-xs md:text-sm text-neon-cyan hover:text-neon-yellow transition-colors"
              title={t.snippet}
            >
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
