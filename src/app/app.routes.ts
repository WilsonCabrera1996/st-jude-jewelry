import { Routes } from '@angular/router';

export interface NavItem{
    label: string;
    route: string;
}

export const APP_ROUTES: Routes = [
{
    path: '',
    loadComponent: () =>
      import('./pages/home/home-page.component').then(m => m.HomePageComponent),
    data: { navLabel: 'Inicio', showInHeader: true, order: 1 }
  },
  {
    path: 'nosotros',
    loadComponent: () =>
      import('./pages/about/about-page.component').then(m => m.AboutPageComponent),
    data: { navLabel: 'Nosotros', showInHeader: true, order: 5 }
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contact/contact-page.component').then(m => m.ContactPageComponent),
    data: { navLabel: 'Contacto', showInHeader: true, order: 6 }
  },
 
  {
    path: '**',
    redirectTo: ''
  }

];
export function getHeaderNavItems(routes: Routes = APP_ROUTES): NavItem[] {
  return routes
    .filter(route => route.path !== '**' && route.data?.['showInHeader'] && route.data?.['navLabel'])
    .sort((a, b) => (a.data?.['order'] ?? 99) - (b.data?.['order'] ?? 99))
    .map(route => ({
      label: route.data!['navLabel'] as string,
      route: route.path === '' ? '/' : `/${route.path}`
    }));
}