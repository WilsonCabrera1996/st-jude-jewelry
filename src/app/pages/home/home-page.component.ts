import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface EarringShowcaseItem {
  id: number;
  name: string;
  material: string;
  stoneOrDetail: string;
  price: number;
  imagePath: string;
  badge?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent {
  readonly brandName = 'St Jude Jewelry';

  // Imagen de fondo del banner principal (puedes cambiarla por tu foto de portada o colección)
  readonly heroBackgroundImage = encodeURI('/images/joyeria-home.webp');

  // Mostramos 6 aretes de presentación (del 1 al 6; puedes agregar del 7 al 10 cuando gustes)
  readonly featuredEarrings = signal<EarringShowcaseItem[]>([
    {
      id: 1,
      name: 'Aretes Solitarios Clásicos 14kt',
      material: 'Oro 14kt',
      stoneOrDetail: 'Brillo atemporal',
      price: 185,
      imagePath: encodeURI('/images/aretes de jahir 1.png'),
      badge: 'Destacado'
    },
    {
      id: 2,
      name: 'Aretes con Piedra Natural',
      material: 'Oro 14kt',
      stoneOrDetail: 'Piedra natural seleccionada',
      price: 240,
      imagePath: encodeURI('/images/aretes de jahir 2.png'),
      badge: 'Nuevo'
    },
    {
      id: 3,
      name: 'Aretes Corte Elegante',
      material: 'Oro 14kt',
      stoneOrDetail: 'Acabado pulido espejo',
      price: 210,
      imagePath: encodeURI('/images/aretes de jahir 3.png')
    },
    {
      id: 4,
      name: 'Aretes Esmeralda & Oro 14kt',
      material: 'Oro 14kt',
      stoneOrDetail: 'Inspiración piedra natural',
      price: 295,
      imagePath: encodeURI('/images/aretes de jahir 4.png'),
      badge: 'Nuevo'
    },
    {
      id: 5,
      name: 'Aretes Rubí & Detalle Fino',
      material: 'Oro 14kt',
      stoneOrDetail: 'Tono vibrante en montura 14kt',
      price: 275,
      imagePath: encodeURI('/images/aretes de jahir 5.png')
    },
    {
      id: 6,
      name: 'Aretes Zafiro Edición Especial',
      material: 'Oro 14kt',
      stoneOrDetail: 'Diseño para ocasión especial',
      price: 310,
      imagePath: encodeURI('/images/aretes de jahir 6.png')
    }
  ]);

  formatPrice(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  }
}