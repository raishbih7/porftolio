"use client"

import { Code2, Zap, Target, BookOpen } from "lucide-react"

export default function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description: "Building scalable web applications with modern technologies and best practices.",
    },
    {
      icon: Zap,
      title: "Problem Solving",
      description: "Passionate about analyzing complex problems and finding efficient solutions.",
    },
    {
      icon: Target,
      title: "Career Focused",
      description: "Dedicated to continuous learning and professional growth in software development.",
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description: "Always exploring new technologies and improving my technical skills.",
    },
  ]

  return (
    <section id="about" className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">About Me</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Who I Am</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left - Bio */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a dedicated software developer with a passion for creating efficient and scalable solutions. My
              journey in technology has been driven by a desire to continuously learn and improve my skills.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently pursuing my BCA degree at AL-KARIM UNIVERSITY, I've gained hands-on experience in full-stack
              development, database management, and problem-solving. I believe in writing clean, maintainable code and
              following best practices.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond coding, I'm passionate about traveling, analyzing complex problems, and engaging in programming
              challenges. I'm always eager to take on new projects and collaborate with talented teams.
            </p>
          </div>

          {/* Right - Info Cards */}
          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {[
              {
                title: "Career Objective",
                content:
                  "To grow my skills, work more efficiently, and use my software knowledge to help my organization succeed and keep improving.",
              },
              {
                title: "Location",
                content: "Katihar, Bihar, India",
              },
              {
                title: "Contact",
                content: "Email: raishbih@gmail.com\nPhone: +91 8340634737",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group"
                style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
              >
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground text-sm whitespace-pre-line leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          {highlights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group hover:scale-105"
                style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
              >
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
