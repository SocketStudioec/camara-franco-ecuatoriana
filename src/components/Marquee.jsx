const sectors = [
  'Energía',
  'Agroindustria',
  'Cacao & Chocolate',
  'Farmacéutica',
  'Logística',
  'Tecnología',
  'Turismo',
  'Cosmética',
  'Construcción',
  'Gastronomía',
  'Finanzas',
  'Educación',
]

export default function Marquee() {
  const row = [...sectors, ...sectors]
  return (
    <section
      className="overflow-hidden border-y border-stone-line bg-paper py-5"
      aria-label="Sectores de la comunidad de negocios"
    >
      <div className="flex w-max animate-[marquee_42s_linear_infinite] gap-12">
        {row.map((s, i) => (
          <span
            key={`${s}-${i}`}
            className="flex items-center gap-12 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.22em] text-navy/55"
          >
            {s}
            <span className="block h-1 w-1 rounded-full bg-rouge/60" aria-hidden="true" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  )
}
