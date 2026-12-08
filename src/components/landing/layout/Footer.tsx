export function Footer() {
  return (
    <footer className="bg-[#172a35] px-5 py-8 text-white md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <a
          href="#inicio"
          className="display flex items-center gap-2 text-lg font-extrabold tracking-[-.06em]"
        >
          <span className="grid size-7 place-items-center rounded-full bg-[#e36f4c] text-xs">
            m.
          </span>
          marea
        </a>
        <p className="text-sm text-white/55">
          Estudio digital independiente · La Habana, Cuba
        </p>
        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} Marea. Hecho con intención.
        </p>
      </div>
    </footer>
  )
}
