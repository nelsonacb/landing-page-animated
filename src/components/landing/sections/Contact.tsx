import { ArrowUpRight } from "lucide-react"
import { Reveal } from "../motion/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"

const WHATSAPP_URL =
  "https://wa.me/5359120806?text=Hola%2C%20quiero%20hablar%20sobre%20una%20web%20para%20mi%20negocio"

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#dfe5dc] px-5 py-24 md:px-10 md:py-32"
    >
      <div className="absolute -top-48 -right-36 size-136 rounded-full border border-[#1c6470]/10" />
      <div className="absolute -top-28 -right-16 size-108 rounded-full border border-[#1c6470]/10" />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
        <Reveal>
          <SectionLabel className="mb-6">El próximo paso</SectionLabel>
          <h2 className="display max-w-3xl text-5xl leading-[1.08] font-medium tracking-[-.06em] text-balance md:text-7xl">
            Hagamos que te <span className="text-[#1c6470]">encuentren.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6d7779]">
            Cuéntanos qué estás construyendo. Nos encantará conocer tu historia.
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-4 rounded-full bg-[#172a35] px-7 py-5 text-sm font-semibold text-white! transition hover:bg-[#1c6470] hover:text-white!"
          >
            <span className="text-white!">Hablemos por WhatsApp</span>
            <span className="grid size-8 place-items-center rounded-full bg-white/15 text-white! transition group-hover:translate-x-1">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
