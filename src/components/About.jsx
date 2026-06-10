import Reveal from './Reveal.jsx'

export default function About() {
  return (
    <section id="camara" className="scroll-mt-20 py-20 lg:py-28">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <figure className="relative h-full">
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80"
              alt="Equipo de trabajo en sesión de planificación en una sala de reuniones"
              className="aspect-[4/5] w-full object-cover lg:h-full"
              loading="lazy"
            />
            <figcaption className="mt-4 text-[11px] uppercase tracking-[0.14em] text-stone-warm">
              Asociación ecuatoriana sin fines de lucro · Quito
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="font-serif text-lg font-medium normal-case tracking-normal text-rouge">01</span>
              La Cámara
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-3xl font-medium leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.9rem]">
              Más de tres décadas fortaleciendo los lazos comerciales entre dos naciones
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-stone-warm">
              <p>
                La Cámara de Comercio e Industrias Franco-Ecuatoriana (CCIFEC) fue fundada en 1989
                por iniciativa de la compañía Total, como una asociación ecuatoriana sin fines de
                lucro. Su misión: favorecer y desarrollar las relaciones comerciales entre Francia
                y Ecuador.
              </p>
              <p>
                Hoy, alrededor de 105 empresas — desde grandes grupos franceses hasta PYMEs
                ecuatorianas — confían en nuestros servicios para la elaboración y el
                acompañamiento de sus proyectos nacionales e internacionales.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 grid gap-px border border-stone-line bg-stone-line sm:grid-cols-3">
              {[
                { t: 'Club de socios', d: 'Atención personalizada y servicios a la medida para cada empresa miembro.' },
                { t: 'Promoción bilateral', d: 'Promovemos la imagen de Francia en Ecuador y de Ecuador en Francia.' },
                { t: 'Comunidad activa', d: 'Afterworks, webinars y mesas redondas durante todo el año.' },
              ].map((c) => (
                <div key={c.t} className="bg-paper p-6">
                  <h3 className="font-serif text-lg font-medium text-navy">{c.t}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-warm">{c.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
