import { Reveal } from "../motion/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"

export function Vision() {
  return (
    <section id="vision" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[.55fr_1fr] md:gap-24">
        <Reveal>
          <SectionLabel>Nuestra mirada</SectionLabel>
        </Reveal>
        <Reveal delay={0.14}>
          <h2 className="display max-w-4xl text-4xl leading-[1.13] font-medium tracking-[-.055em] text-balance md:text-6xl">
            En Cuba, cada negocio tiene una historia.{" "}
            <span className="text-[#1c6470]">
              La tuya merece verse en grande.
            </span>
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#6d7779]">
            Convertimos lo que hace especial a tu marca en una presencia online
            que inspira confianza, conecta con tus clientes y abre nuevas
            puertas.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
