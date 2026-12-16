import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../i18n/language';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  styleUrl: './portfolio.scss',
  templateUrl: './portfolio.html',
})
export class Portfolio {
  rememberPrototypePosition(): void {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('portfolioPrototypeReturnScroll', String(window.scrollY));
    }
  }
}
