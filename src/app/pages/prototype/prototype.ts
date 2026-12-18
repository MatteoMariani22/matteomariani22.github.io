import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Ecommerce } from '../ecommerce/ecommerce';
import { RealEstate } from '../real-estate/real-estate';
import { UsedCars } from '../used-cars/used-cars';
import { TranslatePipe } from '../../i18n/language';
import { Cinema } from '../cinema/cinema';

@Component({
  selector: 'app-prototype',
  standalone: true,
  imports: [Header, Footer, Ecommerce, Cinema, RealEstate, UsedCars, TranslatePipe],
  templateUrl: './prototype.html',
  styleUrl: './prototype.scss',
})
export class Prototype {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly urlexample = String(this.route.snapshot.data['urlexample'] ?? 'matteomariani.local');
  readonly title = String(this.route.snapshot.data['title'] ?? 'Prototype');
  readonly eyebrow = String(this.route.snapshot.data['eyebrow'] ?? 'Prototype');
  readonly description = String(this.route.snapshot.data['description'] ?? '');
  readonly index = String(this.route.snapshot.data['index'] ?? '00');
  readonly image = String(this.route.snapshot.data['image'] ?? '');
  readonly altImage = String(this.route.snapshot.data['altImage'] ?? '');
  readonly prototype = String(this.route.snapshot.data['prototype']);
  readonly activeAppTab = signal<'home' | 'catalog' | 'cart' | 'info'>('home');
  readonly deviceTime = signal('--:--');

  constructor() {
    afterNextRender(() => {
      if (this.prototype !== 'flutterCommerce' && this.prototype !== 'flutterCinema') {
        return;
      }

      this.updateDeviceTime();
      const interval = setInterval(() => this.updateDeviceTime(), 1000);
      this.destroyRef.onDestroy(() => clearInterval(interval));
    });
  }

  backToPortfolio(event: Event): void {
    event.preventDefault();

    if (typeof window === 'undefined') {
      void this.router.navigate(['/']);
      return;
    }

    const savedPosition = sessionStorage.getItem('portfolioPrototypeReturnScroll');

    void this.router.navigate(['/']).then(() => {
      if (savedPosition !== null) {
        const scrollPosition = Number(savedPosition);
        sessionStorage.removeItem('portfolioPrototypeReturnScroll');

        setTimeout(() => {
          window.scrollTo({ top: Number.isFinite(scrollPosition) ? scrollPosition : 0 });
        });
      }
    });
  }

  private updateDeviceTime(): void {
    this.deviceTime.set(
      new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      }).format(new Date()),
    );
  }
}
