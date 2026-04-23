import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Benefit {
  icon: string;
  title: string;
  description: string;
  bg: string;
  color: string;
}

export interface Testimonial {
  name: string;
  pet: string;
  comment: string;
  stars: number;
}

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './benefits.html',
  styleUrl: './benefits.css'
})
export class BenefitsComponent {

  benefits: Benefit[] = [
    {
      icon: '⏰',
      title: 'Atención 24/7',
      description: 'Emergencias veterinarias disponibles toda la semana. Tu mascota nunca estará sin ayuda cuando más lo necesite.',
      bg: '#dbeafe',
      color: '#2563EB'
    },
    {
      icon: '🏆',
      title: 'Vets certificados',
      description: 'Especialistas con certificación y más de 10 años de experiencia. Tu compañero en las mejores manos.',
      bg: '#cffafe',
      color: '#0891b2'
    },
    {
      icon: '💰',
      title: 'Precios accesibles',
      description: 'Planes de atención flexibles. El cuidado de mascotas no debe ser un lujo, sino un derecho.',
      bg: '#e0f2fe',
      color: '#0369a1'
    },
    {
      icon: '📱',
      title: 'App de seguimiento',
      description: 'Historial médico, resultados y citas desde tu celular. Todo al alcance de tus manos en tiempo real.',
      bg: '#eff6ff',
      color: '#3b82f6'
    }
  ];

  testimonials: Testimonial[] = [
    {
      name: 'María García',
      pet: 'Dueña de Luna 🐱',
      comment: 'El mejor servicio veterinario que he encontrado. ¡Luna salió feliz de cada visita!',
      stars: 5
    },
    {
      name: 'Carlos Pérez',
      pet: 'Dueño de Rocky 🐶',
      comment: 'Muy profesionales y cariñosos con los animales. Lo recomiendo totalmente sin dudarlo.',
      stars: 5
    },
    {
      name: 'Ana Torres',
      pet: 'Dueña de Mochi 🐹',
      comment: 'Adopté a mi hámster aquí y el proceso fue increíble. Responsables y transparentes.',
      stars: 5
    }
  ];

  getStars(count: number): number[] {
    return Array(count).fill(0);
  }
}