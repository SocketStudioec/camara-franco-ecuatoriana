import Reveal from './Reveal.jsx'
import { HiArrowRight } from 'react-icons/hi'

const figures = [
  { value: '120', label: 'Cámaras de comercio' },
  { value: '95', label: 'Países' },
  { value: '33.000', label: 'Empresas afiliadas' },
  { value: '4.000', label: 'Eventos anuales' },
]

export default function Network() {
  return (
    <section id="red" className="scroll-mt-20 bg-navy-deep py-20 text-white lg:py-28">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 !text-white/50">
                <span className="font-serif text-lg font-medium normal-case tracking-normal text-rouge">02</span>
                La Red
              </p>
              <h2 className="mt-5 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]">
                Una de las primeras redes privadas de negocios del mundo
              </h2>
              <p className="mt-7 max-w-md text-base leading-relaxed text-white/65">
                Como miembro de CCI France International, la CCIFEC conecta a sus socios con
                cámaras francesas en los cinco continentes: comités sectoriales, plataforma
                CCIFI Connect y más de 1.200 ventajas exclusivas para acelerar su expansión.
              </p>
              <a
                href="#afiliacion"
                className="mt-9 inline-flex items-center gap-2.5 border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-rouge hover:bg-rouge active:scale-[0.98]"
              >
                Acceda a la red <HiArrowRight aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <dl className="grid grid-cols-2 gap-px bg-white/10">
              {figures.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.08}>
                  <div className="flex h-full flex-col justify-between bg-navy-deep p-7 sm:p-9">
                    <dd className="font-serif text-4xl font-medium sm:text-5xl">{f.value}</dd>
                    <dt className="mt-3 text-[11px] uppercase tracking-[0.16em] text-white/50">{f.label}</dt>
                  </div>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={0.3}>
              <p className="mt-6 border-l-2 border-rouge pl-4 text-sm leading-relaxed text-white/55">
                CCIFI Connect — la plataforma digital reservada a los socios — reúne 300 comités
                de negocio y permite contactar empresas de la red en cualquier país, desde Quito.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
