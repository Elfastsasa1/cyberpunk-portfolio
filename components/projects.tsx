"use client"

import ProjectCard from "./project-card"

const projects = [
  {
    title: "Mojosemi E-Payment System",
    role: "Lead Developer",
    stack: ["React", "Electron", "Node.js", "PostgreSQL"],
    url: "https://example.com/mojosemi",
    repo: "https://github.com/Elfastsasa1",
  },
  {
    title: "Betty App",
    role: "Backend Engineer",
    stack: ["REST", "Node.js", "Multi-tenancy", "Docker"],
    url: "https://example.com/betty",
    repo: "https://github.com/Elfastsasa1",
  },
  {
    title: "Selasih Library System",
    role: "Auditor",
    stack: ["Security", "Performance", "Django"],
    url: "https://example.com/selasih",
    repo: "https://github.com/Elfastsasa1",
  },
  {
    title: "VS Labs AI",
    role: "Fullstack",
    stack: ["Next.js", "AI", "SaaS"],
    url: "https://example.com/vslabs",
    repo: "https://github.com/Elfastsasa1",
  },
  {
    title: "Atap Kreatif Indonesia",
    role: "Engineer",
    stack: ["Sales", "Booking", "Laravel"],
    url: "https://example.com/atakreatif",
    repo: "https://github.com/Elfastsasa1",
  },
  {
    title: "Satu Jalur Kreatif",
    role: "Architect",
    stack: ["ERP", "HRIS", "Warehouse"],
    url: "https://example.com/satujalur",
    repo: "https://github.com/Elfastsasa1",
  },
  {
    title: "Cerulean Studio",
    role: "MarTech Engineer",
    stack: ["MeetGeek", "Automation", "Next.js"],
    url: "https://example.com/cerulean",
    repo: "https://github.com/Elfastsasa1",
  },
]

export default function Projects() {
  return (
    <div className="container mx-auto max-w-6xl px-6">
      <h2 className="font-headings text-2xl md:text-3xl mb-6 text-neon-yellow glitch-soft">Experience & Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  )
}
