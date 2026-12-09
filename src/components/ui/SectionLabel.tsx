type SectionLabelProps = { children: React.ReactNode; className?: string }

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold tracking-[.23em] text-[#1c6470] uppercase ${className}`}
    >
      <span className="h-px w-8 bg-[#20B6A5]" />
      {children}
    </p>
  )
}
