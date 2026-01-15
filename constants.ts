import { ProductCategory } from './types';

export const APP_NAME = 'Dolor Tech';
export const CURRENCY = '₦';

export const CATEGORIES = [
  { id: ProductCategory.MOBILES, label: 'Smartphones' },
  { id: ProductCategory.SOLAR, label: 'Solar Systems' },
  { id: ProductCategory.INVERTERS, label: 'Inverters' },
  { id: ProductCategory.BATTERIES, label: 'Batteries' },
  { id: ProductCategory.ACCESSORIES, label: 'Accessories' },
];

// Mock Admin Credentials
export const ADMIN_EMAIL = 'admin@dolor.tech';
export const ADMIN_PASSWORD = 'admin';

export const MOCK_PRODUCTS_SEED = [
  {
    id: 'p1',
    name: 'Dolor X1 Solar Generator',
    description: 'High-efficiency 2000W portable solar generator. Perfect for surviving power outages in Lagos or Abuja.',
    price: 1500000,
    category: ProductCategory.SOLAR,
    imageUrl: 'https://picsum.photos/400/400?random=1',
    stock: 15,
    rating: 4.8,
    features: ['2000W Output', 'Fast Charging', 'Silent Operation'],
    specs: { 'Capacity': '2000Wh', 'Weight': '25kg' }
  },
  {
    id: 'p2',
    name: 'Dolor Z-Phone Pro',
    description: 'Flagship smartphone with enterprise-grade security and AI integration.',
    price: 950000,
    category: ProductCategory.MOBILES,
    imageUrl: 'https://picsum.photos/400/400?random=2',
    stock: 50,
    rating: 4.9,
    features: ['Titanium Frame', 'AI Processor', '2-Day Battery'],
    specs: { 'Screen': '6.8 OLED', 'Storage': '512GB' }
  },
  {
    id: 'p3',
    name: 'Hybrid Inverter 5kVA',
    description: 'Seamless power switching for uninterrupted business operations.',
    price: 850000,
    category: ProductCategory.INVERTERS,
    imageUrl: 'https://picsum.photos/400/400?random=3',
    stock: 10,
    rating: 4.7,
    features: ['Pure Sine Wave', 'LCD Display', 'Smart Monitoring'],
    specs: { 'Voltage': '48V', 'Efficiency': '98%' }
  }
];