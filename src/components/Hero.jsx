import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

const stats = [
  { value: '1989', label: 'Año de fundación' },
  { value: '105', label: 'Empresas socias' },
  { value: '95', label: 'Países en la red' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-[72px]">
      <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="tricolor block h-[3px] w-10" aria-hidden="true" />
            Chambre de Commerce et d&rsquo;Industrie · Quito, Ecuador
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-serif text-[2.6rem] font-medium leading-[1.06] tracking-tight text-navy sm:text-6xl lg:text-[4.2rem]"
          >
            El puente de negocios entre{' '}
            <em className="font-serif italic text-rouge">Francia</em> y{' '}
            <em className="font-serif italic">Ecuador</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-stone-warm sm:text-lg"
          >
            Desde 1989 acompañamos a empresas francesas y ecuatorianas en sus proyectos de
            implantación, exportación y crecimiento, con el respaldo de la red CCI France
            International presente en 95 países.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a href="#afiliacion" className="btn-primary">
              Afíliese a la Cámara <HiArrowRight aria-hidden="true" />
            </a>
            <a href="#servicios" className="btn-ghost">
              Nuestros servicios
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-14 grid max-w-md grid-cols-3 divide-x divide-stone-line border-t border-stone-line pt-6"
          >
            {stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? 'pr-5' : 'px-5'}>
                <dt className="order-2 mt-1.5 block text-[11px] uppercase tracking-[0.14em] text-stone-warm">
                  {s.label}
                </dt>
                <dd className="order-1 font-serif text-3xl font-medium text-navy">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative lg:col-span-6 lg:pl-10"
        >
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
              alt="Empresarios franceses y ecuatorianos en una reunión de negocios"
              className="aspect-[4/3] w-full object-cover"
              fetchpriority="high"
            />
            <span className="tricolor absolute -bottom-2 left-0 block h-2 w-2/5" aria-hidden="true" />
          </div>
          <figcaption className="mt-5 flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.14em] text-stone-warm">
            <span>Comunidad de negocios franco-ecuatoriana</span>
            <span aria-hidden="true">— Quito · Paris</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
