"use client"

import Image from "next/image"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  const handleContactClick = () => {
    const element = document.getElementById("contact")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="pt-20 pb-32 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center bg-gradient-to-b from-background via-background to-card/30"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/20 transition-all duration-300 hover:scale-105">
                Software Developer
              </span>
            </div>

            {/* Main Heading */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-foreground">Raish</span>
                <span className="block text-foreground">Ansari</span>
                <span className="block h-2 w-24 mx-auto lg:mx-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full mt-4 animate-glow"></span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                Product Designer and Developer, based in Katihar. Specialized in building scalable web solutions with
                modern technologies.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <button
                onClick={handleContactClick}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 group"
              >
                Get in Touch <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#projects"
                className="px-8 py-4 border-2 border-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300 text-center hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
              >
                View My Work
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              {[
                { href: "https://github.com/raishbih7/", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:raishbih@gmail.com", icon: Mail, label: "Email" },
              ].map((social, idx) => {
                const Icon = social.icon
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="p-3 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/50 group"
                    aria-label={social.label}
                  >
                    <Icon size={20} className="group-hover:rotate-12 transition-transform" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right Side - Profile Image Area (Now visible on all devices) */}
          <div className="flex items-center justify-center animate-float mt-10 lg:mt-0">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 rounded-3xl blur-3xl animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl backdrop-blur-xl border-2 border-primary/30 hover:border-primary/60 transition-all duration-300 shadow-2xl"></div>

              {/* Profile Image */}
              <div className="absolute inset-4 flex items-center justify-center bg-gradient-to-br from-card to-background rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300">
                <Image
                  src="/chinar.jpg"
                  alt="Raish Ansari"
                  width={400}
                  height={400}
                  className="object-cover w-full h-full rounded-2xl transform group-hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-16 sm:mt-24 animate-fade-in-up text-center" style={{ animationDelay: "0.6s" }}>
          {[
            { number: "5+", label: "Projects Completed" },
            { number: "1+", label: "Years Experience" },
            { number: "100%", label: "Client Satisfaction" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 rounded-xl bg-card border border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group"
              style={{ animationDelay: `${0.6 + idx * 0.1}s` }}
            >
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                {stat.number}
              </div>
              <p className="text-muted-foreground mt-2 text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
