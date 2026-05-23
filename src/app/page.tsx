"use client"

import * as React from "react"
import { AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { SkillsSection } from "@/components/sections/skills"
import { ProjectsSection } from "@/components/sections/projects"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import { TooltipProvider } from "@/components/ui/tooltip"
import { PortfolioPreloader } from "@/components/portfolio-preloader"
import { ScrollToTop } from "@/components/scroll-to-top" // [UPDATED]

export default function Home() {
  const [isLoading, setIsLoading] = React.useState(true)

  return (
    <TooltipProvider>
      <AnimatePresence mode="wait">
        {isLoading && (
          <PortfolioPreloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <div
        className={`flex min-h-screen flex-col transition-opacity duration-1000 ease-out ${isLoading ? "h-screen overflow-hidden opacity-0" : "opacity-100"
          }`}
      >
        <Navbar />
        <main className="flex-1 flex flex-col">
          <HeroSection isLoading={isLoading} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />

        {/* GLOBAL HOVER INTERCEPT ACTION CONTROL */}
        <ScrollToTop /> {/* [UPDATED] */}
      </div>
    </TooltipProvider>
  )
}