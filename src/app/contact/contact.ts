import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface ContactForm {
  nombre:   string;
  email:    string;
  telefono: string;
  mascota:  string;
  servicio: string;
  mensaje:  string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {

  formData: ContactForm = {
    nombre:   '',
    email:    '',
    telefono: '',
    mascota:  '',
    servicio: '',
    mensaje:  ''
  };

  servicios: string[] = [
    'Consulta Veterinaria',
    'Vacunación',
    'Peluquería & Spa',
    'Adopción',
    'Tienda Pet',
    'Hotel para Mascotas'
  ];

  enviado  = false;
  loading  = false;
  errorMsg = '';

  onSubmit(): void {
    if (!this.formData.nombre || !this.formData.email || !this.formData.mensaje) {
      this.errorMsg = '⚠️ Por favor completa los campos obligatorios (nombre, email y mensaje).';
      return;
    }

    this.errorMsg = '';
    this.loading  = true;

    // Simula el envío al servidor
    setTimeout(() => {
      this.loading = false;
      this.enviado = true;
      this.resetForm();
    }, 1600);
  }

  resetForm(): void {
    this.formData = {
      nombre:   '',
      email:    '',
      telefono: '',
      mascota:  '',
      servicio: '',
      mensaje:  ''
    };
  }

  nuevoMensaje(): void {
    this.enviado = false;
  }
}