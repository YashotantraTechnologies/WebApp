import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Founder } from "@/components/founder"
import { Hiring } from "@/components/hiring"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Founder />
      <Hiring />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
