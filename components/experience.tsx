"use client"

import { Briefcase, Calendar, CheckCircle2 } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      company: "Lava International Ltd.",
      position: "Assembly Line Manager",
      period: "June 2018 - July 2019",
      description:
        "Supervised production processes to ensure efficient workflow and timely delivery. Managed team coordination and quality assurance.",
      responsibilities: [
        "Supervised production processes",
        "Ensured efficient workflow",
        "Managed timely delivery",
        "Coordinated with team members",
      ],
    },
  ]

  return (
    <section id="experience" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Career</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Work Experience</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 animate-fade-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-110">
                  <Briefcase size={28} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-3xl font-bold group-hover:text-primary transition-colors">{exp.position}</h3>
                  <p className="text-primary font-semibold text-lg mt-1">{exp.company}</p>
                </div>
                <div className="flex items-center gap-2 text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30 px-4 py-2 rounded-lg">
                  <Calendar size={18} />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">{exp.description}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {exp.responsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{resp}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
