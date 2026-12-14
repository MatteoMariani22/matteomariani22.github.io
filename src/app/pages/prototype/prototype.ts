import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Ecommerce } from '../ecommerce/ecommerce';
import { RealEstate } from '../real-estate/real-estate';

@Component({
  selector: 'app-prototype',
  standalone: true,
  imports: [Header, Footer, Ecommerce, RealEstate],
  templateUrl: './prototype.html',
  styleUrl: './prototype.scss',
})
export class Prototype {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly urlexample = String(this.route.snapshot.data['urlexample'] ?? 'matteomariani.local');
  readonly title = String(this.route.snapshot.data['title'] ?? 'Prototype');
  readonly eyebrow = String(this.route.snapshot.data['eyebrow'] ?? 'Prototype');
  readonly description = String(this.route.snapshot.data['description'] ?? '');
  readonly index = String(this.route.snapshot.data['index'] ?? '00');
  readonly body = String(this.route.snapshot.data['body'] ?? '');
  readonly image = String(this.route.snapshot.data['image'] ?? '');
  readonly altImage = String(this.route.snapshot.data['altImage'] ?? '');
  readonly isEcommerce = Boolean(this.route.snapshot.data['ecommerce']);
  readonly isRealEstate = Boolean(this.route.snapshot.data['realEstate']);
  readonly workInProgress = Boolean(this.route.snapshot.data['workInProgress']);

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
}
