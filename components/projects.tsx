"use client"

import { ExternalLink, Github, ArrowUpRight } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Students Management System",
      description: "A comprehensive system for managing student records, attendance, and academic performance.",
      technologies: ["PHP", "MySQL", "HTML", "CSS"],
      link: "#",
      github: "#",
      color: "from-primary to-secondary",
    },
    {
      title: "Medical Lab Management System",
      description: "An efficient system for managing lab tests, reports, and patient information.",
      technologies: ["PHP", "MySQL", "JavaScript"],
      link: "#",
      github: "#",
      color: "from-secondary to-accent",
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio showcasing projects and skills with smooth animations.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide React"],
      link: "#",
      github: "#",
      color: "from-accent to-primary",
    },
  ]

  return (
    <section
      id="projects"
      className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/10 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Portfolio</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Featured Projects</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-xl bg-card border border-border hover:border-primary overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 animate-scale-in hover:scale-105 flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-1 bg-gradient-to-r ${project.color}`}></div>

              <div className="p-8 h-full flex flex-col">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors flex items-start justify-between">
                  {project.title}
                  <ArrowUpRight
                    size={20}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </h3>
                <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">{project.description}</p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 pt-4 border-t border-border">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-primary hover:text-accent transition-all duration-300 hover:scale-110 font-medium"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm">View</span>
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-primary hover:text-accent transition-all duration-300 hover:scale-110 font-medium"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
