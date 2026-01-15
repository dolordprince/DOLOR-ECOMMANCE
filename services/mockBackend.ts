import { Product, Order, OrderStatus, TrackingEvent, User, ProductCategory, ContentPage } from '../types';
import { MOCK_PRODUCTS_SEED } from '../constants';

// Local Storage Keys
const LS_PRODUCTS = 'dolor_products';
const LS_ORDERS = 'dolor_orders';
const LS_PAGES = 'dolor_pages';

const SEED_PAGES: ContentPage[] = [
  {
    id: 'pg-1',
    title: 'About Us',
    slug: 'about',
    content: '## About Dolor Tech Nigeria\n\nWe are Nigeria\'s leading enterprise-grade electronics provider.\n\n### Our Mission\nTo solve the power crisis in Nigeria using sustainable solar energy solutions and high-performance mobile technology.',
    metaTitle: 'About Dolor Tech | Nigeria Enterprise Electronics',
    metaDescription: 'Learn about Dolor Tech Nigeria and our mission to power the nation.',
    isPublished: true
  },
  {
    id: 'pg-2',
    title: 'Shipping Policy',
    slug: 'shipping',
    content: '## Shipping Information\n\nAll orders are processed within 24 hours. We deliver nationwide.\n\n- **Lagos**: 1-2 Business Days\n- **Abuja/PH**: 2-3 Business Days\n- **Nationwide**: 3-5 Business Days',
    metaTitle: 'Shipping Policy | Dolor Tech NG',
    metaDescription: 'Read our shipping policies and delivery times for Nigeria.',
    isPublished: true
  },
  {
    id: 'pg-3',
    title: 'FAQ',
    slug: 'faq',
    content: '## Frequently Asked Questions\n\n**Q: Do you offer warranties?**\nA: Yes, all high-ticket items come with a 3-year enterprise warranty valid at our Lagos service center.\n\n**Q: Can I return items?**\nA: We accept returns within 30 days of purchase for undamaged goods.',
    metaTitle: 'FAQ | Dolor Tech',
    metaDescription: 'Frequently asked questions about our products and services.',
    isPublished: true
  }
];

class MockBackend {
  private products: Product[];
  private orders: Order[];
  private pages: ContentPage[];

  constructor() {
    this.products = this.load(LS_PRODUCTS, MOCK_PRODUCTS_SEED);
    this.orders = this.load(LS_ORDERS, []);
    this.pages = this.load(LS_PAGES, SEED_PAGES);
  }

  private load<T>(key: string, defaultData: T): T {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultData;
  }

  private save(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Products
  getProducts(): Product[] {
    return this.products;
  }

  getProduct(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Omit<Product, 'id'>): Product {
    const newProduct = { ...product, id: `p-${Date.now()}` };
    // Use unshift to add to the beginning of the array so it shows up as "New/Featured" on homepage
    this.products.unshift(newProduct);
    this.save(LS_PRODUCTS, this.products);
    return newProduct;
  }

  updateProduct(product: Product): void {
    const index = this.products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      this.products[index] = product;
      this.save(LS_PRODUCTS, this.products);
    }
  }

  deleteProduct(id: string): void {
    this.products = this.products.filter(p => p.id !== id);
    this.save(LS_PRODUCTS, this.products);
  }

  // Orders
  createOrder(customer: { name: string; email: string }, items: any[], total: number): Order {
    const trackingNumber = `TRK-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
    // Simulate Invoice Generation
    console.log(`[System] Generating Invoice for ${customer.email}...`);
    console.log(`[System] Invoice sent to Admin (admin@dolor.tech)`);
    
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      customerName: customer.name,
      customerEmail: customer.email,
      items,
      total,
      status: OrderStatus.PENDING_VERIFICATION,
      paymentStatus: 'UNPAID',
      trackingNumber,
      createdAt: new Date().toISOString(),
      trackingEvents: [
        {
          date: new Date().toISOString(),
          status: OrderStatus.PENDING_VERIFICATION,
          location: 'Online System',
          description: 'Order placed. Waiting for payment confirmation.'
        }
      ]
    };
    this.orders.unshift(newOrder); // Newest first
    this.save(LS_ORDERS, this.orders);
    return newOrder;
  }

  getOrders(): Order[] {
    return this.orders;
  }

  getOrderByTracking(trackingNumber: string): Order | undefined {
    return this.orders.find(o => o.trackingNumber === trackingNumber);
  }

  verifyPayment(orderId: string): Order | undefined {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = OrderStatus.PROCESSING;
      order.paymentStatus = 'PAID';
      order.trackingEvents.push({
        date: new Date().toISOString(),
        status: OrderStatus.PROCESSING,
        location: 'Lagos Warehouse',
        description: 'Payment confirmed. Order is being prepared for shipping.'
      });
      this.save(LS_ORDERS, this.orders);
    }
    return order;
  }

  updateOrderStatus(orderId: string, status: OrderStatus, location: string, description: string): Order | undefined {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      order.trackingEvents.push({
        date: new Date().toISOString(),
        status,
        location,
        description
      });
      this.save(LS_ORDERS, this.orders);
    }
    return order;
  }

  // CMS Pages
  getPages(): ContentPage[] {
    return this.pages;
  }

  getPage(slug: string): ContentPage | undefined {
    return this.pages.find(p => p.slug === slug && p.isPublished);
  }

  getAllPagesAdmin(): ContentPage[] {
    return this.pages;
  }

  savePage(page: ContentPage): void {
    const index = this.pages.findIndex(p => p.id === page.id);
    if (index !== -1) {
      this.pages[index] = page;
    } else {
      this.pages.push({ ...page, id: `pg-${Date.now()}` });
    }
    this.save(LS_PAGES, this.pages);
  }

  deletePage(id: string): void {
    this.pages = this.pages.filter(p => p.id !== id);
    this.save(LS_PAGES, this.pages);
  }
}

export const backend = new MockBackend();