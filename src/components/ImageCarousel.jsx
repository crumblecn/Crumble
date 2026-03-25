import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function ImageCarousel({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setActiveIndex(0)
  }, [images])

  if (!images?.length) {
    return null
  }

  const activeImage = images[activeIndex]

  return (
    <div className="flex flex-col gap-4">
      <div className="image-stage min-h-[18rem] sm:min-h-[21rem]">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${name} vista ${activeIndex + 1}`}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="relative z-10 h-72 w-full object-contain product-shadow sm:h-80"
          />
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {images.map((image, index) => {
          const isActive = index === activeIndex

          return (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className={`rounded-[1.25rem] border px-3 py-3 transition-all ${
                isActive
                  ? 'border-cinnamon/40 bg-white/70 shadow-card'
                  : 'border-transparent bg-transparent hover:border-cinnamon/20 hover:bg-white/[0.45]'
              }`}
              aria-label={`Ver imagen ${index + 1} de ${name}`}
              aria-pressed={isActive}
            >
              <img
                src={image}
                alt=""
                className="mx-auto h-16 w-full object-contain product-shadow sm:h-20"
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
