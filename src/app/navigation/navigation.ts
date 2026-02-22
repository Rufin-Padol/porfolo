import { Component, HostListener, signal } from '@angular/core';


interface NavLink {
  label: string;
  href: string;
  active: boolean;
}
@Component({
  selector: 'app-navigation',
  imports: [],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation {

  scrolled = signal(false);
  mobileOpen = signal(false);
  
  navLinks = signal<NavLink[]>([
    { label: 'Accueil', href: '#hero', active: true },
    { label: 'Stack', href: '#stack', active: false },
    { label: 'Projets', href: '/projects', active: false },
    { label: 'Parcours', href: '/parcours', active: false },
  ]);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 50);
  }

  navClasses() {
    const base = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300';
    return this.scrolled() 
      ? `${base} bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-lg`
      : `${base} bg-transparent`;
  }

  getLinkClasses(active: boolean) {
    const base = 'text-sm font-medium transition-all duration-300 relative';
    return active 
      ? `${base} text-tech-blue after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-0.5 after:bg-tech-blue after:shadow-[0_0_10px_rgba(0,212,255,0.8)]`
      : `${base} text-gray-400 hover:text-tech-blue`;
  }

  setActive(href: string) {
    this.navLinks.update(links => 
      links.map(link => ({ ...link, active: link.href === href }))
    );
  }

  toggleMobile() {
    this.mobileOpen.update(v => !v);
  }
}