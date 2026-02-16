"use client"

import { motion } from "framer-motion"
import { ExternalLink, Layers, Car, Box } from "lucide-react"

const projects = [
  {
    icon: Layers,
    title: "Bima DeFi",
    category: "Blockchain / DeFi",
    description:
      "A decentralized insurance protocol enabling peer-to-peer coverage for crypto assets. Built with Solidity smart contracts and a React-based frontend for seamless user interaction.",
    tags: ["Solidity", "React", "Web3.js", "Hardhat"],
    color: "from-indigo-500/20 to-indigo-600/5",
  },
  {
    icon: Car,
    title: "Automobile Lifecycle Management",
    category: "Enterprise / Blockchain",
    description:
      "End-to-end vehicle lifecycle tracking system using blockchain for tamper-proof records. From manufacturing to ownership transfers and maintenance history.",
    tags: ["Hyperledger", "Node.js", "React", "PostgreSQL"],
    color: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    icon: Box,
    title: "Blockchain Batch Control Systems",
    category: "Supply Chain / Blockchain",
    description:
      "Industrial batch processing and supply chain management powered by distributed ledger technology. Real-time tracking with immutable audit trails.",
    tags: ["Solidity", "Express.js", "MongoDB", "Docker"],
    color: "from-amber-500/20 to-amber-600/5",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Our Work
          </span>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Project Gallery
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            A showcase of our most impactful blockchain and enterprise solutions,
            built with cutting-edge technology and production-grade standards.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className="glass-strong group flex flex-col overflow-hidden rounded-2xl border border-border/50 transition-all hover:border-primary/30"
            >
              {/* Card header gradient */}
              <div
                className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.color} transition-transform group-hover:scale-105`}
              >
                <project.icon className="h-16 w-16 text-foreground/50 transition-transform group-hover:scale-110" />
              </div>

              <div className="flex flex-1 flex-col p-8">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  {project.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary/80 border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3 hover:text-foreground">
                  View Case Study
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
