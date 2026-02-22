import { CommonModule } from '@angular/common';
import {
  Component,
  signal,
  AfterViewInit,
  ViewChild,
  ElementRef,
  OnDestroy,
} from '@angular/core';
import { RouterLink } from "@angular/router";

// ─────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────
interface Metric   { value: string; label: string; prefix: string; }
interface TechCard { name: string; icon: string; sub: string; border: string; bg: string; glow: string; dot: string; }
interface PipelineStep { id: number; label: string; sublabel: string; state: 'pending' | 'running' | 'done'; }
interface TerminalLine { icon: string; text: string; color: string; }
interface Particle {
  x: number; y: number; vx: number; vy: number;
  r: number; color: string; alpha: number; life: number; maxLife: number;
}

@Component({
  selector: 'app-hero',
  imports: [CommonModule, RouterLink],
  templateUrl: './hero.html',
})
export class Hero implements AfterViewInit, OnDestroy {

  @ViewChild('particleCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // ─── Visibility gates (8 items) ────────────────────────────────
  // Each index controls a block: badge, name, role, desc, cta, photo, pipeline, stack
  visible = signal<boolean[]>(Array(8).fill(false));

  // ─── Metrics ───────────────────────────────────────────────────
  metrics = signal<Metric[]>([
    { value: '8+',  label: 'Projets déployés', prefix: 'COUNT:' },
    { value: '10+', label: 'Technologies',      prefix: 'STACK:' },
    { value: '20+', label: 'Devs formés',       prefix: 'IMPACT:' },
  ]);

  // ─── Tech Stack ────────────────────────────────────────────────
  // techStack = signal<TechCard[]>([
  //   { name: 'Spring Boot',  icon: '🍃', sub: 'REST · Security · JPA',  border: 'border-emerald-500/20', bg: 'bg-emerald-500/5',  glow: 'bg-emerald-500/8',  dot: 'bg-emerald-400' },
  //   { name: 'Angular',      icon: '🔴', sub: 'Signals · RxJS · SSR',   border: 'border-red-500/20',     bg: 'bg-red-500/5',      glow: 'bg-red-500/8',      dot: 'bg-red-400' },
  //   { name: 'UML · Merise', icon: '📐', sub: 'Architecture · DDD',      border: 'border-violet-500/20', bg: 'bg-violet-500/5',   glow: 'bg-violet-500/8',   dot: 'bg-violet-400' },
  //   { name: 'AWS',          icon: '☁️', sub: 'EC2 · S3 · RDS · ECS',  border: 'border-amber-500/20',   bg: 'bg-amber-500/5',    glow: 'bg-amber-500/8',    dot: 'bg-amber-400' },
  //   { name: 'Docker',       icon: '🐳', sub: 'Compose · CI/CD',         border: 'border-sky-500/20',     bg: 'bg-sky-500/5',      glow: 'bg-sky-500/8',      dot: 'bg-sky-400' },
  //   { name: 'PostgreSQL',   icon: '🐘', sub: 'Modélisation · Perf',    border: 'border-blue-500/20',    bg: 'bg-blue-500/5',     glow: 'bg-blue-500/8',     dot: 'bg-blue-400' },
  //   { name: 'Java',         icon: '☕', sub: 'OOP · Patterns · SOLID',  border: 'border-orange-500/20',  bg: 'bg-orange-500/5',   glow: 'bg-orange-500/8',   dot: 'bg-orange-400' },
  //   { name: 'TypeScript',   icon: '🔷', sub: 'Typage strict · ESNext',  border: 'border-cyan-500/20',    bg: 'bg-cyan-500/5',     glow: 'bg-cyan-500/8',     dot: 'bg-cyan-400' },
  //   { name: 'Git · GitHub', icon: '🔀', sub: 'GitFlow · PR · Reviews',  border: 'border-slate-500/20',   bg: 'bg-slate-500/5',    glow: 'bg-slate-500/8',    dot: 'bg-slate-400' },
  //   { name: 'Tailwind CSS', icon: '🎨', sub: 'Design System · Tokens',  border: 'border-teal-500/20',    bg: 'bg-teal-500/5',     glow: 'bg-teal-500/8',     dot: 'bg-teal-400' },
  //   { name: 'Redis',        icon: '⚡', sub: 'Cache · Sessions · Pub/Sub', border: 'border-red-600/20',   bg: 'bg-red-600/5',      glow: 'bg-red-600/8',      dot: 'bg-red-500' },
  //   { name: 'Kubernetes',   icon: '⎈',  sub: 'Orchestration · Helm · K8s', border: 'border-blue-600/20',  bg: 'bg-blue-600/5',     glow: 'bg-blue-600/8',     dot: 'bg-blue-500' },
  //   { name: 'Terraform',    icon: '🏗️', sub: 'IaC · AWS · Modules',       border: 'border-violet-600/20', bg: 'bg-violet-600/5',   glow: 'bg-violet-600/8',   dot: 'bg-violet-500' },
  //   { name: 'Ansible',      icon: '🤖', sub: 'Automatisation · Playbooks', border: 'border-rose-500/20',   bg: 'bg-rose-500/5',     glow: 'bg-rose-500/8',     dot: 'bg-rose-400' },
  //   { name: 'OAuth2 · JWT', icon: '🔐', sub: 'Auth · Keycloak · Sécurité', border: 'border-yellow-500/20', bg: 'bg-yellow-500/5',   glow: 'bg-yellow-500/8',   dot: 'bg-yellow-400' },
  //   { name: 'Microservices',icon: '🔗', sub: 'DDD · API Gateway · Event',  border: 'border-indigo-500/20', bg: 'bg-indigo-500/5',   glow: 'bg-indigo-500/8',   dot: 'bg-indigo-400' },
  //   { name: 'Figma',        icon: '🎭', sub: 'UI/UX · Prototyping · DS',   border: 'border-pink-500/20',   bg: 'bg-pink-500/5',     glow: 'bg-pink-500/8',     dot: 'bg-pink-400' },
  // ]);

  techStack = signal<TechCard[]>([
  { name: 'Spring Boot',  icon: 'devicon-spring-plain',        sub: 'REST · Security · JPA',  border: 'border-emerald-500/20', bg: 'bg-emerald-500/5', glow: 'bg-emerald-500/8', dot: 'bg-emerald-400' },

  { name: 'Angular',      icon: 'devicon-angularjs-plain',     sub: 'Signals · RxJS · SSR',   border: 'border-red-500/20',     bg: 'bg-red-500/5',      glow: 'bg-red-500/8',      dot: 'bg-red-400' },

  { name: 'UML · Merise', icon: 'devicon-unifiedmodelinglanguage-plain',
                                                            sub: 'Architecture · DDD',      border: 'border-violet-500/20', bg: 'bg-violet-500/5',   glow: 'bg-violet-500/8',   dot: 'bg-violet-400' },

  { name: 'AWS',          icon: 'devicon-amazonwebservices-plain-wordmark',
                                                            sub: 'EC2 · S3 · RDS · ECS',    border: 'border-amber-500/20',   bg: 'bg-amber-500/5',    glow: 'bg-amber-500/8',    dot: 'bg-amber-400' },

  { name: 'Docker',       icon: 'devicon-docker-plain',        sub: 'Compose · CI/CD',         border: 'border-sky-500/20',     bg: 'bg-sky-500/5',      glow: 'bg-sky-500/8',      dot: 'bg-sky-400' },

  { name: 'PostgreSQL',   icon: 'devicon-postgresql-plain',   sub: 'Modélisation · Perf',     border: 'border-blue-500/20',    bg: 'bg-blue-500/5',     glow: 'bg-blue-500/8',     dot: 'bg-blue-400' },

  { name: 'Java',         icon: 'devicon-java-plain',         sub: 'OOP · Patterns · SOLID',   border: 'border-orange-500/20',  bg: 'bg-orange-500/5',   glow: 'bg-orange-500/8',   dot: 'bg-orange-400' },

  { name: 'TypeScript',   icon: 'devicon-typescript-plain',  sub: 'Typage strict · ESNext',   border: 'border-cyan-500/20',    bg: 'bg-cyan-500/5',     glow: 'bg-cyan-500/8',     dot: 'bg-cyan-400' },

  { name: 'Git · GitHub', icon: 'devicon-github-original',   sub: 'GitFlow · PR · Reviews',   border: 'border-slate-500/20',   bg: 'bg-slate-500/5',    glow: 'bg-slate-500/8',    dot: 'bg-slate-400' },
{
  name: 'OAuth2 · JWT',
  icon: 'devicon-keycloak-plain',
  sub: 'Auth · Keycloak · Sécurité',
  border: 'border-yellow-500/20',
  bg: 'bg-yellow-500/5',
  glow: 'bg-yellow-500/8',
  dot: 'bg-yellow-400'
},
  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-plain', sub: 'Design System · Tokens',   border: 'border-teal-500/20',    bg: 'bg-teal-500/5',     glow: 'bg-teal-500/8',     dot: 'bg-teal-400' },

  { name: 'Redis',        icon: 'devicon-redis-plain',       sub: 'Cache · Sessions · Pub/Sub',
                                                            border: 'border-red-600/20',     bg: 'bg-red-600/5',      glow: 'bg-red-600/8',      dot: 'bg-red-500' },

  { name: 'Kubernetes',   icon: 'devicon-kubernetes-plain', sub: 'Orchestration · Helm · K8s',
                                                            border: 'border-blue-600/20',    bg: 'bg-blue-600/5',     glow: 'bg-blue-600/8',     dot: 'bg-blue-500' },

  { name: 'Terraform',    icon: 'devicon-terraform-plain',  sub: 'IaC · AWS · Modules',
                                                            border: 'border-violet-600/20', bg: 'bg-violet-600/5',   glow: 'bg-violet-600/8',   dot: 'bg-violet-500' },

  { name: 'Ansible',      icon: 'devicon-ansible-plain',    sub: 'Automatisation · Playbooks',
                                                            border: 'border-rose-500/20',   bg: 'bg-rose-500/5',     glow: 'bg-rose-500/8',     dot: 'bg-rose-400' },
{
  name: 'Microservices',
  icon: 'devicon-spring-plain',
  sub: 'DDD · API Gateway · Event',
  border: 'border-indigo-500/20',
  bg: 'bg-indigo-500/5',
  glow: 'bg-indigo-500/8',
  dot: 'bg-indigo-400'
},
  { name: 'Figma',        icon: 'devicon-figma-plain',      sub: 'UI/UX · Prototyping · DS',
                                                            border: 'border-pink-500/20',   bg: 'bg-pink-500/5',     glow: 'bg-pink-500/8',     dot: 'bg-pink-400' },
]);

  // ─── Pipeline ──────────────────────────────────────────────────
  pipelineSteps = signal<PipelineStep[]>([
    { id: 1, label: 'Analyse',  sublabel: 'UML · Specs',   state: 'pending' },
    { id: 2, label: 'Build',    sublabel: 'Code · Review',  state: 'pending' },
    { id: 3, label: 'Test',     sublabel: 'Unit · E2E',     state: 'pending' },
    { id: 4, label: 'Deploy',   sublabel: 'AWS · Docker',   state: 'pending' },
    { id: 5, label: 'Monitor',  sublabel: 'Logs · Alerts',  state: 'pending' },
  ]);

  // ─── Terminal ──────────────────────────────────────────────────
  private allTerminalLines: TerminalLine[] = [
    { icon: '→', text: '> Initializing CI/CD pipeline...', color: 'text-slate-400' },
    { icon: '→', text: '> Loading project configuration...', color: 'text-slate-400' },
    { icon: '✓', text: 'UML diagrams validated (15 use cases)', color: 'text-emerald-400' },
    { icon: '✓', text: 'Architecture review passed — DDD compliant', color: 'text-emerald-400' },
    { icon: '⟳', text: 'Compiling Spring Boot application...', color: 'text-cyan-400' },
    { icon: '✓', text: 'BUILD SUCCESS — 0 warnings, 0 errors', color: 'text-emerald-400' },
    { icon: '⟳', text: 'Running test suite (147 tests)...', color: 'text-cyan-400' },
    { icon: '✓', text: 'Tests passed: 147/147 — Coverage: 94%', color: 'text-emerald-400' },
    { icon: '⟳', text: 'Building Docker image (multi-stage)...', color: 'text-cyan-400' },
    { icon: '✓', text: 'Image built: rufin/app:3.2.1 (128 MB)', color: 'text-emerald-400' },
    { icon: '⟳', text: 'Pushing to AWS ECR...', color: 'text-cyan-400' },
    { icon: '✓', text: 'Deployed to ECS — 3 tasks running', color: 'text-emerald-400' },
    { icon: '✓', text: '🚀 Production is LIVE — rufin-portfolio.aws.com', color: 'text-cyan-300' },
  ];

  visibleTerminalLines = signal<TerminalLine[]>([]);
  showCursor = signal(false);

  // ─── Canvas ────────────────────────────────────────────────────
  private ctx!: CanvasRenderingContext2D;
  private animId!: number;
  private particles: Particle[] = [];
  private W = 0;
  private H = 0;
  private readonly COLORS = ['#00d4ff', '#a855f7', '#00ff88', '#38bdf8'];
  private readonly COUNT = 120;
  private timeouts: ReturnType<typeof setTimeout>[] = [];

  // ─────────────────────────────────────────────
  ngAfterViewInit(): void {
    this.initCanvas();
    this.buildParticles();
    this.loop();
    window.addEventListener('resize', this.onResize);
    this.runEntrance();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.onResize);
    this.timeouts.forEach(clearTimeout);
  }

