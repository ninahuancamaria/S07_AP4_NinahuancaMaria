import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  menuOpen = false;
 
  navLinks = [
    { label: 'Inicio',     href: '#inicio' },
    { label: 'Servicios',  href: '#servicios' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Contacto',   href: '#contacto' }
  ];
 
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
}
 