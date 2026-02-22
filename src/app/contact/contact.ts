import {
  Component, signal, AfterViewInit,
  ViewChild, ElementRef, OnDestroy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

interface QuickStat  { value: string; label: string; }
interface AvailInfo  { icon: string; label: string; value: string; color: string; }

interface Particle {
  x: number; y: number; vx: number; vy: number;
  r: number; color: string; alpha: number;
  life: number; maxLife: number;
  pulse: number; pulseSpeed: number;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
})
export class Contact implements AfterViewInit, OnDestroy {

  @ViewChild('contactCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // ─── UI State ───────────────────────────────────────────────────
  show    = signal(false);
  sending = signal(false);
  sent    = signal(false);

  // 3 signals séparés — ngModel ne peut pas muter un signal<object> directement
  formName    = signal('');
  formEmail   = signal('');
  formMessage = signal('');

 projectTypes = signal<string[]>([
  '▣ Application web',
  '▢ App mobile',
  '▦ Architecture système',
  '▧ Formation équipe',
  '◈ Sécurité / DevOps',
  '◉ Autre projet',
]);
  selectedType = signal<string>('');

  selectType(t: string): void {
    this.selectedType.set(this.selectedType() === t ? '' : t);
  }

  // ─── Static data ────────────────────────────────────────────────
  quickStats = signal<QuickStat[]>([
    { value: '8+',  label: 'Projets livrés' },
    { value: '20+', label: 'Devs formés' },
    { value: '3+',  label: 'Années dev' },
  ]);

  availabilityInfo = signal<AvailInfo[]>([
    { icon: '⏱', label: 'Temps de réponse',   value: 'Moins de 24h',          color: 'text-cyan-400' },
    { icon: '◎', label: 'Localisation',        value: 'Douala · Remote OK',    color: 'text-emerald-400' },
    { icon: '◉', label: 'Disponibilité',       value: 'Ouvert aux missions',   color: 'text-violet-400' },
  ]);

  // ─── Form submission ─────────────────────────────────────────────
  async sendMessage(): Promise<void> {
    const name    = this.formName().trim();
    const email   = this.formEmail().trim();
    const message = this.formMessage().trim();
    if (!name || !email || !message) return;

    this.sending.set(true);

    const type    = this.selectedType() ? `\nType de projet : ${this.selectedType()}` : '';
    const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
    const body    = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}${type}\n\n${message}`
    );

    await new Promise(r => setTimeout(r, 800));
    window.open(`mailto:awerufin2@gmail.com?subject=${subject}&body=${body}`, '_self');

    this.sending.set(false);
    this.sent.set(true);

    // Reset after 8s
    setTimeout(() => {
      this.sent.set(false);
      this.formName.set('');
      this.formEmail.set('');
      this.formMessage.set('');
      this.selectedType.set('');
    }, 8000);
  }

  // ─────────────────────────────────────────────
  // CANVAS — Electric field + floating nodes
  // ─────────────────────────────────────────────
  private ctx!: CanvasRenderingContext2D;
  private animId!: number;
  private particles: Particle[] = [];
  private nodes: { x: number; y: number; r: number; color: string; alpha: number; vx: number; vy: number }[] = [];
  private W = 0; private H = 0;
  private frame = 0;

  private readonly COLORS = ['#00d4ff', '#a855f7', '#00ff88'];

  ngAfterViewInit(): void {
    const c = this.canvasRef.nativeElement;
    this.ctx = c.getContext('2d')!;
    this.resize(c);
    this.buildScene();
    this.loop();
    window.addEventListener('resize', this.onResize);
    setTimeout(() => this.show.set(true), 80);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.onResize);
  }

  private resize(c: HTMLCanvasElement) {
    this.W = c.width = window.innerWidth;
    this.H = c.height = window.innerHeight;
  }
  private readonly onResize = () => { this.resize(this.canvasRef.nativeElement); this.buildScene(); };

  private buildScene(): void {
    // Floating particles
    this.particles = Array.from({ length: 120 }, () => this.makeParticle());

    // Large glowing nodes (connection points)
    this.nodes = Array.from({ length: 8 }, () => ({
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      r: Math.random() * 3 + 1.5,
      color: this.COLORS[Math.floor(Math.random() * 3)],
      alpha: Math.random() * 0.5 + 0.2,
      vx: (Math.random() - .5) * 0.15,
      vy: (Math.random() - .5) * 0.15,
    }));
  }

  private makeParticle(): Particle {
    const ml = Math.random() * 320 + 100;
    return {
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      vx: (Math.random() - .5) * 0.35,
      vy: (Math.random() - .5) * 0.35,
      r: Math.random() * 1.5 + 0.3,
      color: this.COLORS[Math.floor(Math.random() * 3)],
      alpha: Math.random() * 0.45 + 0.05,
      life: 0,
      maxLife: ml,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.04 + 0.01,
    };
  }

  private loop = (): void => {
    const { ctx, W, H } = this;
    this.frame++;
    ctx.clearRect(0, 0, W, H);

    // ── NODES : large slow orbs ──
    for (const n of this.nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;

      // Halo doux
      ctx.globalAlpha = n.alpha * 0.12;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 14, 0, Math.PI * 2);
      ctx.fill();

      // Nœud central
      ctx.globalAlpha = n.alpha * 0.85;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── NODE CONNECTIONS ──
    ctx.lineWidth = 0.5;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const dx = this.nodes[i].x - this.nodes[j].x;
        const dy = this.nodes[i].y - this.nodes[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 280) {
          ctx.globalAlpha = (1 - d / 280) * 0.12;
          ctx.strokeStyle = '#00d4ff';
          ctx.beginPath();
          ctx.moveTo(this.nodes[i].x, this.nodes[i].y);
          ctx.lineTo(this.nodes[j].x, this.nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // ── PARTICLES ──
    for (const p of this.particles) {
      p.x += p.vx; p.y += p.vy;
      p.life++;
      p.pulse += p.pulseSpeed;

      const prog = p.life / p.maxLife;
      const fade = prog < .15 ? prog / .15 : prog > .85 ? (1 - prog) / .15 : 1;
      const pulseFade = 0.7 + Math.sin(p.pulse) * 0.3;

      if (p.x < -5 || p.x > W + 5 || p.y < -5 || p.y > H + 5 || p.life >= p.maxLife) {
        Object.assign(p, this.makeParticle()); continue;
      }

      ctx.globalAlpha = p.alpha * fade * pulseFade;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── PARTICLE CONNECTIONS ──
    ctx.lineWidth = 0.3;
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 90) {
          ctx.globalAlpha = (1 - d / 90) * 0.06;
          ctx.strokeStyle = '#00d4ff';
          ctx.beginPath();
          ctx.moveTo(this.particles[i].x, this.particles[i].y);
          ctx.lineTo(this.particles[j].x, this.particles[j].y);
          ctx.stroke();
        }
      }
    }

    // ── ELECTRIC ARC every ~120 frames ──
    if (this.frame % 120 < 8 && this.nodes.length >= 2) {
      const a = this.nodes[Math.floor(Math.random() * this.nodes.length)];
      const b = this.nodes[Math.floor(Math.random() * this.nodes.length)];
      if (a !== b) {
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        // Jagged arc with 3 mid-points
        const mx1 = (a.x + b.x) / 2 + (Math.random() - .5) * 80;
        const my1 = (a.y + b.y) / 2 + (Math.random() - .5) * 80;
        ctx.lineTo(mx1, my1);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.lineWidth = 0.3;
      }
    }

    ctx.globalAlpha = 1;
    this.animId = requestAnimationFrame(this.loop);
  };
}