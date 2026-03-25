import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import logoFull from '../assets/logo/logo-full.png'

const heroNotes = [
  'Ingredientes nobles y frescura real',
  'Producción en pequeños lotes',
  'Presentación cuidada y elegante',
]

export default function Hero({ showcaseImages }) {
  return (
    <section id="inicio" className="section-shell scroll-mt-28 pb-16 pt-5">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.75rem] border border-white/60 bg-aura px-6 py-16 shadow-soft sm:px-10 lg:px-14 lg:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.55),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(213,191,167,0.25),transparent_28%)]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                },
              }}
              className="max-w-2xl"
            >
              <motion.span
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="eyebrow"
              >
                Pastelería artesanal bogotana
              </motion.span>

              <motion.img
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                src={logoFull}
                alt="Crumble"
                className="mt-8 h-auto w-[17rem] max-w-full logo-shadow sm:w-[22rem] lg:w-[26rem]"
              />

              <motion.h1
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="mt-8 font-serif text-4xl leading-tight text-truffle sm:text-5xl lg:text-6xl"
              >
                Pastelería artesanal hecha con amor en Bogotá
              </motion.h1>

              <motion.p
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="mt-5 max-w-xl text-base leading-7 text-mocha sm:text-lg"
              >
                Brownies, tortas y momentos dulces que convierten lo cotidiano en algo especial.
              </motion.p>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <a href="#menu" className="primary-button">
                  Ver menú
                  <ArrowRight size={18} />
                </a>
                <a href="#contacto" className="secondary-button">
                  Hacer pedido
                </a>
              </motion.div>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="mt-10 grid gap-3 sm:grid-cols-3"
              >
                {heroNotes.map((item) => (
                  <div key={item} className="section-card p-4">
                    <p className="text-sm font-medium leading-6 text-mocha">{item}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="grid gap-5 sm:grid-cols-[1.05fr_0.95fr]"
            >
              {showcaseImages[0] ? (
                <div className="image-stage min-h-[20rem] sm:min-h-[24rem]">
                  <img
                    src={showcaseImages[0].src}
                    alt={showcaseImages[0].alt}
                    className="relative z-10 h-80 w-full object-contain product-shadow sm:h-[24rem]"
                  />
                  <span className="absolute left-4 top-2 rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-mocha shadow-card">
                    {showcaseImages[0].title}
                  </span>
                </div>
              ) : null}

              <div className="grid gap-5">
                {showcaseImages.slice(1).map((item) => (
                  <div key={item.src} className="image-stage min-h-[11rem]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="relative z-10 h-48 w-full object-contain product-shadow"
                    />
                    <span className="absolute left-4 top-2 rounded-full bg-white/75 px-3 py-1 text-xs font-semibold text-mocha shadow-card">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
