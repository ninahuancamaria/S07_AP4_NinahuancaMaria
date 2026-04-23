import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  heroTitle    = 'Tu mascota merece lo mejor';
  heroSubtitle = 'Cuidado veterinario, adopción, tienda y peluquería en un solo lugar. ¡Porque ellos son parte de tu familia!';

  scrollToContact(): void {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}