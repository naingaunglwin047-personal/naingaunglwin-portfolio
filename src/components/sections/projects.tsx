"use client"

import * as React from "react"
import { portfolioConfig, Project } from "@/config/portfolio"
import { motion, AnimatePresence } from "framer-motion"
import { Info } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const gradients = [
  "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)",
  "linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)",
  "linear-gradient(135deg, #f43f5e 0%, #d946ef 50%, #6366f1 100%)",
]

export function ProjectsSection() {
  const { projects } = portfolioConfig
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)
  const [activeTag, setActiveTag] = React.useState<string | null>(null)

  const allTags = React.useMemo(() => {
    const tags = new Set<string>()
    projects.forEach((p) => p.tags.forEach((t) => tags.add(t)))
    return Array.from(tags)
  }, [projects])

  const filteredProjects = React.useMemo(() => {
    if (!activeTag) return projects
    return projects.filter((p) => p.tags.includes(activeTag))
  }, [projects, activeTag])

  // Scroll Orchestration: Controls staggering specifically when scrolling into view
  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05,
      },
    },
  }

  // RESTORED: Premium fluid glide variant properties
  const scrollResponsiveVariants = {
    initial: {
      opacity: 0,
      y: 25,
      scale: 0.96,
      filter: "blur(6px)",
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.65,
        ease: [0.215, 0.61, 0.355, 1],
      }
    },
    exit: {
      opacity: 0,
      scale: 0.96,
      filter: "blur(3px)",
      transition: { duration: 0.25, ease: "easeInOut" }
    }
  } as const

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Featured Projects</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground/90 max-w-md mx-auto">
            A curated selection of applications representing full-stack architectures, real-time sync, and fluid UIs.
          </p>
        </div>

        {/* Dynamic Tag Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <Button
            variant={activeTag === null ? "default" : "outline"}
            size="sm"
            className="rounded-full px-4 text-xs font-semibold"
            onClick={() => setActiveTag(null)}
          >
            All Work
          </Button>
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={activeTag === tag ? "default" : "outline"}
              size="sm"
              className="rounded-full px-4 text-xs font-semibold"
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </Button>
          ))}
        </div>

        {/* Project Cards Grid Container */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-80px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const gradient = gradients[idx % gradients.length]
              return (
                <motion.div
                  layout="position"
                  key={project.title}
                  variants={scrollResponsiveVariants}
                  transition={{
                    layout: { duration: 0.55, ease: [0.25, 1, 0.5, 1] }
                  }}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="h-full"
                >
                  <Card
                    className="group h-full flex flex-col glass hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-lg overflow-hidden cursor-pointer"
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Visual Card Header */}
                    <div
                      className="w-full h-44 relative flex items-center justify-center overflow-hidden"
                      style={{ background: gradient }}
                    >
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                      <div className="absolute w-24 h-24 bg-white/10 rounded-full blur-md group-hover:scale-125 transition-transform duration-500" />

                      <span className="text-white text-lg font-extrabold tracking-wider uppercase drop-shadow-md px-4 text-center">
                        {project.title.split("-")[0].trim()}
                      </span>

                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                        <Button size="sm" className="rounded-full bg-white text-black hover:bg-white/90">
                          <Info className="h-4 w-4 mr-1.5" /> Details
                        </Button>
                      </div>
                    </div>

                    <CardContent className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-base font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground mb-4 line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-semibold bg-secondary text-secondary-foreground border border-border/40"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold bg-muted text-muted-foreground border border-dashed border-border">
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal Dialog */}
      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-md border border-border/60 shadow-xl rounded-2xl p-6">
          {selectedProject && (
            <>
              <DialogHeader className="mb-4">
                <DialogTitle className="text-xl md:text-2xl font-bold tracking-tight text-foreground flex items-center justify-between">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm font-semibold text-primary/80 mt-1">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-foreground mb-2">Project Overview</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {selectedProject.detailedDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-foreground mb-2">Key Features</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {selectedProject.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-foreground/95">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-foreground mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-primary text-primary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/30">
                  {selectedProject.githubUrl && (
                    <Button variant="outline" size="sm" className="rounded-full" onClick={() => window.open(selectedProject.githubUrl, "_blank", "noreferrer")}>
                      Code Repository
                    </Button>
                  )}
                  {selectedProject.liveUrl && (
                    <Button size="sm" className="rounded-full" onClick={() => window.open(selectedProject.liveUrl, "_blank", "noreferrer")}>
                      View Live Demo
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}