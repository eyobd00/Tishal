export type ProductCategory = 'honey' | 'butter' | 'gift';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number; // in ETB (Ethiopian Birr)
  pricePerUnit: string; // e.g., "500g Glass Jar", "1kg Block", "Traditional Clay Pot (1kg)"
  image: string;
  rating: number;
  reviewsCount: number;
  benefits: string[];
  stock: number;
  popular: boolean;
  origin: string; // e.g., "Gojjam Mountains", "Kaffa Forest", "Sheno Grasslands"
  active?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = 'telebirr' | 'cbe-birr' | 'cash-on-delivery';

export interface Order {
  id: string;
  fullName: string;
  phone: string;
  alternativePhone?: string;
  telegramUsername?: string;
  deliveryAddress: string;
  city: string;
  paymentMethod: PaymentMethod;
  paymentAccountName?: string;
  paymentTransactionId?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  content: string;
  date: string;
}
