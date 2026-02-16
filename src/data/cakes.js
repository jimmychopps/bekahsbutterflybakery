export const categories = [
  {
    id: 'birthday',
    name: 'Birthday Cakes',
    description: 'Make their special day unforgettable with a custom birthday cake designed just for them.',
    startingPrice: 45,
    image: '/placeholder-birthday.svg',
    items: [
      { name: 'Classic Vanilla Celebration', price: 45, servings: '10-12' },
      { name: 'Chocolate Dream Layer Cake', price: 55, servings: '12-15' },
      { name: 'Funfetti Butterfly Cake', price: 50, servings: '10-12' },
      { name: 'Custom Theme Cake', price: 65, servings: '15-20' },
    ],
  },
  {
    id: 'wedding',
    name: 'Wedding Cakes',
    description: 'Elegant, tiered wedding cakes crafted with love for your perfect day.',
    startingPrice: 250,
    image: '/placeholder-wedding.svg',
    items: [
      { name: 'Two-Tier Elegance', price: 250, servings: '40-50' },
      { name: 'Three-Tier Classic', price: 350, servings: '60-80' },
      { name: 'Four-Tier Grand', price: 500, servings: '100-120' },
      { name: 'Custom Design Consultation', price: null, servings: 'Varies' },
    ],
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    description: 'Perfectly portioned cupcakes in a variety of flavors, great for any occasion.',
    startingPrice: 30,
    image: '/placeholder-cupcakes.svg',
    items: [
      { name: 'Classic Dozen (Vanilla or Chocolate)', price: 30, servings: '12' },
      { name: 'Assorted Flavor Dozen', price: 36, servings: '12' },
      { name: 'Mini Cupcakes (24 count)', price: 28, servings: '24' },
      { name: 'Decorated Theme Cupcakes', price: 42, servings: '12' },
    ],
  },
  {
    id: 'custom',
    name: 'Custom Cakes',
    description: 'Dream it, and we\'ll create it. Fully custom cakes for any theme or occasion.',
    startingPrice: 75,
    image: '/placeholder-custom.svg',
    items: [
      { name: 'Custom Shaped Cake', price: 75, servings: '10-15' },
      { name: 'Photo Cake', price: 55, servings: '12-15' },
      { name: 'Sculpted 3D Cake', price: 150, servings: '20-30' },
      { name: 'Custom Consultation', price: null, servings: 'Varies' },
    ],
  },
  {
    id: 'cookies',
    name: 'Custom Decorated Cookies',
    description: 'Hand-decorated sugar cookies that are almost too pretty to eat. Almost.',
    startingPrice: 36,
    image: '/placeholder-cookies.svg',
    items: [
      { name: 'Decorated Dozen', price: 36, servings: '12' },
      { name: 'Party Pack (24)', price: 60, servings: '24' },
      { name: 'Mini Cookie Favors (36)', price: 72, servings: '36' },
      { name: 'Custom Design Cookies', price: 48, servings: '12' },
    ],
  },
];

export const featuredCakes = [
  {
    name: 'Butterfly Garden Cake',
    description: 'Our signature three-layer vanilla cake with buttercream butterflies and edible flowers.',
    price: 65,
    image: '/placeholder-featured1.svg',
    category: 'custom',
  },
  {
    name: 'Rose Gold Elegance',
    description: 'A stunning two-tier cake with rose gold accents, perfect for weddings and anniversaries.',
    price: 280,
    image: '/placeholder-featured2.svg',
    category: 'wedding',
  },
  {
    name: 'Rainbow Sprinkle Cupcakes',
    description: 'A dozen colorful cupcakes topped with swirled buttercream and rainbow sprinkles.',
    price: 36,
    image: '/placeholder-featured3.svg',
    category: 'cupcakes',
  },
];
