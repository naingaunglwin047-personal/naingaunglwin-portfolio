"use client"

import { portfolioConfig } from "@/config/portfolio"
import { Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { socials, name } = portfolioConfig

  return (
    <footer className="w-full border-t border-border/40 py-12 bg-background/50">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-bold tracking-tight text-gradient">NAL.dev</span>
          <p className="text-xs text-muted-foreground text-center md:text-left">
            Designed & Built with Next.js, Tailwind, & Framer Motion.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {/* {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
          )} */}
          {/* {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          )} */}
          {/* {socials.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
              aria-label="Twitter Profile"
            >
              <Twitter className="h-5 w-5" />
            </a>
          )} */}
          <a
            href={`mailto:${socials.email}`}
            className="p-2 rounded-full bg-accent/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
            aria-label="Email Me"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground text-center md:text-right">
          &copy; {currentYear} {name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
