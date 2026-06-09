import { Product, Testimonial } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'honey-white-gojjam',
    name: 'Pure Gojjam White Honey',
    category: 'honey',
    description: 'Sourced from the high-altitude forests of the Gojjam mountains, this prized white honey is thick, smooth, and mildly floral. Highly sought-after for its premium quality and therapeutic properties.',
    price: 490,
    pricePerUnit: '500g Glass Jar',
    image: '/src/assets/images/ethiopian_honey_jar_1780988594292.png',
    rating: 4.9,
    reviewsCount: 42,
    benefits: [
      '100% Raw & Unrefined',
      'Harvested from organic wildflower nectars',
      'Rich in antioxidants and natural enzymes',
      'Prized traditional remedy'
    ],
    stock: 15,
    popular: true,
    origin: 'Gojjam Mountains, Ethiopia'
  },
  {
    id: 'honey-amber-kaffa',
    name: 'Kaffa Forest Wildflower Honey',
    category: 'honey',
    description: 'Harvested from wild hives in the UNESCO Biosphere reserve of the Kaffa rainforest. This rich amber honey is robust, earthy, and inflected with spicy wild notes. Simply pure nature in a jar.',
    price: 390,
    pricePerUnit: '500g Glass Jar',
    image: '/src/assets/images/ethiopian_honey_jar_1780988594292.png',
    rating: 4.8,
    reviewsCount: 29,
    benefits: [
      'Deep, complex flavor profile',
      'Ethically & sustainably harvested',
      'Contains natural pollen particles',
      'Great for tea, baking or direct consumption'
    ],
    stock: 24,
    popular: false,
    origin: 'Kaffa Rainforest, Ethiopia'
  },
  {
    id: 'butter-spiced-sheno',
    name: 'Sheno Traditional Spiced Butter (Niter Qibe)',
    category: 'butter',
    description: 'Crafted using age-old churning techniques and clarified with fresh local cardamom, garlic, ginger, sacred Koseret (Ethopian herbal mint), and Besobila (sacred basil). The fragrant backbone of classic Ethiopian cuisine.',
    price: 680,
    pricePerUnit: '500g Clarified Tub',
    image: '/src/assets/images/traditional_butter_1780988608276.png',
    rating: 5.0,
    reviewsCount: 56,
    benefits: [
      'Slowly clarified for rich, deep aroma',
      'Infused with authentic organic Highland herbs',
      'Essential for authentic Doro Wat and Kitfo',
      'Long shelf-life due to traditional refinement'
    ],
    stock: 12,
    popular: true,
    origin: 'Sheno Grasslands, Ethiopia'
  },
  {
    id: 'butter-fresh-traditional',
    name: 'Premium Pure Table Butter',
    category: 'butter',
    description: 'Creamy, fresh, traditional unsalted butter produced from organic cows milk. Slowly hand-churned in traditional clay pots for a dense, velvety texture and mild sweetness. Perfect for daily spreads and baking.',
    price: 540,
    pricePerUnit: '500g block in banana leaves',
    image: '/src/assets/images/traditional_butter_1780988608276.png',
    rating: 4.7,
    reviewsCount: 18,
    benefits: [
      '100% organic pasture-raised cows',
      'Rich, velvety texture and pure dairy flavor',
      'No added additives, colorants or preservatives',
      'Wrapped traditionally in banana leaves for freshness'
    ],
    stock: 18,
    popular: false,
    origin: 'Fiche Highlands, Ethiopia'
  },
  {
    id: 'honeycomb-organic-wild',
    name: 'Wild Harvest Golden Honeycomb',
    category: 'honey',
    description: 'A pure block of original, untouched honeycomb, cut straight from pristine highland hives. Chewy, incredibly rich, and dripping with natural nectar. A true delicacy for connoisseurs.',
    price: 580,
    pricePerUnit: '400g Wooden Tray',
    image: '/src/assets/images/hero_honey_butter_1780988581240.png',
    rating: 4.9,
    reviewsCount: 15,
    benefits: [
      'Direct from the hive, untouched by human machinery',
      'Includes active beneficial pollen & royal jelly traces',
      'Chew directly to release fresh honey and natural wax',
      'Beautiful presentation in a rustic tray'
    ],
    stock: 8,
    popular: true,
    origin: 'Bale Mountains, Ethiopia'
  },
  {
    id: 'tishal-royal-harvest-box',
    name: 'Tishal Royal Heritage Gift Box',
    category: 'gift',
    description: 'A beautifully packaged wooden slide-box conveying the heritage of Ethiopian flavors. Includes 500g of Gojjam White Honey, 500g of Sheno Spiced Butter (Niter Qibe), and a hand-crafted traditional wooden honey scoop.',
    price: 1350,
    pricePerUnit: 'Premium Crafted Gift Set',
    image: '/src/assets/images/hero_honey_butter_1780988581240.png',
    rating: 5.0,
    reviewsCount: 22,
    benefits: [
      'Elegant, rustic gift box packaging',
      'Combines our two most premium products',
      'Includes traditional olive-wood honey dipper',
      'Ideal for wedding gifts, holiday celebrations and family honorings'
    ],
    stock: 5,
    popular: true,
    origin: 'Tishal Artisan Workshop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Wzo. Tigist Yohannes',
    role: 'Home Chef & Food Blogger',
    rating: 5,
    content: 'The Sheno Spiced Butter has the exact same fragrant aroma my grandmother used to make. It elevated my Doro Wat! It gets delivered promptly in tightly sealed tubs.',
    date: 'May 12, 2026'
  },
  {
    id: 'test-2',
    author: 'Dr. Eyob Daniel',
    role: 'Nutrition Specialist',
    rating: 5,
    content: 'Since I discovered Tishals Gojjam White Honey, I have replaced all processed sugar in my clinic suggestions. It is 100% authentic, you can taste the raw honey-comb purity.',
    date: 'June 01, 2026'
  },
  {
    id: 'test-3',
    author: 'Daniel Hailu',
    role: 'Addis Ababa Resident',
    rating: 5,
    content: 'Very efficient online ordering process! I placed my order via Telegram, and they delivered it right to my home in Bole. Payment through Telebirr was smooth.',
    date: 'June 07, 2026'
  }
];
