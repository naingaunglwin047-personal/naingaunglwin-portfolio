"use client"

import { portfolioConfig } from "@/config/portfolio"
import { motion } from "framer-motion"
import { Cpu } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function SkillsSection() {
  const { skills } = portfolioConfig

  const getCardVariants = (index: number) => {
    const isEven = index % 2 === 0
    return {
      hidden: {
        opacity: 0,
        y: 50,
        x: isEven ? -20 : 20,
        rotateX: 10,
        scale: 0.94,
        filter: "blur(10px)",
      },
      visible: {
        opacity: 1,
        y: 0,
        x: 0,
        rotateX: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: {
          duration: 1.8,
          ease: [0.16, 1, 0.3, 1],
        }
      },
      exit: {
        opacity: 0,
        y: 15,
        scale: 0.97,
        filter: "blur(4px)",
        transition: { duration: 0.35, ease: "easeOut" }
      }
    } as const
  }

  // Text Content Uplift: Staggers text arrivals inside the card container
  const textFadeUpVariants = {
    initial: { opacity: 0, y: 12 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] }
    }
  } as const

  return (
    <section id="skills" className="py-24 bg-accent/5 relative overflow-hidden perspective-[1200px]">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none -z-10 mix-blend-screen" />
      <div className="absolute bottom-12 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none -z-10 mix-blend-screen" />

      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Technical Expertise</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground/90 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            A comprehensive mapping of my engineering tools, programming languages, and operational competencies.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 3.2, 
                delayChildren: 0.2,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((category, idx) => (
            <motion.div
              key={category.title}
              variants={getCardVariants(idx)}
              exit="exit"
              className="h-full origin-bottom"
              whileHover={{
                y: -6,
                scale: 1.015,
                transition: { duration: 0.3, ease: [0.25, 1, 0.5, 1] }
              }}
            >
              <Card className="h-full glass border-border/40 hover:border-primary/30 shadow-sm hover:shadow-[0_12px_30px_-10px_rgba(59,130,246,0.15)] transition-all duration-500 overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <CardHeader className="flex flex-row items-center gap-3 pb-3 border-b border-border/20">
                  <motion.div
                    whileHover={{ rotate: 15 }}
                    className="p-2 rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/20"
                  >
                    <Cpu className="h-5 w-5" />
                  </motion.div>
                  <CardTitle className="text-base font-bold tracking-tight">
                    {category.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="pt-6 flex flex-col gap-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="flex flex-col gap-2">
                      <motion.div
                        variants={textFadeUpVariants}
                        className="flex items-center justify-between text-xs font-semibold"
                      >
                        <span className="text-foreground/90 group-hover:text-foreground transition-colors duration-300">{skill.name}</span>
                        <span className="text-muted-foreground bg-accent/40 px-1.5 py-0.5 rounded text-[10px]">{skill.level}%</span>
                      </motion.div>

                      <div className="w-full h-2 rounded-full bg-accent/35 overflow-hidden p-[1px]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: false }}
                          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 relative"
                        >
                          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.15)_50%,transparent_100%)] w-1/2 h-full animate-[shimmer_2.5s_infinite]" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}