  // ─── Entrance sequence ─────────────────────────────────────────
  private runEntrance(): void {
    const delays = [0, 80, 200, 350, 500, 150, 800, 1050];
    delays.forEach((delay, i) => {
      const t = setTimeout(() => {
        this.visible.update(v => {
          const next = [...v];
          next[i] = true;
          return next;
        });
        // Start pipeline & terminal after block 6 appears
        if (i === 6) this.runPipeline();
      }, delay);
      this.timeouts.push(t);
    });
  }

  // ─── Pipeline animation ────────────────────────────────────────
  private runPipeline(): void {
    const steps = this.pipelineSteps();

    // Terminal lines timing
    const lineTimings = [0, 180, 400, 650, 900, 1300, 1600, 2050, 2400, 2850, 3200, 3700, 4100];

    lineTimings.forEach((delay, i) => {
      const t = setTimeout(() => {
        if (i < this.allTerminalLines.length) {
          this.visibleTerminalLines.update(lines => [...lines, this.allTerminalLines[i]]);
        }
      }, delay + 900);
      this.timeouts.push(t);
    });

    // Pipeline step states
    const stepSchedule = [
      { idx: 0, state: 'running' as const, at: 300 },
      { idx: 0, state: 'done'    as const, at: 900 },
      { idx: 1, state: 'running' as const, at: 950 },
      { idx: 1, state: 'done'    as const, at: 1700 },
      { idx: 2, state: 'running' as const, at: 1750 },
      { idx: 2, state: 'done'    as const, at: 2450 },
      { idx: 3, state: 'running' as const, at: 2500 },
      { idx: 3, state: 'done'    as const, at: 3500 },
      { idx: 4, state: 'running' as const, at: 3550 },
      { idx: 4, state: 'done'    as const, at: 4300 },
    ];

    stepSchedule.forEach(({ idx, state, at }) => {
      const t = setTimeout(() => {
        this.pipelineSteps.update(s => {
          const next = [...s];
          next[idx] = { ...next[idx], state };
          return next;
        });
      }, at + 800);
      this.timeouts.push(t);
    });

    // Show cursor at end
    const t = setTimeout(() => this.showCursor.set(true), 5500);
    this.timeouts.push(t);
  }

