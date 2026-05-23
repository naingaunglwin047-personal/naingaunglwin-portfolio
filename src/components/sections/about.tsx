"use client"

import { portfolioConfig } from "@/config/portfolio"
import { motion } from "framer-motion"
import { Briefcase, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  const { bio, experiences } = portfolioConfig

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6 }
    }
  }

  const headerVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  } as const

  const timelineItemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  } as const

  return (
    <section id="about" className="py-24 bg-accent/5 relative overflow-hidden">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={sectionVariants}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <motion.div variants={headerVariants} className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">About Me</h2>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto md:mx-0 rounded-full mb-6" />
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground/90 max-w-3xl">
              {bio}
            </p>
          </motion.div>

          {/* Timeline Experience */}
          <div>
            <motion.h3
              variants={headerVariants}
              className="text-xl font-bold tracking-tight mb-8 flex items-center justify-center md:justify-start gap-2"
            >
              <Briefcase className="h-5 w-5 text-primary" />
              Work History
            </motion.h3>

            {/* Timeline track wrapper */}
            <div className="relative border-l-2 border-border/60 ml-4 md:ml-6 pl-6 md:pl-8 flex flex-col gap-10">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  variants={timelineItemVariants}
                  className="relative"
                >
                  {/* Timeline bullet */}
                  <span className="absolute -left-[35px] md:-left-[43px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-background border-2 border-primary shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  </span>

                  {/* Card Container */}
                  <Card className="glass shadow-sm hover:shadow-md transition-all duration-300 border-border/40 overflow-hidden">
                    <CardContent className="p-6">
                      {/* Job Title and Metadata */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                        <div>
                          <h4 className="text-lg font-bold tracking-tight text-foreground">{exp.role}</h4>
                          <span className="text-sm font-semibold text-primary">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground bg-accent/30 px-3 py-1 rounded-full w-fit">
                          <Calendar className="h-3 w-3" />
                          {exp.duration}
                        </div>
                      </div>

                      {/* Summary */}
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Key achievements */}
                      <ul className="flex flex-col gap-2">
                        {exp.bulletPoints.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2 text-sm text-foreground/80">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}