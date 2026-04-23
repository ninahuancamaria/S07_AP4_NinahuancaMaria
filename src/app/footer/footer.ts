import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {

  currentYear = new Date().getFullYear();

  links = [
    {
      titulo: 'Servicios',
      items: ['Consulta Veterinaria', 'Vacunación', 'Peluquería & Spa', 'Adopción', 'Hotel']
    },
    {
      titulo: 'Empresa',
      items: ['Quiénes somos', 'Nuestro equipo', 'Blog', 'Trabaja con nosotros']
    },
    {
      titulo: 'Soporte',
      items: ['Preguntas frecuentes', 'Política de privacidad', 'Términos de servicio', 'Contacto']
    }
  ];

  redes = [
    { nombre: 'Facebook',  emoji: '📘', url: '#' },
    { nombre: 'Instagram', emoji: '📸', url: '#' },
    { nombre: 'TikTok',    emoji: '🎵', url: '#' },
    { nombre: 'WhatsApp',  emoji: '💬', url: '#' }
  ];
}