  // ─── Canvas ────────────────────────────────────────────────────
  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.resize(canvas);
  }

  private resize(c: HTMLCanvasElement): void {
    this.W = c.width  = window.innerWidth;
    this.H = c.height = window.innerHeight;
  }

  private readonly onResize = (): void => {
    this.resize(this.canvasRef.nativeElement);
    this.buildParticles();
  };

  private buildParticles(): void {
    this.particles = Array.from({ length: this.COUNT }, () => this.makeParticle());
  }

  private makeParticle(): Particle {
    const maxLife = Math.random() * 250 + 80;
    return {
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.3,
      color: this.COLORS[Math.floor(Math.random() * this.COLORS.length)],
      alpha: Math.random() * 0.45 + 0.07,
      life: 0,
      maxLife,
    };
  }

  private loop = (): void => {
    const { ctx, W, H, particles } = this;
    ctx.clearRect(0, 0, W, H);

    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.life++;
      const prog = p.life / p.maxLife;
      const fade = prog < 0.15 ? prog / 0.15 : prog > 0.85 ? (1 - prog) / 0.15 : 1;

      if (p.x < -5 || p.x > W + 5 || p.y < -5 || p.y > H + 5 || p.life >= p.maxLife) {
        Object.assign(p, this.makeParticle()); continue;
      }

      ctx.globalAlpha = p.alpha * fade;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Connection lines
    ctx.lineWidth = 0.4;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          ctx.globalAlpha = (1 - d / 100) * 0.06;
          ctx.strokeStyle = '#00d4ff';
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    this.animId = requestAnimationFrame(this.loop);
  };
}