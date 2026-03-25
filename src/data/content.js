import bananaChocolate1 from '../assets/banana-chocolate/1.png'
import bananaChocolate2 from '../assets/banana-chocolate/2.png'
import bananaChocolate3 from '../assets/banana-chocolate/3.png'
import orangePoppy1 from '../assets/orange-poppy/1.png'
import orangePoppy2 from '../assets/orange-poppy/2.png'
import orangePoppy3 from '../assets/orange-poppy/3.png'
import brownies1 from '../assets/brownies/1.png'

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Esencia', href: '#esencia' },
  { label: 'Menú', href: '#menu' },
  { label: 'Pedidos', href: '#pedidos' },
  { label: 'Contacto', href: '#contacto' },
]

const bananaChocolateImages = [bananaChocolate1, bananaChocolate2, bananaChocolate3]
const orangePoppyImages = [orangePoppy1, orangePoppy2, orangePoppy3]
const browniesImages = [brownies1]

export const heroShowcase = [
  {
    src: bananaChocolate2,
    alt: 'Torta de Banano con Chocolate de Crumble',
    title: 'Banano con chocolate',
  },
  {
    src: orangePoppy2,
    alt: 'Torta de Naranja con amapola de Crumble',
    title: 'Naranja con amapola',
  },
  {
    src: brownies1,
    alt: 'Brownies de Milo de Crumble',
    title: 'Brownies de Milo',
  },
]

export const featuredProducts = [
  {
    name: 'Torta de Banano con Chocolate',
    description:
      'Húmeda, especiada y con notas profundas de cacao. Una receta reconfortante que sabe a horno recién abierto y sobremesa larga.',
    price: '50,000 COP',
    accent: 'Galería completa del producto',
    images: bananaChocolateImages,
  },
  {
    name: 'Torta de Naranja con semillas de amapola',
    description:
      'Ligera, fragante y delicadamente cítrica. El equilibrio ideal entre frescura, suavidad y un acabado elegante.',
    price: '45,000 COP',
    accent: 'Galería completa del producto',
    images: orangePoppyImages,
  },
  {
    name: 'Brownies de Milo',
    description:
      'Intensos, húmedos por dentro y con una cubierta sutilmente craquelada. Un antojo premium con alma muy bogotana.',
    price: '24 unidades – 40,000 COP',
    accent: 'Imagen disponible del producto',
    images: browniesImages,
  },
]

export const orderTypes = [
  'Cumpleaños',
  'Celebración especial',
  'Mesa de postres',
  'Caja brunch o evento',
  'Pedido personalizado',
]

export const testimonials = [
  {
    quote:
      'Pedí la torta de banano con chocolate para un cumpleaños familiar y fue de esas que hacen silencio en la mesa porque todos quieren repetir.',
    name: 'Laura Gómez',
    detail: 'Chapinero',
  },
  {
    quote:
      'La torta de naranja con amapola tiene una miga preciosa y una presentación lindísima. Se siente artesanal de verdad.',
    name: 'Santiago Herrera',
    detail: 'Usaquén',
  },
  {
    quote:
      'Quería algo especial para un brunch y Crumble entendió perfecto el tono: delicado, rico y con una presentación preciosa.',
    name: 'Manuela Rincón',
    detail: 'Teusaquillo',
  },
  {
    quote:
      'La atención por WhatsApp fue cercana, ágil y muy clara. Todo se sintió bien cuidado desde el primer mensaje.',
    name: 'Andrés Cárdenas',
    detail: 'Cedritos',
  },
]
