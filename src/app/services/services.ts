import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Service {
  icon: string;
  title: string;
  description: string;
  price: string;
  tag: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {

  services: Service[] = [
    {
      icon: '🏥',
      title: 'Consulta Veterinaria',
      description: 'Atención médica profesional con diagnóstico completo, revisión general y recomendaciones personalizadas para tu mascota.',
      price: 'Desde S/. 60',
      tag: 'Más popular'
    },
    {
      icon: '💉',
      title: 'Vacunación',
      description: 'Plan de vacunas completo adaptado a la edad, especie y estilo de vida. Carnets de vacunación actualizados.',
      price: 'Desde S/. 45',
      tag: 'Preventivo'
    },
    {
      icon: '✂️',
      title: 'Peluquería & Spa',
      description: 'Baño, corte, secado y perfumado profesional. Dejamos a tu mascota limpia, relajada y con un look increíble.',
      price: 'Desde S/. 50',
      tag: 'Premium'
    },
    {
      icon: '🐾',
      title: 'Adopción',
      description: 'Conectamos mascotas rescatadas con familias amorosas. Incluye microchip, vacunas y esterilización sin costo.',
      price: 'Gratuito',
      tag: 'Responsable'
    },
    {
      icon: '🛒',
      title: 'Tienda Pet',
      description: 'Alimentos balanceados, accesorios, juguetes y ropa para mascotas. Las mejores marcas a precios accesibles.',
      price: 'Variado',
      tag: 'Tienda'
    },
    {
      icon: '🏠',
      title: 'Hotel para Mascotas',
      description: 'Hospedaje seguro con cuidado 24/7, paseos diarios y cámaras en tiempo real para tu tranquilidad.',
      price: 'Desde S/. 80/día',
      tag: 'Hospedaje'
    }
  ];

  selectedService: Service | null = null;

  openDetail(service: Service): void {
    this.selectedService = service;
  }

  closeDetail(): void {
    this.selectedService = null;
  }
}