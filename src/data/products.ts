import { Product } from '@/contexts/CartContext';
import mehndiCone from '@/assets/mehndi-cone.jpg';
import mehndiKit from '@/assets/mehndi-kit.jpg';
import mehndiBook from '@/assets/mehndi-book.jpg';
import mehndiOil from '@/assets/mehndi-oil.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Henna Cone',
    price: 299,
    image: mehndiCone,
    description: 'Natural henna cone with rich, long-lasting color',
  },
  {
    id: '2',
    name: 'Bridal Mehndi Kit',
    price: 1299,
    image: mehndiKit,
    description: 'Complete kit with stencils and design templates',
  },
  {
    id: '3',
    name: 'Mehndi Design Book',
    price: 499,
    image: mehndiBook,
    description: '100+ traditional and modern designs',
  },
  {
    id: '4',
    name: 'Mehndi Essential Oil',
    price: 399,
    image: mehndiOil,
    description: 'Enhances color and longevity of henna',
  },
  {
    id: '5',
    name: 'Professional Henna Cone Set',
    price: 799,
    image: mehndiCone,
    description: 'Set of 5 premium quality henna cones',
  },
  {
    id: '6',
    name: 'Deluxe Mehndi Collection',
    price: 1999,
    image: mehndiKit,
    description: 'Everything you need for professional designs',
  },
];
