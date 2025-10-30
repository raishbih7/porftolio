"use client"

import { GraduationCap, Calendar } from "lucide-react"

export default function Education() {
  const education = [
    {
      degree: "BCA (Bachelor of Computer Applications)",
      institution: "AL-KARIM UNIVERSITY",
      year: "2022 - Pursuing",
      status: "In Progress",
    },
    {
      degree: "12th Grade",
      institution: "BSEB (Bihar School Examination Board)",
      year: "2017",
      percentage: "50.8%",
    },
    {
      degree: "10th Grade",
      institution: "BSEB (Bihar School Examination Board)",
      year: "2015",
      percentage: "54.4%",
    },
  ]

  return (
    <section
      id="education"
      className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/10 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Learning</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Education</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 group animate-slide-in-left"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-110">
                  <GraduationCap size={28} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{edu.degree}</h3>
                  <p className="text-primary font-semibold mb-4">{edu.institution}</p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-lg">
                      <Calendar size={16} />
                      <span className="text-sm font-medium">{edu.year}</span>
                    </div>
                    {edu.percentage && (
                      <span className="px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-semibold text-sm hover:shadow-lg hover:shadow-red-500/30 transition-all">
                        {edu.percentage}
                      </span>
                    )}
                    {edu.status && (
                      <span className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-secondary text-accent-foreground font-semibold text-sm hover:shadow-lg hover:shadow-accent/30 transition-all">
                        {edu.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
