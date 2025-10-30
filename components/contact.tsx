"use client"

import type React from "react"

import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "raishbih@gmail.com",
      href: "mailto:raishbih@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 8340634737",
      href: "tel:+918340634737",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Katihar, Bihar, India",
      href: "#",
    },
  ]

  return (
    <section
      id="contact"
      className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/10 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-block">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">Let's Connect</span>
            <h2 className="text-5xl lg:text-6xl font-bold mt-2 mb-4">Get In Touch</h2>
            <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="animate-slide-in-left">
              <p className="text-xl text-muted-foreground leading-relaxed">
                I'm always interested in hearing about new projects and opportunities. Feel free to reach out and let's
                create something amazing together!
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <a
                    key={idx}
                    href={info.href}
                    className="flex items-start gap-6 p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 group hover:shadow-lg hover:shadow-primary/20 animate-slide-in-left"
                    style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
                  >
                    <div className="p-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-110">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {info.title}
                      </h3>
                      <p className="text-primary hover:text-accent transition-colors font-medium">{info.content}</p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 animate-scale-in hover:shadow-lg hover:shadow-primary/20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-3">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/20 font-medium"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/20 font-medium"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-all duration-300 focus:shadow-lg focus:shadow-primary/20 resize-none font-medium"
                  placeholder="Your message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-semibold hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 group"
              >
                {submitted ? (
                  <>
                    <CheckCircle size={20} className="group-hover:scale-110 transition-transform" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
