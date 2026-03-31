"use client"

import { useRef } from "react"

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null)
  return (
    <div className="container mx-auto max-w-5xl px-6">
      <h2 className="font-headings text-2xl md:text-3xl mb-8 text-neon-yellow glitch-soft">Contact</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <form
          ref={formRef}
          className="glass-panel p-4 rounded-lg border border-neon-cyan/30"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(formRef.current!)
            const subject = encodeURIComponent(`[Portfolio] ${data.get("subject") || "Hello"}`)
            const body = encodeURIComponent(`${data.get("message") || ""}\n\n— ${data.get("name") || "Anonymous"}`)
            window.location.href = `mailto:elfastsasa8@gmail.com?subject=${subject}&body=${body}`
          }}
        >
          <div className="grid gap-3">
            <input name="name" placeholder="Name" className="input-neon" />
            <input name="subject" placeholder="Subject" className="input-neon" />
            <textarea name="message" placeholder="Message" rows={5} className="input-neon" />
            <button className="btn-neon" type="submit">
              Send
            </button>
          </div>
        </form>
        <div className="space-y-4 text-sm">
          <div>
            <span className="text-muted-foreground">Email:</span>{" "}
            <a className="neon-link" href="mailto:elfastsasa8@gmail.com">
              elfastsasa8@gmail.com
            </a>
          </div>
          <div>
            <span className="text-muted-foreground">LinkedIn:</span>{" "}
            <a
              className="neon-link"
              href="https://id.linkedin.com/in/elfast-sasa-128a80275"
              target="_blank"
              rel="noreferrer"
            >
              id.linkedin.com/in/elfast-sasa-128a80275
            </a>
          </div>
          <div>
            <span className="text-muted-foreground">Twitter:</span>{" "}
            <a className="neon-link" href="https://x.com/Elfastsasa1" target="_blank" rel="noreferrer">
              @Elfastsasa1
            </a>
          </div>
          <div>
            <span className="text-muted-foreground">GitHub:</span>{" "}
            <a className="neon-link" href="https://github.com/Elfastsasa1" target="_blank" rel="noreferrer">
              github.com/Elfastsasa1
            </a>
          </div>
          <div className="mt-6">
            <pre className="ascii neon-glow">{`   ____                     _             
  / ___|  _   _   __ _   __| |   ___  _ __ 
  \\___ \\ | | | | / _\` | / _\` |  / _ \\| '__|
   ___) || |_| || (_| || (_| | |  __/| |   
  |____/  \\__,_| \\__,_| \\__,_|  \\___||_|   
       Sugeng Trianto`}</pre>
          </div>
        </div>
      </div>
    </div>
  )
}
