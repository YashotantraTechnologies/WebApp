"use client"

import { motion } from "framer-motion"
import { Linkedin, Github, Twitter } from "lucide-react"

const skills = [
  "Solidity",
  "Rust",
  "React / Next.js",
  "Node.js",
  "Cross-chain Protocols",
  "DeFi Architecture",
  "Android Native",
  "iOS Swift",
]

export function Founder() {
  return (
    <section id="founder" className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Leadership
          </span>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Meet the Founder
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-strong mx-auto max-w-4xl rounded-2xl p-8 md:p-12 border border-border/50"
        >
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 md:h-40 md:w-40">
                <span className="text-4xl font-bold text-primary md:text-5xl">SW</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-foreground md:text-3xl">
                Suraj Waghmare
              </h3>
              <p className="mt-1 text-base font-medium text-primary">
                Director & Senior Blockchain Developer
              </p>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                With deep expertise in Solidity, Rust, and Cross-chain protocols, Suraj leads
                Yashotantra Technologies with a vision to bridge the gap between decentralized
                infrastructure and real-world enterprise solutions. His experience spans DeFi
                protocols, enterprise mobility, and scalable web architectures.
              </p>

              {/* Skills */}
              <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-primary/15 px-3 py-1.5 text-xs font-semibold text-primary/90 border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Social */}
              <div className="mt-8 flex justify-center gap-3 md:justify-start">
                {[
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Github, label: "GitHub" },
                  { icon: Twitter, label: "Twitter" },
                ].map((social) => (
                  <button
                    key={social.label}
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-primary/5 text-primary transition-all hover:from-primary/25 hover:to-primary/10 border border-primary/20"
                  >
                    <social.icon className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
