import Reveal from './Reveal.jsx'

const services = [
  {
    n: '01',
    title: 'Apoyo Empresarial — SAE',
    desc: 'Acompañamiento a empresas francesas que exploran el mercado ecuatoriano y a empresas ecuatorianas con proyectos hacia Francia: estudios de mercado, misiones comerciales y agendas de negocio.',
  },
  {
    n: '02',
    title: 'Implantación en Ecuador',
    desc: 'Soporte integral para establecer su operación: información regulatoria, contactos institucionales, domiciliación y vinculación con proveedores y talento local.',
  },
  {
    n: '03',
    title: 'Proyectos de exportación',
    desc: 'Asesoría experta para llevar productos ecuatorianos — cacao, café, alimentos, servicios — al mercado francés y europeo con la red CCI France International.',
  },
  {
    n: '04',
    title: 'Networking & eventos',
    desc: 'Afterworks, desayunos empresariales, seminarios sectoriales y la gala anual: espacios diseñados para generar relaciones comerciales de valor.',
  },
  {
    n: '05',
    title: 'Beneficios de socio',
    desc: 'Carnet de socio con ventajas locales, acceso a CCIFI Connect, visibilidad en nuestros canales y tarifas preferenciales en todos los eventos de la Cámara.',
  },
  {
    n: '06',
    title: 'Comunicación & visibilidad',
    desc: 'Posicione su marca ante la comunidad de negocios franco-ecuatoriana: newsletter, redes, patrocinio de eventos y presencia en el directorio de socios.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="font-serif text-lg font-medium normal-case tracking-normal text-rouge">03</span>
                Servicios
              </p>
              <h2 className="mt-5 font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl">
                Acelere su negocio entre Ecuador y Francia
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-stone-warm">
                Una gama de servicios comerciales adaptables a las necesidades de cada empresa,
                desde la primera exploración hasta la consolidación de su operación.
              </p>
              <a href="#contacto" className="btn-ghost mt-8">
                Cuéntenos su proyecto
              </a>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol className="divide-y divide-stone-line border-y border-stone-line">
            {services.map((s, i) => (
              <Reveal key={s.n} delay={Math.min(i * 0.05, 0.2)}>
                <li className="group grid gap-3 py-8 transition-colors duration-300 sm:grid-cols-12 sm:gap-6">
                  <span
                    className="font-serif text-base text-stone-warm/70 transition-colors duration-300 group-hover:text-rouge sm:col-span-1"
                    aria-hidden="true"
                  >
                    {s.n}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-navy sm:col-span-4 sm:text-2xl">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-warm sm:col-span-7">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
