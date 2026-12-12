import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type Category = 'All' | 'Home' | 'Tech' | 'Accessories';
type PaymentMethod = 'card' | 'paypal';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Exclude<Category, 'All'>;
  visual: string;
  color: string;
  badge?: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Arc Table Lamp',
    description: 'Warm light, sculptural silhouette.',
    price: 89,
    category: 'Home',
    visual: '◖',
    color: '#e8d7c2',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Studio Headphones',
    description: 'A quieter world, in rich detail.',
    price: 149,
    category: 'Tech',
    visual: '◉',
    color: '#dce4dd',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Everyday Tote',
    description: 'Room for what matters.',
    price: 54,
    category: 'Accessories',
    visual: '▱',
    color: '#ead9d0',
  },
  {
    id: 4,
    name: 'Ceramic Pour-over Set',
    description: 'Slow mornings, better coffee.',
    price: 68,
    category: 'Home',
    visual: '◒',
    color: '#e6e2d2',
  },
  {
    id: 5,
    name: 'Pocket Speaker',
    description: 'Big sound. Small footprint.',
    price: 79,
    category: 'Tech',
    visual: '◉',
    color: '#d5e0e5',
    badge: 'Popular',
  },
  {
    id: 6,
    name: 'Daily Carry Bottle',
    description: 'Your hydration, beautifully sorted.',
    price: 38,
    category: 'Accessories',
    visual: '▯',
    color: '#e4d9c9',
  },
];

@Component({
  selector: 'app-ecommerce',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ecommerce.html',
})
export class Ecommerce {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly categories: Category[] = ['All', 'Home', 'Tech', 'Accessories'];
  readonly products = PRODUCTS;
  readonly activeCategory = signal<Category>('All');
  readonly cart = signal<Record<number, number>>({});
  readonly cartOpen = signal(false);
  readonly checkoutOpen = signal(false);
  readonly paymentMethod = signal<PaymentMethod>('card');
  readonly orderPlaced = signal(false);
  readonly notice = signal('');

  readonly visibleProducts = computed(() => {
    const category = this.activeCategory();
    return category === 'All' ? this.products : this.products.filter((product) => product.category === category);
  });

  readonly cartItems = computed(() =>
    this.products
      .filter((product) => this.cart()[product.id])
      .map((product) => ({ product, quantity: this.cart()[product.id] })),
  );

  readonly cartCount = computed(() => Object.values(this.cart()).reduce((total, quantity) => total + quantity, 0));
  readonly subtotal = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.price * item.quantity, 0),
  );
  readonly shipping = computed(() => (this.subtotal() === 0 || this.subtotal() >= 100 ? 0 : 6));
  readonly total = computed(() => this.subtotal() + this.shipping());

  selectCategory(category: Category): void {
    this.activeCategory.set(category);
  }

  navigateToSection(event: MouseEvent, sectionId: string, category?: Category): void {
    event.preventDefault();

    if (category) {
      this.selectCategory(category);
    }

    const host: HTMLElement = this.host.nativeElement;
    const shop = host.querySelector<HTMLElement>('.shop');
    const target = shop?.querySelector<HTMLElement>(`#${sectionId}`);

    if (!shop || !target) {
      return;
    }

    const top =
      target === shop
        ? 0
        : target.getBoundingClientRect().top - shop.getBoundingClientRect().top + shop.scrollTop;
    shop.scrollTo({ top, behavior: 'smooth' });
  }

  addToCart(product: Product): void {
    this.cart.update((cart) => ({ ...cart, [product.id]: (cart[product.id] ?? 0) + 1 }));
    this.notice.set(`${product.name} added to your bag.`);
  }

  changeQuantity(productId: number, change: number): void {
    this.cart.update((cart) => {
      const quantity = (cart[productId] ?? 0) + change;
      if (quantity <= 0) {
        const { [productId]: removed, ...remaining } = cart;
        return remaining;
      }
      return { ...cart, [productId]: quantity };
    });
  }

  openCart(): void {
    this.cartOpen.set(true);
    this.checkoutOpen.set(false);
    this.orderPlaced.set(false);
  }

  startCheckout(): void {
    this.cartOpen.set(false);
    this.checkoutOpen.set(true);
  }

  closeOverlays(): void {
    this.cartOpen.set(false);
    this.checkoutOpen.set(false);
  }

  placeOrder(event: SubmitEvent): void {
    event.preventDefault();
    this.orderPlaced.set(true);
    this.cart.set({});
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
  }
}
