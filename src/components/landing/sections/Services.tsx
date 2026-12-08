import { ArrowUpRight } from "lucide-react"
import { Reveal } from "../motion/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { SERVICES } from "../data/services"

export function Services() {
  const [presencia, conversion, confianza, acompanamiento] = SERVICES

  return (
    <section
      id="servicios"
      className="bg-[#e9eae5] px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel className="mb-5">Hecho para crecer</SectionLabel>
            <h2 className="display max-w-2xl text-4xl font-medium tracking-tighter md:text-6xl">
              Una buena web cambia la conversación.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-[#6d7779]">
            Una experiencia completa, pensada para cómo se mueve el mundo y cómo
            se vive aquí.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-12">
          {/* 01 — Presencia (imagen) */}
          <Reveal className="group relative min-h-105 overflow-hidden rounded-3xl bg-[#172a35] text-white md:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85"
              alt="Propietaria atendiendo a una clienta en su tienda"
              className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#10212c]/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
              <span className="mb-4 inline-block rounded-full border border-white/40 px-3 py-1 text-xs">
                {presencia.step} — {presencia.category}
              </span>
              <h3 className="display text-3xl font-medium tracking-tight md:text-4xl">
                {presencia.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                {presencia.body}
              </p>
            </div>
          </Reveal>

          {/* 02 — Conversión */}
          <Reveal
            delay={0.12}
            className="relative min-h-105 overflow-hidden rounded-3xl bg-[#1c6470] text-white md:col-span-5"
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="absolute -top-5 -right-7.5 grid size-52 place-items-center rounded-full border border-white/20">
              <div className="grid size-36 place-items-center rounded-full border border-white/25">
                <div className="grid size-20 place-items-center rounded-full border border-white/30">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
              <span className="mb-4 inline-block rounded-full border border-white/40 px-3 py-1 text-xs">
                {conversion.step} — {conversion.category}
              </span>
              <h3 className="display max-w-sm text-3xl font-medium tracking-tight">
                {conversion.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                {conversion.body}
              </p>
            </div>
          </Reveal>

          {/* 03 — Confianza */}
          <Reveal className="flex min-h-70 flex-col justify-between rounded-3xl bg-[#dfe5dc] p-7 md:col-span-5 md:p-9">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[#172a35]/25 px-3 py-1 text-xs">
                {confianza.step} — {confianza.category}
              </span>
              <span className="text-[#1c6470]">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <div>
              <h3 className="display max-w-sm text-3xl font-medium tracking-tight">
                {confianza.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6d7779]">
                {confianza.body}
              </p>
            </div>
          </Reveal>

          {/* 04 — Acompañamiento */}
          <Reveal
            delay={0.12}
            className="relative flex min-h-70 flex-col justify-between overflow-hidden rounded-3xl bg-[#e36f4c] p-7 text-white md:col-span-7 md:p-9"
          >
            <div className="absolute -top-24 -right-10 h-72 w-72 rounded-full border border-white/20" />
            <div className="absolute -top-16 -right-2 h-56 w-56 rounded-full border border-white/20" />
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/50 px-3 py-1 text-xs">
                {acompanamiento.step} — {acompanamiento.category}
              </span>
              <ArrowUpRight size={20} />
            </div>
            <div>
              <h3 className="display max-w-md text-3xl font-medium tracking-tight">
                {acompanamiento.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
                {acompanamiento.body}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
