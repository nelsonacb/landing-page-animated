import { Header } from "./layout/Header"
import { Footer } from "./layout/Footer"
import { Hero } from "./sections/Hero"
import { Vision } from "./sections/Vision"
import { Services } from "./sections/Services"
import { Marquee } from "./sections/Marquee"
import { Process } from "./sections/Process"
import { Contact } from "./sections/Contact"

export default function Landing() {
  return (
    <main className="overflow-hidden">
      <Header />
      <Hero />
      <Vision />
      <Services />
      <Marquee />
      <Process />
      <Contact />
      <Footer />
    </main>
  )
}
