export function Footer() {
  return (
    <footer className="bg-[#172a35] px-5 py-8 text-white md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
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
        <p className="text-sm text-white/55">Estudio digital independiente.</p>
        <p className="text-xs text-white/45" id="year">
          © {new Date().getFullYear()} Auge Digital. Hecho con intención.
        </p>
      </div>
    </footer>
  )
}
