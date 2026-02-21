import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, computed, ElementRef, HostListener, signal, ViewChild } from '@angular/core';
import { Project, ProjectFilter } from '../model/project.interface';
import { ProjectDetailModal } from "../project-detail-modal/project-detail-modal";
import { ProjectCard } from "../project-card/project-card";
import { PROJECTS_DATA } from '../model/projects.data';

 


@Component({
  selector: 'app-projects',
  imports: [CommonModule, ProjectDetailModal, ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements AfterViewInit {
  @ViewChild('particleCanvas') particleCanvas!: ElementRef<HTMLCanvasElement>;
  
  activeFilter = signal<string>('all');
  selectedProject = signal<Project | null>(null);
  projects = signal<Project[]>(PROJECTS_DATA);

  codeSnippets = [
    `@Service
class Deploy {
  ship() {...}
}`,
    `Docker + AWS
= Production`,
    `Spring + Angular
= Full-Stack`
  ];

  filters = computed<ProjectFilter[]>(() => {
    const all = this.projects().length;
    const fullstack = this.projects().filter(p => p.type === 'fullstack').length;
    const mobile = this.projects().filter(p => p.type === 'mobile').length;
    const web = this.projects().filter(p => p.type === 'web').length;

    return [
      { id: 'all', label: 'Tous', count: all, icon: '🎯' },
      { id: 'fullstack', label: 'Full-Stack', count: fullstack, icon: '🚀' },
      { id: 'mobile', label: 'Mobile', count: mobile, icon: '📱' },
      { id: 'web', label: 'Web', count: web, icon: '🌐' }
    ];
  });

  filteredProjects = computed(() => {
    if (this.activeFilter() === 'all') {
      return this.projects();
    }
    return this.projects().filter(p => p.type === this.activeFilter());
  });

  globalMetrics = computed(() => {
    const projects = this.projects();
    return {
      total: projects.length,
      deployed: projects.filter(p => p.status === 'deployed' || p.status === 'production').length,
      development: projects.filter(p => p.status === 'development').length
    };
  });

  ngAfterViewInit() {
    if (this.particleCanvas) {
      this.initParticles();
    }
  }

  setActiveFilter(filterId: string) {
    this.activeFilter.set(filterId);
  }

  openProjectModal(project: Project) {
    this.selectedProject.set(project);
  }

  closeProjectModal() {
    this.selectedProject.set(null);
  }

  getFilterClasses(active: boolean): string {
    const base = 'px-2 sm:px-6 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold transition-all duration-300 border-2';
    return active
      ? `${base} bg-gradient-to-r from-tech-blue to-purple-500 text-white border-transparent shadow-[0_0_30px_rgba(0,212,255,0.6)] scale-105`
      : `${base} bg-white/5 text-gray-400 border-white/20 hover:border-tech-blue/50 hover:text-tech-blue hover:scale-105`;
  }

  private initParticles() {
    const canvas = this.particleCanvas.nativeElement;
    const ctx = canvas.getContext('2d')!;
    
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const particles: Array<{x: number, y: number, vx: number, vy: number, radius: number}> = [];
    const particleCount = window.innerWidth < 768 ? 20 : 40;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            gradient.addColorStop(0, `rgba(0, 212, 255, ${(1 - dist / 150) * 0.3})`);
            gradient.addColorStop(1, `rgba(168, 85, 247, ${(1 - dist / 150) * 0.3})`);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
        ctx.fill();

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4);
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.5)');
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }
}