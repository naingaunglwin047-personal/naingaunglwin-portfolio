"use client"

import * as React from "react"
import { portfolioConfig } from "@/config/portfolio"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Mail, Send } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  const { socials } = portfolioConfig
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitSuccess, setSubmitSuccess] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = React.useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validate = () => {
    let isValid = true
    const newErrors = { name: "", email: "", message: "" }

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
      isValid = false
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
      isValid = false
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitSuccess(true)
    setFormData({ name: "", email: "", subject: "", message: "" })

    setTimeout(() => {
      setSubmitSuccess(false)
    }, 5000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  } as const

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Glow Background */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Get in Touch</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground/90 max-w-md mx-auto">
            Have a project in mind or want to talk about developer opportunities? Drop a message!
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          // FIXED: once: false enables animations to reset and re-fire when moving back up/down the page
          viewport={{ once: false, margin: "-100px" }}
          className="grid md:grid-cols-5 gap-8 items-start"
        >
          {/* Contact Details Card */}
          <motion.div variants={itemVariants} className="md:col-span-2 space-y-4">
            <Card className="glass border-border/40 p-6 shadow-sm h-full">
              <h3 className="text-lg font-bold tracking-tight mb-4 text-foreground">Contact Info</h3>
              <div className="flex flex-col gap-6">
                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-muted-foreground uppercase">Email Address</span>
                    <a
                      href={`mailto:${socials.email}`}
                      className="text-sm font-semibold hover:text-primary transition-colors text-foreground"
                    >
                      {socials.email}
                    </a>
                  </div>
                </div>

                {/* Social Networks */}
                <div>
                  <span className="block text-xs font-bold text-muted-foreground uppercase mb-3">Connect Online</span>
                  <div className="flex items-center gap-3">
                    {socials.github && (
                      <a
                        href={socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full border border-border/40 bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
                        aria-label="GitHub Profile"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                    {socials.linkedin && (
                      <a
                        href={socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full border border-border/40 bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
                        aria-label="LinkedIn Profile"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                    {socials.twitter && (
                      <a
                        href={socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full border border-border/40 bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
                        aria-label="Twitter Profile"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div variants={itemVariants} className="md:col-span-3">
            <Card className="glass border-border/40 p-6 shadow-sm relative overflow-hidden">
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-background/95 flex flex-col items-center justify-center text-center p-6 z-10"
                  >
                    <CheckCircle2 className="h-14 w-14 text-emerald-500 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-foreground/80">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`rounded-xl border-border/60 ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    />
                    {errors.name && (
                      <span className="text-[10px] font-semibold text-destructive">{errors.name}</span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-foreground/80">
                      Your Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className={`rounded-xl border-border/60 ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
                    />
                    {errors.email && (
                      <span className="text-[10px] font-semibold text-destructive">{errors.email}</span>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-xs font-bold text-foreground/80">
                    Subject (Optional)
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Collaboration Opportunity"
                    className="rounded-xl border-border/60"
                  />
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-foreground/80">
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello! I would love to discuss a project..."
                    className={`rounded-xl border-border/60 resize-none ${errors.message ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  />
                  {errors.message && (
                    <span className="text-[10px] font-semibold text-destructive">{errors.message}</span>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl shadow-md hover:shadow-lg hover:bg-primary/95 transition-all py-5 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-background border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}