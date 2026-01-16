"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Trophy, Target, Users } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    title: "99.15 Percentile",
    description: "MAH MCA CET",
  },
  {
    icon: Target,
    title: "NCC JUO",
    description: "Junior Under Officer",
  },
  {
    icon: Users,
    title: "Team Captain",
    description: "Kabaddi - 3 years",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About</h2>
          <div className="w-20 h-1 bg-primary mb-12" />

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I am an MCA student at VJTI Mumbai with a strong foundation in Statistics and Data Analytics. I have
                experience in SQL, Python, PySpark and Machine Learning.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I enjoy solving business problems using data modeling, ETL pipelines and visualization. I am looking for
                Data Analyst / Data Science roles where I can contribute my analytical skills and passion for turning
                raw data into actionable insights.
              </p>
            </div>

            <div className="grid gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="p-3 rounded-lg bg-primary/10">
                    <achievement.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
