import { useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { CTA_HREF, NAV_LINKS } from "../data/nav"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-5 md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/20 py-5 text-white">
        <a
          href="#inicio"
          className="display flex items-center gap-2 text-xl font-extrabold tracking-[-.06em]"
          aria-label="Auge Digital, inicio"
        >
          <img
            src="/images/logo.png"
            alt="Logo Auge Digital"
            width={32}
            height={32}
            className="size-8 rounded-full object-cover"
          />
          Auge Digital
        </a>

        <nav
          className="hidden items-center gap-9 text-sm text-white/80 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              className="transition hover:text-white"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={CTA_HREF}
          className="hidden items-center gap-2 rounded-full border border-white/35 px-5 py-2.5 text-sm md:flex"
        >
          Hablemos <ArrowUpRight size={15} />
        </a>

        <button
          className="grid size-10 place-items-center rounded-full border border-white/30 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <nav className="absolute inset-x-5 top-19 flex flex-col gap-4 rounded-2xl bg-[#172a35] p-6 text-white shadow-xl md:hidden">
          {[...NAV_LINKS, { label: "Hablemos", href: CTA_HREF }].map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
