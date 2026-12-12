import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Hero } from '../../components/hero/hero';
import { About } from '../../components/about/about';
import { Portfolio } from '../../components/portfolio/portfolio';
import { Contact } from '../../components/contact/contact';
import { Skills } from '../../components/skills/skills';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Hero, About, Skills, Portfolio, Contact, Footer],
  templateUrl: './home.html',
})
export class Home {}
