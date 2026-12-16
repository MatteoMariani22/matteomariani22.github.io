import { Component } from '@angular/core';
import { TranslatePipe } from '../../i18n/language';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [TranslatePipe],
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {}

