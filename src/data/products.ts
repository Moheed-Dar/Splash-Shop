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
    category: 'all',
  },
  {
    id: '2',
    name: 'Bridal Mehndi Kit',
    price: 1299,
    image: mehndiKit,
    description: 'Complete kit with stencils and design templates',
    category: 'all',
  },
  {
    id: '3',
    name: 'Mehndi Design Book',
    price: 499,
    image: mehndiBook,
    description: '100+ traditional and modern designs',
    category: 'all',
  },
  {
    id: '4',
    name: 'Mehndi Essential Oil',
    price: 399,
    image: mehndiOil,
    description: 'Enhances color and longevity of henna',
    category: 'all',
  },
  {
    id: '5',
    name: 'Professional Henna Cone Set',
    price: 799,
    image: mehndiCone,
    description: 'Set of 5 premium quality henna cones',
    category: 'all',
  },
  {
    id: '6',
    name: 'Deluxe Mehndi Collection',
    price: 1999,
    image: mehndiKit,
    description: 'Everything you need for professional designs',
    category: 'all',
  },
  // Bridal Products
  {
    id: '7',
    name: 'Bridal Mehndi Package',
    price: 3999,
    image: mehndiCone,
    description: 'Complete bridal mehndi service with intricate designs',
    category: 'bridal',
  },
  {
    id: '8',
    name: 'Bridal Henna Cones Set',
    price: 899,
    image: mehndiKit,
    description: 'Premium quality cones for bridal mehndi application',
    category: 'bridal',
  },
  {
    id: '9',
    name: 'Bridal Design Book',
    price: 699,
    image: mehndiBook,
    description: 'Exclusive bridal mehndi design collection',
    category: 'bridal',
  },
  // Party Products
  {
    id: '10',
    name: 'Party Mehndi Set',
    price: 799,
    image: mehndiCone,
    description: 'Quick and beautiful designs for party occasions',
    category: 'party',
  },
  {
    id: '11',
    name: 'Party Design Templates',
    price: 299,
    image: mehndiBook,
    description: 'Trendy and modern mehndi designs for parties',
    category: 'party',
  },
  {
    id: '12',
    name: 'Party Glitter Set',
    price: 499,
    image: mehndiKit,
    description: 'Add sparkle to your party mehndi designs',
    category: 'party',
  },
  // Engagement Products
  {
    id: '13',
    name: 'Engagement Mehndi Package',
    price: 1999,
    image: mehndiCone,
    description: 'Special engagement ceremony mehndi designs',
    category: 'engagement',
  },
  {
    id: '14',
    name: 'Engagement Design Kit',
    price: 1299,
    image: mehndiKit,
    description: 'Complete kit for engagement mehndi application',
    category: 'engagement',
  },
  {
    id: '15',
    name: 'Couple Name Design',
    price: 599,
    image: mehndiBook,
    description: 'Customize mehndi with couple names',
    category: 'engagement',
  },
  // Anniversary Products
  {
    id: '16',
    name: 'Anniversary Special Design',
    price: 999,
    image: mehndiCone,
    description: 'Celebrate love with special anniversary mehndi',
    category: 'anniversary',
  },
  {
    id: '17',
    name: 'Anniversary Mehndi Kit',
    price: 799,
    image: mehndiKit,
    description: 'Romantic designs for anniversary celebrations',
    category: 'anniversary',
  },
  {
    id: '18',
    name: 'Heart Design Collection',
    price: 499,
    image: mehndiBook,
    description: 'Romantic heart-themed mehndi patterns',
    category: 'anniversary',
  },
];

export const categories = [
  { id: 'bridal', name: 'Bridal Mehndi', description: 'Intricate designs for your special day' },
  { id: 'party', name: 'Party Mehndi', description: 'Trendy designs for celebrations' },
  { id: 'engagement', name: 'Engagement Mehndi', description: 'Beautiful designs for your engagement' },
  { id: 'anniversary', name: 'Anniversary Mehndi', description: 'Romantic designs for your special day' },
];
