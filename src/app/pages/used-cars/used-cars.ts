import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { LanguageService, TranslatePipe } from '../../i18n/language';

type CarMode = 'sale' | 'rent';
type InventoryFilter = 'all' | CarMode;

interface Car {
  id: number;
  name: string;
  edition: string;
  year: number;
  mileage: string;
  fuel: string;
  transmission: string;
  price: number;
  priceUnit?: string;
  mode: CarMode;
  image: string;
  badge?: string;
}

const CARS: Car[] = [
  {
    id: 1,
    name: 'Porsche 911 Carrera',
    edition: '3.0 PDK · Sport Chrono',
    year: 2022,
    mileage: '18.400 km',
    fuel: 'Benzina',
    transmission: 'Automatico',
    price: 124900,
    mode: 'sale',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
    badge: 'Selezione Shift',
  },
  {
    id: 2,
    name: 'BMW Serie 3 Touring',
    edition: '320d xDrive · M Sport',
    year: 2021,
    mileage: '42.000 km',
    fuel: 'Diesel',
    transmission: 'Automatico',
    price: 489,
    priceUnit: '/ mese',
    mode: 'rent',
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85',
    badge: 'Noleggio flessibile',
  },
  {
    id: 3,
    name: 'Audi RS 5 Sportback',
    edition: '2.9 V6 TFSI · quattro',
    year: 2023,
    mileage: '9.800 km',
    fuel: 'Benzina',
    transmission: 'Automatico',
    price: 82500,
    mode: 'sale',
    image:
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85',
    badge: 'Nuovo arrivo',
  },
  {
    id: 4,
    name: 'Mercedes-Benz GLC',
    edition: '300e Plug-in Hybrid · AMG Line',
    year: 2023,
    mileage: '12.000 km',
    fuel: 'Ibrida plug-in',
    transmission: 'Automatico',
    price: 790,
    priceUnit: '/ mese',
    mode: 'rent',
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85',
    badge: 'Pronta consegna',
  },
  {
    id: 5,
    name: 'Range Rover Evoque',
    edition: '2.0 D · R-Dynamic SE',
    year: 2022,
    mileage: '24.500 km',
    fuel: 'Diesel',
    transmission: 'Automatico',
    price: 46900,
    mode: 'sale',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Moscow%2C_Range_Rover_Evoque_red-beige%2C_Sept_2025_01.jpg/1280px-Moscow%2C_Range_Rover_Evoque_red-beige%2C_Sept_2025_01.jpg',
    badge: 'Prezzo ribassato',
  },
  {
    id: 6,
    name: 'Tesla Model 3',
    edition: 'Long Range · Dual Motor',
    year: 2024,
    mileage: '6.200 km',
    fuel: 'Elettrica',
    transmission: 'Automatico',
    price: 649,
    priceUnit: '/ mese',
    mode: 'rent',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tesla_Model_3_Standard.jpg/1280px-Tesla_Model_3_Standard.jpg',
    badge: '100% elettrica',
  },
];

@Component({
  selector: 'app-used-cars',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './used-cars.html',
})
export class UsedCars {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly language = inject(LanguageService);

  readonly cars = CARS;
  readonly activeFilter = signal<InventoryFilter>('all');
  readonly searchQuery = signal('');
  readonly selectedCar = signal('');
  readonly contactSubmitted = signal(false);

  readonly visibleCars = computed(() => {
    const filter = this.activeFilter();
    const query = this.searchQuery().trim().toLowerCase();

    return this.cars.filter((car) => {
      const matchesMode = filter === 'all' || car.mode === filter;
      const searchText = (['it', 'en'] as const)
        .map(
          (language) =>
            `${this.language.translate(car.name, language)} ${this.language.translate(car.edition, language)} ${this.language.translate(car.fuel, language)}`,
        )
        .join(' ')
        .toLowerCase();
      const matchesQuery = searchText.includes(query);
      return matchesMode && matchesQuery;
    });
  });

  selectFilter(filter: InventoryFilter): void {
    this.activeFilter.set(filter);
  }

  updateSearch(event: Event): void {
    const input = event.target;
    if (input instanceof HTMLInputElement) {
      this.searchQuery.set(input.value);
    }
  }

  navigateToSection(event: Event, sectionId: string, filter?: InventoryFilter): void {
    event.preventDefault();
    if (filter) {
      this.selectFilter(filter);
    }
    this.scrollToSection(sectionId);
  }

  showCars(event: Event): void {
    event.preventDefault();
    this.scrollToSection('cars-inventory');
  }

  requestInfo(car: Car): void {
    this.selectedCar.set(car.name);
    this.contactSubmitted.set(false);
    this.scrollToSection('cars-contact');
  }

  formatPrice(price: number): string {
    const locale = this.language.locale() === 'it' ? 'it-IT' : 'en-GB';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price);
  }

  submitContact(event: Event): void {
    event.preventDefault();
    this.contactSubmitted.set(true);
  }

  private scrollToSection(sectionId: string): void {
    const host: HTMLElement = this.host.nativeElement;
    const page = host.querySelector<HTMLElement>('.used-cars');
    const target =
      sectionId === 'cars-top' ? page : page?.querySelector<HTMLElement>(`#${sectionId}`);
    if (!page || !target) {
      return;
    }

    const top =
      target === page
        ? 0
        : target.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop;
    page.scrollTo({ top, behavior: 'smooth' });
  }
}
