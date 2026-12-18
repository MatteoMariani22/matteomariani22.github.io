import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService, TranslatePipe } from '../../i18n/language';

type Category = 'Tutti' | 'Casa' | 'Tecnologia' | 'Accessori';
type PaymentMethod = 'card' | 'paypal';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Exclude<Category, 'Tutti'>;
  visual: string;
  color: string;
  badge?: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Macchina caffè Americano',
    description: 'Mattine lente, caffè migliore.',
    price: 89,
    category: 'Casa',
    visual: 'assets/e-commerce/home/coffee-shop.svg',
    color: '#e8d7c2',
    badge: 'Più venduto',
  },
  {
    id: 7,
    name: 'Tablet',
    description: 'Per portare sempre con te tutto quello di cui hai bisogno.',
    price: 308,
    category: 'Tecnologia',
    visual: 'assets/e-commerce/tech/tablet.svg',
    color: '#cbe4c9',
  },
  {
    id: 13,
    name: 'Telescopio',
    description: 'Potrai guardare le stelle con una qualità professionale.',
    price: 4921,
    category: 'Accessori',
    visual: 'assets/e-commerce/accessories/telescope.svg',
    color: '#e4ddc9',
    badge: 'Popolare',
  },
  {
    id: 2,
    name: 'Lavatrice',
    description: 'Un mondo più silenzioso, ricco di vestiti puliti.',
    price: 149,
    category: 'Casa',
    visual: 'assets/e-commerce/home/washing-machine.svg',
    color: '#dce4dd',
    badge: 'Novità',
  },
  {
    id: 8,
    name: 'Smartphone',
    description: 'Un unico dispositivo, tanti account connessi.',
    price: 569,
    category: 'Tecnologia',
    visual: 'assets/e-commerce/tech/smartphone.svg',
    color: '#d9c9e4',
  },
  {
    id: 14,
    name: 'Occhiali da sole',
    description: 'Protezione per gli occhi con uno stile che non passa inosservato.',
    price: 298,
    category: 'Accessori',
    visual: 'assets/e-commerce/accessories/sunglasses.svg',
    color: '#e4c9c9',
    badge: 'Più venduto',
  },
  {
    id: 3,
    name: 'Padella per piadine',
    description: 'Cucina quello che più ti piace.',
    price: 24,
    category: 'Casa',
    visual: 'assets/e-commerce/home/frying-pan.svg',
    color: '#ead9d0',
  },
  {
    id: 9,
    name: 'Personal Computer',
    description: 'Una macchina potente ed uno schermo perfetto.',
    price: 1298,
    category: 'Tecnologia',
    visual: 'assets/e-commerce/tech/pc.svg',
    color: '#e4c9d3',
  },
  {
    id: 15,
    name: 'Lampada da tavolo',
    description: 'Per avere sempre una luce sulla tua scrivania.',
    price: 59,
    category: 'Accessori',
    visual: 'assets/e-commerce/accessories/lamp.svg',
    color: '#e4c9df',
  },
  {
    id: 4,
    name: 'Tostapane',
    description: 'Mattine lente, tostapane professionale.',
    price: 68,
    category: 'Casa',
    visual: 'assets/e-commerce/home/toaster.svg',
    color: '#e6e2d2',
  },
  {
    id: 10,
    name: 'Notebook',
    description: 'Una macchina potente ma portatile.',
    price: 1402,
    category: 'Tecnologia',
    visual: 'assets/e-commerce/tech/laptop.svg',
    color: '#c9dce4',
    badge: 'Popolare',
  },
  {
    id: 16,
    name: 'Gamepad',
    description: 'Un videogioco portatile per divertirti ovunque tu sia.',
    price: 324,
    category: 'Accessori',
    visual: 'assets/e-commerce/accessories/gamepad.svg',
    color: '#cfe4c9',
  },
  {
    id: 5,
    name: 'Forno ad incasso',
    description: 'Super potente. Bassi consumi.',
    price: 79,
    category: 'Casa',
    visual: 'assets/e-commerce/home/kitchen-pack-oven.svg',
    color: '#d5e0e5',
    badge: 'Popolare',
  },
  {
    id: 11,
    name: 'Impianto audio',
    description: 'Per ascoltare tutta la musica che ami al meglio.',
    price: 2108,
    category: 'Tecnologia',
    visual: 'assets/e-commerce/tech/speakers.svg',
    color: '#c9cee4',
  },
  {
    id: 17,
    name: 'Macchina fotografica',
    description: 'Una qualità professionale per vivere al meglio le tue passioni.',
    price: 819,
    category: 'Accessori',
    visual: 'assets/e-commerce/accessories/photographer.svg',
    color: '#c9e4da',
  },
  {
    id: 6,
    name: 'Forno a microonde',
    description: 'In un modo che va veloce per restare sempre al passo.',
    price: 38,
    category: 'Casa',
    visual: 'assets/e-commerce/home/microwave-oven.svg',
    color: '#e4d9c9',
  },
  {
    id: 12,
    name: 'Cuffie',
    description: 'Una qualità del suono ottima per un ascolto professionale.',
    price: 921,
    category: 'Tecnologia',
    visual: 'assets/e-commerce/tech/headphone.svg',
    color: '#dde4c9',
  },
  {
    id: 18,
    name: 'Joystick',
    description: 'Per una partita con gli amici.',
    price: 79,
    category: 'Accessori',
    visual: 'assets/e-commerce/accessories/joystick.svg',
    color: '#c9cde4',
    badge: 'Popolare',
  },
];

@Component({
  selector: 'app-ecommerce',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  templateUrl: './ecommerce.html',
})
export class Ecommerce {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly language = inject(LanguageService);

  readonly categories: Category[] = ['Tutti', 'Casa', 'Tecnologia', 'Accessori'];
  readonly products = PRODUCTS;
  readonly activeCategory = signal<Category>('Tutti');
  readonly cart = signal<Record<number, number>>({});
  readonly cartOpen = signal(false);
  readonly checkoutOpen = signal(false);
  readonly paymentMethod = signal<PaymentMethod>('card');
  readonly orderPlaced = signal(false);
  readonly noticeProduct = signal<Product | null>(null);
  readonly notice = computed(() => {
    const product = this.noticeProduct();
    return product
      ? `${this.language.translate(product.name)} ${this.language.translate('aggiunto al carrello.')}`
      : '';
  });

  readonly visibleProducts = computed(() => {
    const category = this.activeCategory();
    return category === 'Tutti' ? this.products : this.products.filter((product) => product.category === category);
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
    const target =
      shop?.id === sectionId ? shop : shop?.querySelector<HTMLElement>(`#${sectionId}`);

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
    this.noticeProduct.set(product);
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
    const locale = this.language.locale() === 'it' ? 'it-IT' : 'en-GB';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price);
  }
}
