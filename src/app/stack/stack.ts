import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, signal, ViewChild } from '@angular/core';


interface Phase {
  id: number;
  title: string;
  subtitle: string;
  keyword: string;
  icon: string;
  tools: string[];
  description: string;
  metric: string;
  color: string;
}



@Component({
  selector: 'app-stack',
  imports: [CommonModule],
  templateUrl: './stack.html',
  styleUrl: './stack.css',
})
export class Stack {

 
  @ViewChild('neuralCanvas') neuralCanvas!: ElementRef<HTMLCanvasElement>;

  expandedPhase = signal<number | null>(null);
  isMobile = signal(false);

  phases = signal<Phase[]>([
    {
      id: 1,
      title: 'Analyse',
      subtitle: 'Penser avant de coder',
      keyword: 'PRÉCISION',
      icon: 'brain',
      tools: ['UML', 'Adobe Xd', 'Wireframes'],
      description: 'Modélisation complète de l\'architecture. Prototypage de l\'expérience. Zéro ambiguïté avant la première ligne de code.',
      metric: '100% projets avec UML',
      color: 'tech-blue'
    },
    {
      id: 2,
      title: 'Build',
      subtitle: 'Fondations inébranlables',
      keyword: 'ROBUSTESSE',
      icon: 'code',
      tools: ['Java 17', 'Spring Boot', 'Angular', 'TypeScript'],
      description: 'APIs RESTful sécurisées. Logique métier propre. Interfaces réactives et modulaires.',
      metric: '8+ apps full-stack déployées',
      color: 'green-400'
    },
    {
      id: 3,
      title: 'Ship',
      subtitle: 'De dev à production',
      keyword: 'AUTONOMIE',
      icon: 'rocket',
      tools: ['Docker', 'AWS', 'Ansible', 'Git'],
      description: 'Containerisation pour cohérence. Déploiement automatisé. Formation autodidacte avec mentors.',
      metric: '6+ déploiements cloud réussis',
      color: 'purple-500'
    },
    {
      id: 4,
      title: 'Teach',
      subtitle: 'Transmission & Leadership',
      keyword: 'IMPACT',
      icon: 'users',
      tools: ['Java', 'Spring Boot', 'Angular', 'Flutter'],
      description: 'Formation d\'équipes en interne chez Mbemnova. Vulgarisation technique. Montée en compétence collective.',
      metric: '20+ développeurs formés',
      color: 'yellow-400'
    }
  ]);

  @HostListener('window:resize')
  onResize() {
    this.checkMobile();
  }

  ngAfterViewInit() {
    this.checkMobile();
    this.drawNeuralNetwork();
  }

  checkMobile() {
    this.isMobile.set(window.innerWidth < 1024);
  }

  formatId(id: number): string {
  return id.toString().padStart(2, '0');
}


  togglePhase(id: number) {
    this.expandedPhase.set(this.expandedPhase() === id ? null : id);
  }

  getIcon(type: string): string {
    const icons: Record<string, string> = {
      brain: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>',
      code: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>',
      rocket: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
      users: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>'
    };
    return icons[type] || '';
  }

  private drawNeuralNetwork() {
    if (!this.neuralCanvas) return;

    const canvas = this.neuralCanvas.nativeElement;
    const ctx = canvas.getContext('2d')!;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const nodes: Array<{x: number, y: number, radius: number, vx: number, vy: number}> = [];
    const nodeCount = 40;

    // Generate nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update positions
      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
      });

      // Draw connections
      nodes.forEach((node1, i) => {
        nodes.slice(i + 1).forEach(node2 => {
          const dx = node1.x - node2.x;
          const dy = node1.y - node2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(node1.x, node1.y);
            ctx.lineTo(node2.x, node2.y);
            
            const gradient = ctx.createLinearGradient(node1.x, node1.y, node2.x, node2.y);
            gradient.addColorStop(0, `rgba(0, 212, 255, ${(1 - distance / 150) * 0.3})`);
            gradient.addColorStop(1, `rgba(168, 85, 247, ${(1 - distance / 150) * 0.3})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      // Draw nodes
      nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
        ctx.fill();

        // Glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 4);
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