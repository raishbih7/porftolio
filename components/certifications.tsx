"use client"

import { Calendar, Trophy } from "lucide-react"

export default function Certifications() {
  const certifications = [
    {
      title: "IBM Data Visualization",
      issuer: "School of Information Technology & Management (SITM)",
      date: "January 2025",
      description: "Comprehensive training in data visualization techniques and tools.",
    },
    {
      title: "Hardware Technology",
      issuer: "SKILL INDIA (PMKVY)",
      date: "2018",
      description: "Professional certification in hardware technology and maintenance.",
    },
  ]

  return (
    <section id="certifications" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Achievements</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Certifications</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 group animate-scale-in hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-110">
                  <Trophy size={28} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{cert.title}</h3>
                  <p className="text-primary font-semibold text-sm">{cert.issuer}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground mb-4 bg-primary/10 px-3 py-1 rounded-lg w-fit">
                <Calendar size={16} />
                <span className="text-sm font-medium">{cert.date}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
