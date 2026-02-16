"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const footerLinks = [
  {
    heading: "Services",
    links: ["Web Development", "Android Development", "iOS Development", "Blockchain Solutions"],
  },
  {
    heading: "Company",
    links: ["About Us", "Founder", "Careers", "Contact"],
  },
  {
    heading: "Connect",
    links: ["LinkedIn", "GitHub", "Twitter", "WhatsApp"],
  },
]

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 md:grid-cols-4"
        >
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="Yashotantra Technologies"
                width={40}
                height={40}
                className="h-8 w-8"
              />
              <div>
                <span className="text-base font-bold text-foreground block">Yashotantra</span>
                <span className="text-xs text-primary font-semibold">TECHNOLOGIES</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Architecting the future of Web, Android, and iOS. Building
              production-grade software from Pune, India.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.heading}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {section.heading}
              </h4>
              <ul className="mt-4 flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Yashotantra Technologies. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Pune, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  )
}
