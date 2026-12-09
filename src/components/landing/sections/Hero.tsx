import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { ArrowDown } from "lucide-react"
import { rise } from "../motion/Reveal"

export function Hero() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 95])

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative flex min-h-190 items-end bg-[#172a35] pt-32 pb-14 text-white md:min-h-212.5 md:pb-20"
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ y: imageY }}
      >
        <img
          src="/images/havana-studio.png"
          alt="Patio luminoso de una casa colonial habanera transformada en café"
          className="image-drift h-full w-full object-cover object-center opacity-65"
        />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-r from-[#10212c]/90 via-[#10212c]/50 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-[#10212c]/65 via-transparent to-[#10212c]/20" />

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.13 } } }}
          className="max-w-4xl"
        >
          <motion.p
            variants={rise}
            className="mb-7 flex items-center gap-3 text-xs font-semibold tracking-[.25em] text-white/80 uppercase"
          >
            <span className="h-px w-10 bg-[#20B6A5]" /> Estudio digital
            independiente
          </motion.p>

          <motion.h1
            variants={rise}
            className="display max-w-4xl text-5xl leading-[1.04] font-semibold tracking-[-.065em] text-balance sm:text-6xl md:text-8xl"
          >
            Tu negocio merece <span className="text-[#20B6A5]">sentirse</span>{" "}
            inolvidable.
          </motion.h1>

          <motion.div
            variants={rise}
            className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <p className="max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              Diseñamos experiencias digitales con el carácter de Cuba y el
              nivel que tu negocio merece.
            </p>
            <a
              href="#servicios"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#20B6A5] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#189688]"
            >
              Descubre Auge Digital{" "}
              <ArrowDown
                size={16}
                className="transition-transform group-hover:translate-y-1"
              />
            </a>
          </motion.div>
        </motion.div>

        <div className="mt-16 flex items-center justify-between border-t border-white/30 pt-5 text-xs text-white/70">
          <span>Diseño con alma. Resultados reales.</span>
          <span className="hidden md:inline">23°08′ N &nbsp; 82°22′ O</span>
          <span>Desliza para explorar ↓</span>
        </div>
      </div>
    </section>
  )
}
