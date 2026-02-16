"use client"

import { motion } from "framer-motion"
import {
  Globe,
  Smartphone,
  Apple,
  Layers,
  Shield,
  Zap,
} from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    subtitle: "React / Next.js / Node.js",
    description:
      "Enterprise-grade web applications built with modern frameworks. Server-side rendering, static generation, and edge computing for blazing performance.",
    features: ["Next.js App Router", "Tailwind CSS", "PostgreSQL / MongoDB", "REST & GraphQL APIs"],
  },
  {
    icon: Smartphone,
    title: "Android Development",
    subtitle: "Native / TWA / React Native",
    description:
      "High-performance Android applications from native Kotlin to cross-platform React Native. PWA-to-APK packaging via Trusted Web Activity.",
    features: ["Kotlin & Java", "Jetpack Compose", "TWA Packaging", "Play Store Deployment"],
  },
  {
    icon: Apple,
    title: "iOS Development",
    subtitle: "Swift / SwiftUI / React Native",
    description:
      "Pixel-perfect iOS applications designed for the Apple ecosystem. From consumer apps to enterprise mobility solutions.",
    features: ["Swift & SwiftUI", "Core Data", "App Store Optimization", "TestFlight CI/CD"],
  },
  {
    icon: Layers,
    title: "Blockchain Solutions",
    subtitle: "Solidity / Rust / Cross-chain",
    description:
      "Decentralized applications, smart contracts, and DeFi protocols. Full-stack Web3 development with auditing and security best practices.",
    features: ["Smart Contracts", "DeFi Protocols", "NFT Platforms", "Cross-chain Bridges"],
  },
  {
    icon: Shield,
    title: "Security Auditing",
    subtitle: "Smart Contract / Web App",
    description:
      "Comprehensive security reviews for blockchain protocols and web applications. Penetration testing and vulnerability assessments.",
    features: ["Code Audits", "Pen Testing", "Vulnerability Reports", "Best Practice Guides"],
  },
  {
    icon: Zap,
    title: "DevOps & Cloud",
    subtitle: "AWS / GCP / Docker",
    description:
      "Infrastructure automation, CI/CD pipelines, and cloud architecture. Scalable and reliable deployments for production workloads.",
    features: ["Docker & K8s", "GitHub Actions", "AWS / GCP", "Monitoring & Alerts"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Services() {
  return (
    <section id="services" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            What We Do
          </span>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Full-Stack Digital Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Our collection of tech services spans every stage of the digital transformation
            process, from ideation to deployment and beyond.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group glass-strong rounded-2xl p-8 transition-all hover:border-primary/30 border-border/50"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary/30 group-hover:to-primary/10 transition-all">
                <service.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
              <p className="mt-2 text-sm font-semibold text-primary">{service.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary/80"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
