import Reveal from './Reveal.jsx'

const events = [
  {
    img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80',
    alt: 'Barras de chocolate fino de aroma ecuatoriano',
    tag: 'Feria insignia · 16ª edición',
    title: 'Salón del Chocolate',
    desc: 'La gran cita anual del cacao y el chocolate ecuatoriano: más de 9.000 visitantes y los mejores productores del país de origen del mejor cacao del mundo.',
  },
  {
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    alt: 'Mesa de gastronomía francesa en un restaurante',
    tag: 'Gastronomía · con la Embajada de Francia',
    title: 'Goût de France & Beaujolais Nouveau',
    desc: 'La semana de la gastronomía francesa y la tradicional gala del Beaujolais Nouveau reúnen cada año a la comunidad franco-ecuatoriana alrededor de la mesa.',
  },
  {
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    alt: 'Auditorio durante un seminario empresarial',
    tag: 'Agenda técnica · todo el año',
    title: 'Seminarios & networking',
    desc: 'Congresos de energías renovables, movilidad sostenible, ciudades inteligentes; además de afterworks, desayunos y webinars para los socios.',
  },
]

export default function Events() {
  return (
    <section id="eventos" className="scroll-mt-20 border-y border-stone-line bg-paper py-20 lg:py-28">
      <div className="container-site">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="font-serif text-lg font-medium normal-case tracking-normal text-rouge">04</span>
              Eventos
            </p>
            <h2 className="mt-5 max-w-xl font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl">
              Una agenda que anima la comunidad de negocios
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-stone-warm">
            Salones, seminarios, desayunos, networking y galas — los eventos de la CCIFEC son el
            punto de encuentro de la relación comercial Francia–Ecuador.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {events.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <article className="group">
                <div className="overflow-hidden">
                  <img
                    src={e.img}
                    alt={e.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-rouge">
                  {e.tag}
                </p>
                <h3 className="mt-2.5 font-serif text-2xl font-medium text-navy">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-warm">{e.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
