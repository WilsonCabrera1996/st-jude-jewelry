import { Component, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: 'footer.component.html',
  
})
export class SiteFooterComponent {
  storeName = input<string>('Tienda');
  tagline = input<string>('Plataforma de comercio electrónico');
  year = input<number>(new Date().getFullYear());
}