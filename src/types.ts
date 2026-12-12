export type CategorySlug =
  | 'pizza'
  | 'burgers'
  | 'fried-chicken'
  | 'sandwiches'
  | 'pasta'
  | 'french-fries'
  | 'beverages'
  | 'food-combos';

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  description: string;
  itemCount: number;
  image: string;
  focalClass?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  image: string;
  focalClass?: string;
  prepTime: string;
  calories: string;
  spiceLevel: 'Mild' | 'Medium' | 'Hot' | 'None';
  isVegetarian: boolean;
  featured: boolean;
  ingredients: string[];
  portions: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedPortion: string;
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  signatureDish: string;
  bio: string;
  initials: string;
  accentColor: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  content: string[];
  image: string;
  focalClass?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  rating: number;
  quote: string;
  orderedItem: string;
  initials: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequest: string;
  createdAt: string;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: 'upi' | 'card' | 'cod';
  items: {
    name: string;
    quantity: number;
    price: number;
    portion: string;
  }[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  gst: number;
  total: number;
  couponCode?: string;
  status: 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  createdAt: string;
  estimatedMinutes: number;
}

export interface FaqItem {
  id: string;
  category: 'Ordering' | 'Delivery' | 'Dining & Bookings' | 'Payments';
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kitchen' | 'Dishes' | 'Combos';
  caption: string;
  image: string;
  focalClass?: string;
}
