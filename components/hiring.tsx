"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Briefcase, MapPin, Clock, Send, ChevronDown, ChevronUp } from "lucide-react"

const jobs = [
  {
    title: "Blockchain Developer",
    location: "Remote / Pune, India",
    type: "Full-time",
    description:
      "We are looking for a skilled Blockchain Developer proficient in Solidity and Rust. Experience with DeFi protocols, smart contract auditing, and cross-chain development is a strong plus.",
    requirements: [
      "3+ years experience with Solidity or Rust",
      "Deep understanding of EVM and smart contract patterns",
      "Familiarity with Hardhat, Foundry, or Truffle",
      "Experience with DeFi protocols preferred",
    ],
  },
  {
    title: "React Native Lead",
    location: "Remote / Pune, India",
    type: "Full-time",
    description:
      "Lead our cross-platform mobile development team, building high-performance applications for Android and iOS using React Native. You will mentor junior developers and architect scalable mobile solutions.",
    requirements: [
      "5+ years of React Native experience",
      "Strong TypeScript and state management skills",
      "Experience publishing apps to both stores",
      "Leadership and mentoring experience preferred",
    ],
  },
]

export function Hiring() {
  const [expandedJob, setExpandedJob] = useState<number | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState("")

  const openForm = (role: string) => {
    setSelectedRole(role)
    setFormOpen(true)
  }

  return (
    <section id="careers" className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Careers
          </span>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Join the Tribe
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            We are always looking for passionate builders. If you love solving hard
            problems and shipping great products, we want to hear from you.
          </p>
        </motion.div>

        {/* Job Cards */}
        <div className="flex flex-col gap-6">
          {jobs.map((job, index) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-strong rounded-2xl p-8 border border-border/50"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" /> {job.type}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setExpandedJob(expandedJob === index ? null : index)}
                  className="flex items-center gap-1 text-sm font-medium text-primary"
                  aria-expanded={expandedJob === index}
                >
                  {expandedJob === index ? "Less Info" : "More Info"}
                  {expandedJob === index ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              <AnimatePresence>
                {expandedJob === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 border-t border-border pt-6">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {job.description}
                      </p>
                      <h4 className="mt-4 text-sm font-semibold text-foreground">
                        Requirements
                      </h4>
                      <ul className="mt-2 flex flex-col gap-2">
                        {job.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                            {req}
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={() => openForm(job.title)}
                        className="mt-6 flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        <Briefcase className="h-4 w-4" />
                        Apply Now
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Application Form Modal */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-6"
              onClick={() => setFormOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-strong w-full max-w-md rounded-2xl p-8 border border-border/50"
              >
                <h3 className="text-xl font-bold text-foreground">
                  Apply for {selectedRole}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Fill in your details and we will get back to you within 48 hours.
                </p>

                <form
                  className="mt-6 flex flex-col gap-4"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setFormOpen(false)
                  }}
                >
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="portfolio" className="mb-1.5 block text-sm font-medium text-foreground">
                      Portfolio / GitHub URL
                    </label>
                    <input
                      id="portfolio"
                      type="url"
                      className="w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="https://github.com/yourname"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                      Why should we hire you?
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      className="w-full resize-none rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Tell us about yourself..."
                    />
                  </div>

                  <div className="mt-2 flex gap-3">
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <Send className="h-4 w-4" />
                      Submit Application
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      className="rounded-lg bg-secondary px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
