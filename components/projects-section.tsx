"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectChart } from "@/components/project-chart"

const projects = [
  {
    title: "Diabetes Prediction & Health Data Analysis",
    description:
      "Comprehensive health data analysis project working with 2,50,000 health records to predict diabetes using machine learning models.",
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    highlights: [
      "Data cleaning, scaling, SMOTE for class imbalance",
      "EDA using heatmaps and boxplots",
      "Built Logistic Regression and Random Forest models",
      "Evaluated using ROC-AUC and performance metrics",
    ],
    chartData: [
      { name: "Logistic Reg", accuracy: 78 },
      { name: "Random Forest", accuracy: 85 },
      { name: "ROC-AUC", accuracy: 88 },
    ],

    // ✅ ADD YOUR REPO LINK HERE
    githubLink: "https://github.com/AdeshChougale/diabetes-prediction-ml",
  },

  {
    title: "Big Data Sentiment Analysis (10M+ Rows)",
    description:
      "Large-scale sentiment analysis project processing 10 million JSON reviews using distributed computing with PySpark.",
    tech: ["PySpark", "Spark ML", "SQL"],
    highlights: [
      "Built ETL pipeline for 10 million JSON reviews",
      "Tokenization and TF-IDF processing",
      "Handled class imbalance",
      "Trained Logistic Regression model",
    ],
    chartData: [
      { name: "Precision", accuracy: 82 },
      { name: "Recall", accuracy: 79 },
      { name: "F1 Score", accuracy: 84 },
    ],

    // ✅ ADD YOUR REPO LINK HERE
    githubLink: "https://github.com/AdeshChougale/bigdata-sentiment-pyspark",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-20 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Projects
          </h2>
          <div className="w-20 h-1 bg-primary mb-12" />

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group p-6 md:p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-2 mb-6">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    {/* ✅ DYNAMIC GITHUB LINK */}
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={project.githubLink}
                          target="_blank"
                          className="inline-flex items-center gap-2"
                        >
                          <Github className="h-4 w-4" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    <ProjectChart data={project.chartData} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
