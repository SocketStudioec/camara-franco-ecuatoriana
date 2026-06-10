import { FaInstagram, FaLinkedinIn, FaFacebookF } from 'react-icons/fa'

const cols = [
  {
    title: 'La Cámara',
    links: [
      { label: 'Presentación', href: '#camara' },
      { label: 'La red CCIFI', href: '#red' },
      { label: 'Testimonios', href: '#contacto' },
    ],
  },
  {
    title: 'Servicios',
    links: [
      { label: 'Apoyo empresarial', href: '#servicios' },
      { label: 'Eventos', href: '#eventos' },
      { label: 'Afiliación', href: '#afiliacion' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <span className="tricolor block h-1.5" aria-hidden="true" />
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-2xl font-semibold tracking-tight">CCIFEC</p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/45">
            Cámara de Comercio e Industrias Franco-Ecuatoriana
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            Asociación ecuatoriana sin fines de lucro fundada en 1989. Miembro de la red
            CCI France International — 120 cámaras en 95 países.
          </p>
          <div className="mt-7 flex gap-3">
            {[
              { icon: FaInstagram, href: 'https://www.instagram.com/ccifec/', label: 'Instagram' },
              { icon: FaLinkedinIn, href: 'https://ec.linkedin.com/company/ccifec', label: 'LinkedIn' },
              { icon: FaFacebookF, href: 'https://www.facebook.com/CCIFECquito/', label: 'Facebook' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/80 transition-colors duration-200 hover:border-rouge hover:bg-rouge hover:text-white"
              >
                <s.icon size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <nav key={c.title} className="lg:col-span-2" aria-label={`Enlaces: ${c.title}`}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              {c.title}
            </h3>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
            Oficina
          </h3>
          <address className="mt-5 text-sm not-italic leading-relaxed text-white/70">
            Rusia E9-134 y Eloy Alfaro
            <br />
            Edificio Horus PB
            <br />
            Quito — Ecuador
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Cámara de Comercio e Industrias Franco-Ecuatoriana.</p>
          <p>
            Demo diseñada por{' '}
            <a
              href="https://socket-studio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 transition-colors duration-200 hover:text-white"
            >
              Socket Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
