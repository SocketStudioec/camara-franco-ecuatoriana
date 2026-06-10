import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'

const quotes = [
  {
    text: 'La Cámara fue la puerta de entrada de nuestra empresa al mercado ecuatoriano. Su red de contactos y el acompañamiento del equipo hicieron la diferencia.',
    name: 'Directora general',
    org: 'Grupo industrial francés · socio desde 2012',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    text: 'Gracias al Salón del Chocolate y a las misiones comerciales, nuestro cacao fino de aroma llegó a compradores franceses que hoy son clientes permanentes.',
    name: 'Gerente de exportaciones',
    org: 'Productora de cacao ecuatoriana · socia desde 2018',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
  },
  {
    text: 'CCIFI Connect nos permitió abrir conversaciones con cámaras en tres continentes sin salir de Quito. La membresía se paga sola.',
    name: 'Cofundador',
    org: 'Startup tecnológica · socia desde 2023',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  const q = quotes[i]

  return (
    <section className="border-y border-stone-line bg-paper py-20 lg:py-28" aria-label="Testimonios de socios">
      <div className="container-site max-w-4xl">
        <Reveal>
          <p className="eyebrow flex items-center justify-center gap-3 text-center">
            <span className="tricolor block h-[3px] w-10" aria-hidden="true" />
            La voz de nuestros socios
          </p>
        </Reveal>

        <div className="relative mt-10 min-h-[260px] sm:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="text-center"
            >
              <p className="font-serif text-2xl font-medium leading-snug text-navy sm:text-3xl lg:text-[2.1rem]">
                &ldquo;{q.text}&rdquo;
              </p>
              <footer className="mt-8 flex items-center justify-center gap-4">
                <img
                  src={q.img}
                  alt=""
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="text-sm font-semibold text-ink">{q.name}</p>
                  <p className="text-xs text-stone-warm">{q.org}</p>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setI((i - 1 + quotes.length) % quotes.length)}
            className="flex h-11 w-11 items-center justify-center border border-stone-line text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white active:scale-[0.98]"
            aria-label="Testimonio anterior"
          >
            <HiArrowLeft aria-hidden="true" />
          </button>
          <span className="px-2 font-serif text-sm text-stone-warm" aria-live="polite">
            {i + 1} / {quotes.length}
          </span>
          <button
            type="button"
            onClick={() => setI((i + 1) % quotes.length)}
            className="flex h-11 w-11 items-center justify-center border border-stone-line text-navy transition-colors duration-200 hover:border-navy hover:bg-navy hover:text-white active:scale-[0.98]"
            aria-label="Testimonio siguiente"
          >
            <HiArrowRight aria-hidden="true" />
          </button>
        </div>
        <p className="mt-6 text-center text-[11px] text-stone-warm/70">
          Testimonios representativos de la comunidad de socios.
        </p>
      </div>
    </section>
  )
}
