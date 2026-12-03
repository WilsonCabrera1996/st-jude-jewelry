import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.scss']
})
export class ContactPageComponent {
  contactForm: FormGroup;
  isSubmitted = signal<boolean>(false);

  readonly storeInfo = {
    address: '3700 Bergenline Avenue, Union City, New Jersey',
    phoneDisplay: '(201) 867-1744',
    phoneHref: 'tel:+12018671744',
    shippingNote: 'Shipments throughout the United States • Envíos a todo Estados Unidos',
    specialty: 'Garments in 14kt Gold • Prendas en Oro 14kt',
    mapEmbedUrl: 'https://maps.google.com/maps?q=3700%20Bergenline%20Ave,%20Union%20City,%20NJ&t=&z=15&ie=UTF8&iwloc=&output=embed'
  };

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['Consulta sobre prendas 14kt', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // Aquí conectarás luego tu servicio de envío de correos o API
    console.log('Formulario enviado:', this.contactForm.value);
    this.isSubmitted.set(true);
    this.contactForm.reset({ subject: 'Consulta sobre prendas 14kt' });
  }
}