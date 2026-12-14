import { Component, ElementRef, computed, inject, signal } from '@angular/core';

type MarketMode = 'sale' | 'rent';

interface Listing {
  id: number;
  mode: MarketMode;
  title: string;
  neighborhood: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  badge?: string;
}

const LISTINGS: Listing[] = [
  {
    id: 1,
    mode: 'sale',
    title: 'Attico con terrazza privata',
    neighborhood: 'Trastevere, Roma',
    price: '€ 685.000',
    bedrooms: 3,
    bathrooms: 2,
    area: 148,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    badge: 'In esclusiva',
  },
  {
    id: 2,
    mode: 'sale',
    title: 'Luce e quiete nel cuore di Prati',
    neighborhood: 'Prati, Roma',
    price: '€ 520.000',
    bedrooms: 3,
    bathrooms: 2,
    area: 126,
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
    badge: 'Nuovo',
  },
  {
    id: 3,
    mode: 'sale',
    title: 'Un loft dal fascino industriale',
    neighborhood: 'Testaccio, Roma',
    price: '€ 395.000',
    bedrooms: 2,
    bathrooms: 1,
    area: 92,
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 4,
    mode: 'rent',
    title: 'Un rifugio luminoso a Monti',
    neighborhood: 'Monti, Roma',
    price: '€ 1.850',
    bedrooms: 2,
    bathrooms: 2,
    area: 98,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    badge: 'Disponibile subito',
  },
  {
    id: 5,
    mode: 'rent',
    title: 'Elegante bilocale con giardino',
    neighborhood: 'San Giovanni, Roma',
    price: '€ 1.350',
    bedrooms: 1,
    bathrooms: 1,
    area: 72,
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 6,
    mode: 'rent',
    title: 'Spazi ampi, atmosfera rilassata',
    neighborhood: 'EUR, Roma',
    price: '€ 2.100',
    bedrooms: 3,
    bathrooms: 2,
    area: 132,
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
  },
];

@Component({
  selector: 'app-real-estate',
  standalone: true,
  templateUrl: './real-estate.html',
})
export class RealEstate {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly listings = LISTINGS;
  readonly activeMode = signal<MarketMode>('sale');
  readonly locationQuery = signal('');
  readonly contactSubmitted = signal(false);

  readonly visibleListings = computed(() => {
    const mode = this.activeMode();
    const query = this.locationQuery()
      .trim()
      .toLowerCase()
      .replace(/[,\s]+/g, ' ');

    return this.listings.filter((listing) => {
      if (listing.mode !== mode) {
        return false;
      }

      const location = `${listing.title} ${listing.neighborhood}`.toLowerCase().replace(/[,\s]+/g, ' ');
      return location.includes(query);
    });
  });

  selectMode(mode: MarketMode): void {
    this.activeMode.set(mode);
  }

  updateLocation(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.locationQuery.set(input.value);
    }
  }

  navigateToSection(event: Event, sectionId: string, mode?: MarketMode): void {
    event.preventDefault();

    if (mode) {
      this.selectMode(mode);
    }

    this.scrollToSection(sectionId);
  }

  showListings(event: Event): void {
    event.preventDefault();
    this.scrollToSection('estate-listings');
  }

  submitContact(event: Event): void {
    event.preventDefault();
    this.contactSubmitted.set(true);
  }

  resetSearch(): void {
    this.locationQuery.set('');
  }

  private scrollToSection(sectionId: string): void {
    const host: HTMLElement = this.host.nativeElement;
    const page = host.querySelector<HTMLElement>('.estate');
    const target = page?.querySelector<HTMLElement>(`#${sectionId}`);

    if (!page || !target) {
      return;
    }

    const top = target.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop;
    page.scrollTo({ top, behavior: 'smooth' });
  }
}
