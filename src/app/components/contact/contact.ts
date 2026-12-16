import { Component } from '@angular/core';
import { TranslatePipe } from '../../i18n/language';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [TranslatePipe],
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {}
