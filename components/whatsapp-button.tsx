"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send } from "lucide-react"

export function WhatsAppButton() {
  const [open, setOpen] = useState(false)

  const whatsappUrl =
    "https://wa.me/919405316024?text=Hi%20Yashotantra%2C%20I%20have%20a%20project%20inquiry."

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="glass-strong mb-4 w-80 overflow-hidden rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-emerald-600 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Yashotantra</p>
                  <p className="text-xs text-emerald-100">Typically replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/80 transition-colors hover:text-white"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat body */}
            <div className="p-5">
              <div className="rounded-xl rounded-tl-none bg-secondary p-4">
                <p className="text-sm text-foreground">
                  Hello! Welcome to Yashotantra Technologies. How can we help you
                  build today?
                </p>
                <p className="mt-1 text-right text-xs text-muted-foreground">now</p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                Quick Connect on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition-colors hover:bg-emerald-700"
        aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  )
}
