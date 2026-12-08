import { MARQUEE_ITEMS } from "../data/marquee"

export function Marquee() {
  return (
    <section
      className="overflow-hidden bg-[#172a35] py-8 text-white"
      aria-label="Características de nuestro servicio"
    >
      <div className="marquee-track flex w-max items-center gap-8">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 whitespace-nowrap"
              >
                <span className="display text-2xl font-medium tracking-tight">
                  {item}
                </span>
                <span className="size-2 rounded-full bg-[#e36f4c]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
