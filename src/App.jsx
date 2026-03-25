import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CakeSlice,
  Clock3,
  Gift,
  Mail,
  MapPin,
  Package,
  PartyPopper,
  Phone,
  Sparkles,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionHeading from './components/SectionHeading'
import ProductCard from './components/ProductCard'
import TestimonialCard from './components/TestimonialCard'
import ContactForm from './components/ContactForm'
import SocialLink from './components/SocialLink'
import { featuredProducts, heroShowcase, navItems, orderTypes, testimonials } from './data/content'
import instagramIcon from './assets/instagram.png'
import whatsappIcon from './assets/whatsapp.png'

const customOrderHighlights = [
  {
    title: 'Tortas de cumpleaños',
    description: 'Diseños sobrios, delicados y llenos de sabor para celebrar con intención.',
    icon: CakeSlice,
  },
  {
    title: 'Tortas de celebración',
    description: 'Para aniversarios, baby showers, grados o reuniones que merecen un detalle memorable.',
    icon: PartyPopper,
  },
  {
    title: 'Mesas de postres',
    description: 'Selecciones pensadas para armonizar presentación, variedad y antojos compartidos.',
    icon: Sparkles,
  },
  {
    title: 'Pedidos personalizados',
    description: 'Adaptamos cantidades, sabores y estilo según el momento que quieras crear.',
    icon: Gift,
  },
  {
    title: 'Cajas brunch y eventos',
    description: 'Opciones listas para regalar, consentir equipos o acompañar encuentros especiales.',
    icon: Package,
  },
]

const instagramHref =
  'https://www.instagram.com/crumble.cn?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='
