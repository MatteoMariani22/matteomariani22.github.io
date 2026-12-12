import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterLink],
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
