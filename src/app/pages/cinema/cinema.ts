import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { LanguageService, TranslatePipe } from '../../i18n/language';

type CinemaPage = 'home' | 'details' | 'seats' | 'checkout' | 'tickets' | 'profile';
type CinemaTab = 'home' | 'films' | 'tickets' | 'profile';

interface Movie {
  id: string;
  title: string;
  genre: string;
  duration: string;
  rating: string;
  description: string;
  posterClass: string;
}

interface CinemaTicket {
  movie: Movie;
  date: string;
  time: string;
  seats: string[];
  code: string;
}

const MOVIES: Movie[] = [
  {
    id: 'beyond-the-light',
    title: 'Oltre la luce',
    genre: 'Fantascienza',
    duration: '2h 08m',
    rating: '4.9',
    description: 'Un segnale inatteso raggiunge una stazione spaziale ai confini del sistema solare. La missione di una scienziata cambierà tutto.',
    posterClass: 'poster-orbit',
  },
  {
    id: 'sunken-city',
    title: 'La città sommersa',
    genre: 'Avventura',
    duration: '1h 52m',
    rating: '4.7',
    description: 'Un’antica mappa conduce tre esploratori verso una città nascosta sotto le onde e un segreto custodito da generazioni.',
    posterClass: 'poster-tide',
  },
  {
    id: 'sunday-away',
    title: 'Una domenica altrove',
    genre: 'Dramma',
    duration: '1h 46m',
    rating: '4.8',
    description: 'Un incontro casuale in una stazione di provincia trasforma una giornata qualunque in un nuovo inizio.',
    posterClass: 'poster-sunday',
  },
  {
    id: 'breath-of-the-sea',
    title: 'Il respiro del mare',
    genre: 'Thriller',
    duration: '2h 01m',
    rating: '4.6',
    description: 'Durante una notte di tempesta, una guardiana del faro riceve una richiesta d’aiuto che nessuno dovrebbe poter inviare.',
    posterClass: 'poster-noir',
  },
];

@Component({
  selector: 'app-cinema',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './cinema.html',
})
export class Cinema {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly language = inject(LanguageService);

  readonly movies = MOVIES;
  readonly featuredMovie = MOVIES[0];
  readonly page = signal<CinemaPage>('home');
  readonly activeTab = signal<CinemaTab>('home');
  readonly selectedMovie = signal<Movie>(this.featuredMovie);
  readonly selectedDate = signal('Oggi');
  readonly selectedTime = signal('19:45');
  readonly selectedSeats = signal<string[]>([]);
  readonly ticket = signal<CinemaTicket | null>(null);
  readonly dates = ['Oggi', 'Domani', 'Tra 2 giorni'];
  readonly showtimes = ['17:30', '19:45', '21:15'];
  readonly seatRows = ['A', 'B', 'C', 'D', 'E'];
  readonly seatColumns = [1, 2, 3, 4, 5, 6, 7];
  readonly ticketPrice = 9.5;
  readonly total = computed(() => this.selectedSeats().length * this.ticketPrice);

  private readonly unavailableSeats = new Set(['A3', 'A4', 'B5', 'C2', 'D6', 'E1']);

  openMovie(movie: Movie): void {
    this.selectedMovie.set(movie);
    this.selectedDate.set(this.dates[0]);
    this.selectedTime.set(this.showtimes[1]);
    this.selectedSeats.set([]);
    this.activeTab.set('films');
    this.showPage('details');
  }

  showHome(): void {
    this.activeTab.set('home');
    this.showPage('home');
  }

  showFilms(): void {
    this.activeTab.set('films');
    this.showPage('home');
    setTimeout(() => this.scrollToFilms());
  }

  showTickets(): void {
    this.activeTab.set('tickets');
    this.showPage('tickets');
  }

  showProfile(): void {
    this.activeTab.set('profile');
    this.showPage('profile');
  }

  goBack(): void {
    switch (this.page()) {
      case 'details':
        this.showHome();
        break;
      case 'seats':
        this.showPage('details');
        break;
      case 'checkout':
        this.showPage('seats');
        break;
      default:
        this.showHome();
    }
  }

  showSeatSelection(): void {
    this.selectedSeats.set([]);
    this.showPage('seats');
  }

  toggleSeat(row: string, column: number): void {
    const seat = `${row}${column}`;
    if (this.unavailableSeats.has(seat)) {
      return;
    }

    this.selectedSeats.update((seats) =>
      seats.includes(seat) ? seats.filter((selected) => selected !== seat) : [...seats, seat],
    );
  }

  isSeatSelected(row: string, column: number): boolean {
    return this.selectedSeats().includes(`${row}${column}`);
  }

  isSeatUnavailable(row: string, column: number): boolean {
    return this.unavailableSeats.has(`${row}${column}`);
  }

  goToCheckout(): void {
    this.showPage('checkout');
  }

  confirmBooking(event: SubmitEvent): void {
    event.preventDefault();
    this.ticket.set({
      movie: this.selectedMovie(),
      date: this.selectedDate(),
      time: this.selectedTime(),
      seats: [...this.selectedSeats()],
      code: `CINE-${String(Date.now()).slice(-6)}`,
    });
    this.activeTab.set('tickets');
    this.showPage('tickets');
  }

  formatPrice(price: number): string {
    const locale = this.language.locale() === 'it' ? 'it-IT' : 'en-GB';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  }

  private showPage(page: CinemaPage): void {
    const host: HTMLElement = this.host.nativeElement;
    const content = host.querySelector<HTMLElement>('.cinema-scroll');
    if (content) {
      content.scrollTop = 0;
    }
    this.page.set(page);
  }

  private scrollToFilms(): void {
    const host: HTMLElement = this.host.nativeElement;
    const content = host.querySelector<HTMLElement>('.cinema-scroll');
    const films = host.querySelector<HTMLElement>('#movie-list');
    if (!content || !films) {
      return;
    }

    content.scrollTo({
      top: films.offsetTop - content.offsetTop,
      behavior: 'smooth',
    });
  }
}
