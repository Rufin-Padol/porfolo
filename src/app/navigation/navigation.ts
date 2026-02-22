import { Component, HostListener, signal, inject, OnInit } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

interface NavLink {
  label: string;
  href: string;
  icon: string;
  active: boolean;
}

@Component({
  selector: 'app-navigation',
  imports: [RouterLink],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation implements OnInit {

  private router = inject(Router);

  scrolled    = signal(false);
  mobileOpen  = signal(false);
  currentPath = signal('');

  navLinks = signal<NavLink[]>([
    { label: 'Accueil',  href: '/',         icon: '⌂',  active: true  },
    { label: 'Stack',    href: '/stack',     icon: '▦', active: false },
    { label: 'Projets',  href: '/projects',  icon: '▣', active: false },
    { label: 'Parcours', href: '/parcours',  icon: '➜', active: false },
    { label: 'Contact',  href: '/contact',   icon: '✉',  active: false },
  ]);

  ngOnInit(): void {
    // Sync active state with current route on load + navigation
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        const url = e.urlAfterRedirects === '/' ? '/' : e.urlAfterRedirects;
        this.currentPath.set(url);
        this.navLinks.update(links =>
          links.map(l => ({ ...l, active: l.href === url }))
        );
        this.mobileOpen.set(false);
      });

    // Set on first load
    const init = this.router.url === '/' ? '/' : this.router.url;
    this.currentPath.set(init);
    this.navLinks.update(links =>
      links.map(l => ({ ...l, active: l.href === init }))
    );
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 50);
  }

  navClasses() {
    const base = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300';
    return this.scrolled()
      ? `${base} bg-[#04060f]/85 backdrop-blur-xl border-b border-white/8 shadow-[0_0_30px_rgba(0,0,0,0.5)]`
      : `${base} bg-transparent`;
  }

  isActive(href: string): boolean {
    return this.currentPath() === href;
  }

  navigate(href: string): void {
    this.router.navigate([href]);
    this.mobileOpen.set(false);
  }

  toggleMobile(): void {
    this.mobileOpen.update(v => !v);
  }
}