const contactEmail = 'crumble.cn@gmail.com'
const mailtoHref = `mailto:${contactEmail}`
const whatsappPhone = '573194398416'
const whatsappMessage = 'Hola, me interesa comprar productos de Crumble.'
const whatsappHref = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="relative overflow-x-hidden">
      <Navbar
        navItems={navItems}
        isOpen={isMenuOpen}
        onToggle={() => setIsMenuOpen((current) => !current)}
        onClose={() => setIsMenuOpen(false)}
        instagramHref={instagramHref}
      />

      <main>
        <Hero showcaseImages={heroShowcase} />

        <section id="esencia" className="section-shell scroll-mt-28 py-8 sm:py-12">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                eyebrow="Nuestra esencia"
                title="Pastelería artesanal con alma bogotana y una elegancia que se siente cercana."
                description="En Crumble horneamos desde Bogotá con el cariño de las recetas familiares y una mirada contemporánea por la pastelería artesanal. Nos mueve la frescura, el detalle y ese placer sencillo de compartir algo hecho a mano."
              />
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  title: 'Ingredientes que se sienten',
                  text: 'Usamos materias primas nobles, sabores limpios y combinaciones que dejan espacio para que cada ingrediente brille.',
                },
                {
                  title: 'Pequeños lotes, gran cuidado',
                  text: 'Cada torta y cada brownie se prepara con procesos manuales, tiempos justos y acabado impecable.',
                },
                {
                  title: 'Tradición que evoluciona',
                  text: 'Nos inspiran las cocinas de casa, las onces compartidas y el gusto por reinterpretar lo clásico con sutileza.',
                },
                {
                  title: 'Una experiencia memorable',
                  text: 'Queremos que pedir en Crumble se sienta cálido, especial y fácil: desde el primer mensaje hasta la última miga.',
                },
              ].map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`section-card p-6 ${index === 3 ? 'sm:translate-y-8' : ''}`}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-mocha">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl leading-tight text-truffle">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-mocha">{item.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="menu" className="section-shell scroll-mt-28 py-16">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            >
              <SectionHeading
                eyebrow="Nuestros favoritos"
                title="Nuestros productos se presentan con sus imágenes reales, tal como salen de Crumble."
                description="Si un producto tiene varias imágenes, puedes recorrerlas. Si tiene una sola, la mostramos tal cual, sin ocultarlo ni reemplazarlo."
              />
              <a href="#pedidos" className="secondary-button self-start">
                Pedidos especiales
                <ArrowRight size={16} />
              </a>
            </motion.div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.name} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="pedidos" className="section-shell scroll-mt-28 py-8 sm:py-12">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-truffle px-6 py-12 shadow-soft sm:px-10 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
              >
                <SectionHeading
                  eyebrow="Pedidos especiales"
                  title="Creamos postres para cumpleaños, brunches y celebraciones con un sello muy Crumble."
                  description="Si quieres una torta con personalidad, una mesa de postres que se vea preciosa o cajas pensadas para regalar y compartir, diseñamos contigo un pedido especial que combine sabor, calidez y estilo."
                  light
                />
                <a
                  href="#contacto"
                  className="secondary-button mt-8 border-white/10 bg-white/10 text-cream hover:bg-white/[0.16]"
                >
                  Cotiza tu pedido
                  <ArrowRight size={16} />
                </a>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {customOrderHighlights.map((item, index) => {
                  const Icon = item.icon

                  return (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: index * 0.07 }}
                      className="rounded-[1.75rem] border border-white/10 bg-white/[0.08] p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cream">
                        <Icon size={20} />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-cream">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-cream/75">{item.description}</p>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell py-16">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                eyebrow="Lo que dicen nuestros clientes"
                title="Comentarios que nos recuerdan por qué hacemos esto a mano."
                description="Cada pedido está pensado para que se vea especial, se sienta cercano y se recuerde por el sabor. Estas voces nos acompañan en el camino."
              />
            </motion.div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section-shell scroll-mt-28 py-8 pb-20 sm:py-12 sm:pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6 }}
                >
                  <SectionHeading
                    eyebrow="Visítanos o escríbenos"
                    title="Estamos en Bogotá para acompañar cumpleaños, brunches, regalos y momentos especiales."
                    description="Escríbenos si buscas una torta para celebrar, brownies para regalar o una propuesta dulce para tu próximo evento. Te ayudamos a encontrar el pedido ideal."
                  />
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: MapPin,
                      title: 'Ubicación',
                      content: 'Bogotá, Colombia',
                    },
                    {
                      icon: Clock3,
                      title: 'Horarios',
                      content: 'Lunes a sábado, 9:00 a.m. a 6:00 p.m.',
                    },
                    {
                      icon: Mail,
                      title: 'Correo',
                      content: contactEmail,
                      href: mailtoHref,
                    },
                    {
                      icon: Phone,
                      title: 'Teléfono',
                      content: '+57 319 439 8416',
                      href: 'tel:+573194398416',
                    },
                  ].map((item) => {
                    const Icon = item.icon

                    const card = (
                      <div className="section-card h-full p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cinnamon/10 text-cacao">
                          <Icon size={19} />
                        </div>
                        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-mocha">
                          {item.title}
                        </p>
                        <p className="mt-2 text-base leading-7 text-truffle">{item.content}</p>
                      </div>
                    )

                    return item.href ? (
                      <a key={item.title} href={item.href} className="block hover:-translate-y-1">
                        {card}
                      </a>
                    ) : (
                      <div key={item.title}>{card}</div>
                    )
                  })}
                </div>

                <div className="section-card overflow-hidden">
                  <div className="relative h-80 overflow-hidden bg-gradient-to-br from-vanilla via-cream to-blush/60">
                    <div
                      className="absolute inset-0 opacity-70"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(90deg, transparent 0 92px, rgba(122, 85, 71, 0.08) 92px 96px), repeating-linear-gradient(0deg, transparent 0 74px, rgba(122, 85, 71, 0.08) 74px 78px)',
                      }}
                    />
                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-mocha shadow-card">
                      Entregas y recogidas en Bogotá
                    </div>
                    <div className="absolute left-1/2 top-[44%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-truffle text-cream shadow-soft">
                      <MapPin size={30} />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-white/[0.82] p-5 backdrop-blur">
                      <p className="text-sm leading-7 text-mocha">
                        Coordinamos pedidos para Chapinero, Usaquén, Teusaquillo y otras zonas de la ciudad según
                        disponibilidad. Si tu evento tiene logística especial, conversemos.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <SocialLink
                    href={whatsappHref}
                    label="WhatsApp"
                    iconSrc={whatsappIcon}
                    iconClassName="rounded-[0.55rem]"
                    className="py-1"
                  />
                  <SocialLink
                    href={instagramHref}
                    label="Instagram"
                    iconSrc={instagramIcon}
                    className="py-1"
                  />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <ContactForm
                  orderTypes={orderTypes}
                  whatsappHref={whatsappHref}
                  whatsappIcon={whatsappIcon}
                  submissionEmail={contactEmail}
                />
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-shell pb-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/[0.65] bg-truffle px-6 py-10 text-cream shadow-card sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr_0.8fr]">
            <div>
              <a href="#inicio" className="font-serif text-5xl text-cream">
                Crumble
              </a>
              <p className="mt-4 max-w-sm text-sm leading-7 text-cream/75">
                Horneamos sabores honestos, detalles lindos y momentos dulces que se quedan en la memoria.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cream/70">Enlaces rápidos</p>
              <div className="mt-4 flex flex-col gap-3">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="text-sm text-cream/75 hover:text-cream">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cream/70">Síguenos</p>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <SocialLink
                  href={whatsappHref}
                  label="WhatsApp"
                  iconSrc={whatsappIcon}
                  iconClassName="rounded-[0.55rem]"
                  light
                />
                <SocialLink
                  href={instagramHref}
                  label="Instagram"
                  iconSrc={instagramIcon}
                  light
                />
                <a
                  href={mailtoHref}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.08] text-cream hover:bg-white/[0.14]"
                  aria-label="Correo de Crumble"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-cream/60">
            © 2026 Crumble. Pastelería artesanal hecha con amor en Bogotá.
          </div>
        </div>
      </footer>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-soft hover:-translate-y-1"
        aria-label="Pedir por WhatsApp"
      >
        Pedido por WhatsApp
        <img src={whatsappIcon} alt="" aria-hidden="true" className="h-6 w-6 rounded-[0.45rem] object-contain" />
      </a>
    </div>
  )
}
