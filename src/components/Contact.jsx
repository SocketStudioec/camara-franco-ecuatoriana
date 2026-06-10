import { useState } from 'react'
import Reveal from './Reveal.jsx'
import { HiOutlineLocationMarker, HiOutlineMail, HiOutlineGlobeAlt } from 'react-icons/hi'
import { FaInstagram, FaLinkedinIn, FaFacebookF } from 'react-icons/fa'

const info = [
  {
    icon: HiOutlineLocationMarker,
    title: 'Oficina',
    lines: ['Rusia E9-134 y Eloy Alfaro', 'Edificio Horus PB · Quito, Ecuador'],
  },
  {
    icon: HiOutlineMail,
    title: 'Escríbanos',
    lines: ['Cuéntenos sobre su proyecto', 'y le responderemos a la brevedad.'],
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Red CCI France International',
    lines: ['120 cámaras · 95 países', 'CCIFI Connect para socios'],
  },
]

const inputCls =
  'w-full border border-stone-line bg-paper px-4 py-3.5 text-sm text-ink placeholder:text-stone-warm/60 transition-colors duration-200 focus:border-navy focus:outline-none'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contacto" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="font-serif text-lg font-medium normal-case tracking-normal text-rouge">06</span>
              Contacto
            </p>
            <h2 className="mt-5 font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl">
              Hablemos de su proyecto entre Francia y Ecuador
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-7">
              {info.map((c) => (
                <li key={c.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-stone-line text-navy">
                    <c.icon size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{c.title}</h3>
                    {c.lines.map((l) => (
                      <p key={l} className="text-sm leading-relaxed text-stone-warm">
                        {l}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex gap-3">
              {[
                { icon: FaInstagram, href: 'https://www.instagram.com/ccifec/', label: 'Instagram de la CCIFEC' },
                { icon: FaLinkedinIn, href: 'https://ec.linkedin.com/company/ccifec', label: 'LinkedIn de la CCIFEC' },
                { icon: FaFacebookF, href: 'https://www.facebook.com/CCIFECquito/', label: 'Facebook de la CCIFEC' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center border border-stone-line text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white"
                >
                  <s.icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-7 lg:pl-8">
          <form
            className="border border-stone-line bg-paper p-8 sm:p-10"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
            aria-label="Formulario de contacto"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nombre" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Nombre completo
                </label>
                <input id="nombre" name="nombre" type="text" required placeholder="Su nombre" className={inputCls} />
              </div>
              <div>
                <label htmlFor="empresa" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Empresa
                </label>
                <input id="empresa" name="empresa" type="text" placeholder="Nombre de su empresa" className={inputCls} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Correo electrónico
                </label>
                <input id="email" name="email" type="email" required placeholder="correo@empresa.com" className={inputCls} />
              </div>
              <div>
                <label htmlFor="interes" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Interés principal
                </label>
                <select id="interes" name="interes" className={inputCls} defaultValue="afiliacion">
                  <option value="afiliacion">Afiliación a la Cámara</option>
                  <option value="implantacion">Implantación en Ecuador</option>
                  <option value="exportacion">Exportar a Francia</option>
                  <option value="eventos">Eventos y patrocinios</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="mensaje" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  placeholder="Cuéntenos sobre su proyecto…"
                  className={`${inputCls} resize-none`}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary mt-7 w-full justify-center sm:w-auto">
              Enviar mensaje
            </button>

            {sent && (
              <p role="status" className="mt-4 border-l-2 border-rouge bg-cream px-4 py-3 text-sm text-ink">
                Gracias por su mensaje. El equipo de la CCIFEC se pondrá en contacto con usted a la brevedad.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
