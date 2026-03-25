import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function TestimonialCard({ testimonial, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="section-card p-6"
    >
      <div className="flex items-center gap-1 text-cinnamon">
        {Array.from({ length: 5 }).map((_, starIndex) => (
          <Star key={starIndex} size={16} fill="currentColor" strokeWidth={1.5} />
        ))}
      </div>
      <p className="mt-5 text-base leading-7 text-mocha">“{testimonial.quote}”</p>
      <div className="mt-6 border-t border-cinnamon/10 pt-4">
        <p className="font-semibold text-truffle">{testimonial.name}</p>
        <p className="text-sm text-mocha">{testimonial.detail}, Bogotá</p>
      </div>
    </motion.article>
  )
}
