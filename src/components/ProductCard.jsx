import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ImageCarousel from './ImageCarousel'

export default function ProductCard({ product, index }) {
  if (!product.images?.length) {
    return null
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="section-card p-6 sm:p-7"
    >
      {product.images.length > 1 ? (
        <ImageCarousel images={product.images} name={product.name} />
      ) : (
        <div className="image-stage min-h-[18rem] sm:min-h-[21rem]">
          <img
            src={product.images[0]}
            alt={product.name}
            className="relative z-10 h-72 w-full object-contain product-shadow sm:h-80"
          />
        </div>
      )}

      <div className="mt-6 space-y-4">
        <span className="inline-flex rounded-full bg-cinnamon/10 px-3 py-1 text-xs font-semibold text-mocha">
          {product.accent}
        </span>
        <div>
          <h3 className="font-serif text-3xl leading-tight text-truffle">{product.name}</h3>
          <p className="mt-3 text-sm leading-6 text-mocha">{product.description}</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-cinnamon/10 pt-4">
          <span className="text-lg font-extrabold tracking-tight text-truffle">{product.price}</span>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cacao hover:gap-3"
          >
            Pedir ahora
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
