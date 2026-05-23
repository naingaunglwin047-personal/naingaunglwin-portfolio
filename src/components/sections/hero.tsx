"use client"

import { portfolioConfig } from "@/config/portfolio"
import { motion } from "framer-motion"
import { ArrowRight, FolderGit2, Mail, Terminal, Sparkles, Code2 } from "lucide-react"
import { CanvasParticles } from "@/components/canvas-particles"
import { Button } from "@/components/ui/button"
import { DownloadCVButton } from "../download-cv-button"

interface HeroSectionProps {
  isLoading: boolean
}

export function HeroSection({ isLoading }: HeroSectionProps) {
  const { name, title, tagline, socials } = portfolioConfig

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const sideSlideVariants = {
    hidden: { x: -40, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 16 },
    },
  } as const

  const deckVariants = {
    hidden: { x: 50, opacity: 0, scale: 0.95 },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 60, damping: 18, delay: 0.3 },
    },
  } as const

  const handleScrollTo = (id: string) => {
    const targetId = id.startsWith("#") ? id : `#${id}`
    const el = document.querySelector(targetId)
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen xl:min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      <CanvasParticles />

      {/* Background Glows */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse duration-[6000ms]" />

      <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-6xl w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          // Listens to global loading first, then shifts into a multi-scroll viewport trigger
          animate={isLoading ? "hidden" : undefined}
          whileInView={isLoading ? undefined : "visible"}
          viewport={{ once: false, margin: "-100px" }}
          className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* LEFT PANEL */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
            {/* Deployment Badge Pill */}
            <motion.div
              variants={sideSlideVariants}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-border bg-muted/40 text-muted-foreground text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm"
            >
              <span className="flex h-1.5 w-1.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              Active Framework Deployments 2026
            </motion.div>

            {/* Core Header Sizing Matrix */}
            <div className="space-y-3 max-w-2xl">
              <motion.p
                variants={sideSlideVariants}
                className="text-sm font-bold tracking-wider text-primary uppercase"
              >
                Creative Engineer Portfolio
              </motion.p>

              <motion.h1
                variants={sideSlideVariants}
                className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]"
              >
                Building products with <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">fluid architecture.</span>
              </motion.h1>
            </div>

            <motion.p
              variants={sideSlideVariants}
              className="max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground/90 font-medium"
            >
              Hi, I'm <span className="text-foreground font-semibold">{name}</span> — {tagline}
            </motion.p>

            {/* Core Navigation Triggers */}
            <motion.div
              variants={sideSlideVariants}
              className="flex flex-wrap gap-4 w-full sm:w-auto pt-2"
            >
              <Button
                size="lg"
                className="rounded-xl shadow-md hover:shadow-indigo-500/10 bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 group px-7"
                onClick={() => handleScrollTo("projects")}
              >
                Inspect Portfolio
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <DownloadCVButton />

              <Button
                size="lg"
                variant="outline"
                className="rounded-xl bg-background/40 backdrop-blur-sm border-border hover:bg-accent/40 px-7 transition-all duration-200"
                onClick={() => handleScrollTo("contact")}
              >
                Initialize Talk
              </Button>
            </motion.div>

            {/* Social Connect Matrix Channels */}
            <motion.div variants={sideSlideVariants} className="flex items-center gap-3 mt-4 pt-4 border-t border-border/40 w-full max-w-md">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/60 mr-2">Channels:</span>
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg border border-border/60 bg-muted/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
                  aria-label="GitHub Link"
                >
                  <FolderGit2 className="h-4 w-4" />
                </a>
              )}
              <a
                href={`mailto:${socials.email}`}
                className="p-2.5 rounded-lg border border-border/60 bg-muted/20 hover:bg-accent/40 text-muted-foreground hover:text-foreground transition-all duration-200"
                aria-label="Email Link"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT PANEL: IDE Terminal Mockup */}
          <motion.div
            variants={deckVariants}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition duration-1000" />

              <div className="relative rounded-2xl border border-border/80 bg-zinc-950/90 text-zinc-400 p-5 shadow-2xl backdrop-blur-xl font-mono text-xs leading-relaxed">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800/60 mb-4">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/40 border border-rose-500/20" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/40 border border-amber-500/20" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/40 border border-emerald-500/20" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 font-medium">
                    <Terminal className="h-3.5 w-3.5 text-zinc-500" />
                    <span>bash // core-profile</span>
                  </div>
                </div>

                <div className="space-y-3.5 text-zinc-300">
                  <p className="text-zinc-500"># Querying architectural stack information...</p>

                  <div className="flex items-start gap-2">
                    <span className="text-emerald-500">➜</span>
                    <p>
                      <span className="text-blue-400 font-bold">developer.identity:</span>{" "}
                      <span className="text-zinc-400">"{name}"</span>
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="text-emerald-500">➜</span>
                    <p>
                      <span className="text-blue-400 font-bold">developer.focus:</span>{" "}
                      <span className="text-purple-400">["{title}"]</span>
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/40 space-y-1">
                    <p className="text-zinc-500 flex items-center gap-1">
                      <Code2 className="h-3 w-3 text-indigo-400" /> System Metrics:
                    </p>
                    <p className="text-zinc-400 text-[11px]">
                      • UI Engine: Next.js + Tailwind CSS<br />
                      • Animation Pipeline: Framer Motion v11<br />
                      • Design Strategy: System Fluidity
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 text-zinc-500 text-[11px]">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400/80 animate-spin duration-10000" />
                    <span>Ready for inbound client parameters...</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Modern Scroll Mouse Button Indicator */}
      <motion.div
        initial="hidden"
        animate={isLoading ? "hidden" : undefined}
        whileInView={isLoading ? undefined : "visible"}
        viewport={{ once: false, margin: "-20px" }}
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.4 } }
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
        onClick={() => handleScrollTo("about")}
      >
        <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground/60 group-hover:text-primary transition-colors">
          SCROLL
        </span>
        <div className="w-[24px] h-[40px] rounded-full border-2 border-muted-foreground/30 group-hover:border-primary/50 flex justify-center p-1.5 transition-colors backdrop-blur-sm bg-background/20">
          <motion.div
            animate={{
              y: [0, 12, 0],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut"
            }}
            className="w-1 h-1.5 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors"
          />
        </div>
      </motion.div>
    </section>
  )
}