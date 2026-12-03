import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { getHeaderNavItems } from '../../../app.routes';
export interface NavItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  // Estado reactivo al scroll
  isScrolled = signal<boolean>(false);


  isMobileMenuOpen = signal<boolean>(false);

  // Contador temporal de productos en carrito (luego se conecta a tu CartService)
  cartCount = signal<number>(2);

  navItems: NavItem[] = getHeaderNavItems();

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrollOffset = window.scrollY || document.documentElement.scrollTop || 0;
    this.isScrolled.set(scrollOffset > 30);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update(value => !value);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}