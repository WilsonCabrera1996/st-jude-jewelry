import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface GemstoneItem {
  name: string;
  englishName: string;
  description: string;
  accentColor: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about-page.component.html',
  styleUrls: ['./about-page.component.scss']
})
export class AboutPageComponent {
  readonly brandName = 'St Jude Jewelry';

  readonly naturalStones: GemstoneItem[] = [
    {
      name: 'Diamante',
      englishName: 'Diamond',
      description: 'Brillo eterno y pureza seleccionada para compromisos, aniversarios y piezas inolvidables.',
      accentColor: '#d9e2ec'
    },
    {
      name: 'Zafiro',
      englishName: 'Sapphire',
      description: 'Tonos profundos y sofisticados que aportan distinción clásica en anillos y colgantes.',
      accentColor: '#1d4ed8'
    },
    {
      name: 'Esmeralda',
      englishName: 'Emerald',
      description: 'Verdor natural vibrante que simboliza renovación, elegancia y carácter único.',
      accentColor: '#047857'
    },
    {
      name: 'Rubí',
      englishName: 'Ruby',
      description: 'Intensidad y pasión en piedras naturales cuidadosamente montadas en oro de 14kt.',
      accentColor: '#be123c'
    }
  ];

  readonly pillars = [
    {
      title: 'Oro Auténtico 14kt',
      description: 'Cada prenda está trabajada en oro de 14 quilates, garantizando durabilidad, brillo cálido y valor perdurable.'
    },
    {
      title: 'Amplia Variedad de Anillos',
      description: 'Desde solitarios y alianzas hasta diseños con piedras naturales para cada estilo y ocasión.'
    },
    {
      title: 'El Regalo Perfecto',
      description: 'Asesoría cercana para ayudarte a elegir esa pieza especial que convierte un momento en un recuerdo para siempre.'
    },
    {
      title: 'Delivery y Envíos Seguros',
      description: 'Recibe tus joyas con total comodidad y seguridad, tanto en entregas locales como envíos a todo Estados Unidos.'
    }
  ];
}