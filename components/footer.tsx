"use client"

import { Github, Linkedin, Mail, ExternalLink, Heart, Instagram } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border py-16 px-4 sm:px-6 lg:px-8 animate-fade-in-up"> 
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="animate-slide-in-left">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-3 hover:scale-105 transition-transform duration-300">
              Raish Ansari
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Full Stack Developer | Problem Solver | Continuous Learner
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-slide-in-left" style={{ animationDelay: "0.1s" }}>
            <h4 className="font-semibold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {["about", "projects", "contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    className="text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group"
                  >
                    <ExternalLink
                      size={16}
                      className="group-hover:scale-110 group-hover:translate-x-1 transition-all"
                    />
                    <span className="capitalize font-medium">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="animate-slide-in-left" style={{ animationDelay: "0.2s" }}>
            <h4 className="font-semibold mb-6 text-lg">Connect</h4>
            <div className="flex gap-4">
              {[
                { href: "https://github.com/raishbih7/", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
                { href: "https://www.instagram.com/alaric_55?igsh=MTk1cGJnaWVvdGlmZA=", icon: Instagram, label: "Instagram" },
                { href: "mailto:raishbih@gmail.com", icon: Mail, label: "Email" },
              ].map((social, idx) => {
                const Icon = social.icon
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="p-3 rounded-lg bg-muted hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/50 group"
                    aria-label={social.label}
                  >
                    <Icon size={20} className="group-hover:rotate-12 transition-transform" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              © {currentYear} Raish Ansari. Made with <Heart size={16} className="text-accent animate-pulse" /> All
              rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors font-medium">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors font-medium">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
