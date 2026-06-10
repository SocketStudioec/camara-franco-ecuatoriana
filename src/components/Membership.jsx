import Reveal from './Reveal.jsx'
import { HiArrowRight, HiCheck } from 'react-icons/hi'

const plans = [
  {
    name: 'Emprendedor',
    audience: 'Startups y profesionales independientes',
    features: [
      'Acceso a afterworks y webinars',
      'Tarifas preferenciales en eventos',
      'Presencia en el directorio de socios',
      'Newsletter de oportunidades',
    ],
    dark: false,
  },
  {
    name: 'Empresarial',
    audience: 'PYMEs francesas y ecuatorianas',
    features: [
      'Todo lo del plan Emprendedor',
      'Acceso completo a CCIFI Connect',
      'Carnet de socio con ventajas locales',
      'Asesoría del Servicio de Apoyo Empresarial',
      'Invitaciones a comités sectoriales',
    ],
    dark: true,
  },
  {
    name: 'Corporativo',
    audience: 'Grandes grupos y patrocinadores',
    features: [
      'Todo lo del plan Empresarial',
      'Visibilidad de marca en eventos insignia',
      'Agendas de negocio personalizadas',
      'Participación en el directorio de la Cámara',
    ],
    dark: false,
  },
]

export default function Membership() {
  return (
    <section id="afiliacion" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-site">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="font-serif text-lg font-medium normal-case tracking-normal text-rouge">05</span>
            Afiliación
          </p>
          <h2 className="mt-5 font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.9rem]">
            Forme parte del primer club de negocios franco-ecuatoriano
          </h2>
          <p className="mt-6 text-base leading-relaxed text-stone-warm">
            Tres categorías de membresía pensadas para cada etapa de su empresa. Solicite una
            propuesta y nuestro equipo le presentará el plan adecuado a sus objetivos.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px border border-stone-line bg-stone-line lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={`flex h-full flex-col p-8 sm:p-10 ${
                  p.dark ? 'bg-navy text-white' : 'bg-paper'
                }`}
              >
                <p
                  className={`text-[11px] font-medium uppercase tracking-[0.18em] ${
                    p.dark ? 'text-white/50' : 'text-stone-warm'
                  }`}
                >
                  {p.audience}
                </p>
                <h3
                  className={`mt-3 font-serif text-3xl font-medium ${
                    p.dark ? 'text-white' : 'text-navy'
                  }`}
                >
                  {p.name}
                </h3>
                <ul className="mt-7 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                      <HiCheck
                        className={`mt-0.5 shrink-0 ${p.dark ? 'text-rouge' : 'text-navy/60'}`}
                        aria-hidden="true"
                      />
                      <span className={p.dark ? 'text-white/80' : 'text-stone-warm'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className={`mt-9 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium transition-colors duration-300 active:scale-[0.98] ${
                    p.dark
                      ? 'bg-rouge text-white hover:bg-rouge-dark'
                      : 'border border-navy/25 text-navy hover:bg-navy hover:text-white'
                  }`}
                >
                  Solicitar propuesta <HiArrowRight aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
