"use client"

import { Code2, Database, Globe } from "lucide-react"

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming Languages",
      skills: ["C++", "Java", "Python"],
    },
    {
      icon: Globe,
      title: "Web Technologies",
      skills: ["HTML", "CSS", "PHP", "JavaScript", "TypeScript", "React", "Next.js"],
    },
    {
      icon: Database,
      title: "Database",
      skills: ["MySQL", "PostgreSQL", "MongoDB"],
    },
  ]

  return (
    <section id="skills" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Expertise</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Technical Skills</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="p-8 rounded-xl bg-card border border-border hover:border-primary overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 group animate-scale-in hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-6 p-4 w-fit rounded-lg bg-primary/10 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110">
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-semibold mb-6 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground transition-all duration-300 cursor-default hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
