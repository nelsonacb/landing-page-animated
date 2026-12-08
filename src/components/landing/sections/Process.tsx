import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Reveal } from "../motion/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { PROCESS_STEPS } from "../data/process"

export function Process() {
  return (
    <section id="proceso" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[.7fr_1fr] md:gap-24">
        <Reveal>
          <SectionLabel className="mb-6">Sin complicaciones</SectionLabel>
          <h2 className="display text-4xl leading-tight font-medium tracking-tighter md:text-6xl">
            De una buena idea a una gran presencia.
          </h2>
          <a
            href="#contacto"
            className="mt-8 inline-flex items-center gap-2 border-b border-[#e36f4c] pb-2 text-sm font-semibold"
          >
            Conversemos de tu proyecto <ArrowRight size={16} />
          </a>
        </Reveal>

        <div className="space-y-0">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 0.1}
              className="group flex gap-6 border-t border-[#d9ddd7] py-7"
            >
              <span className="pt-1 font-mono text-xs text-[#1c6470]">
                {step.n}
              </span>
              <div>
                <h3 className="display text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md leading-relaxed text-[#6d7779]">
                  {step.body}
                </p>
              </div>
              <ArrowUpRight
                size={17}
                className="ml-auto shrink-0 text-[#6d7779] opacity-0 transition group-hover:opacity-100"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
