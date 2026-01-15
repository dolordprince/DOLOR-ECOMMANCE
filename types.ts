export enum ProductCategory {
  MOBILES = 'MOBILES',
  ACCESSORIES = 'ACCESSORIES',
  POWER_BANKS = 'POWER_BANKS',
  SOLAR = 'SOLAR',
  INVERTERS = 'INVERTERS',
  BATTERIES = 'BATTERIES'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  stock: number;
  rating: number;
  features: string[];
  specs: Record<string, string>;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum OrderStatus {
  PENDING_VERIFICATION = 'Pending Verification',
  PROCESSING = 'Processing',
  SHIPPED = 'Shipped',
  OUT_FOR_DELIVERY = 'Out for Delivery',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface TrackingEvent {
  date: string;
  status: OrderStatus;
  location: string;
  description: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  paymentStatus: 'PAID' | 'UNPAID';
  trackingNumber: string;
  createdAt: string;
  trackingEvents: TrackingEvent[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ContentPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  isPublished: boolean;
}