import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, signal } from '@angular/core';
import { Project } from '../model/project.interface';

@Component({
  selector: 'app-project-detail-modal',
  imports: [],
  templateUrl: './project-detail-modal.html',
  styleUrl: './project-detail-modal.css',
})
export class ProjectDetailModal implements OnInit, OnDestroy {
  @Input() project: Project | null = null;
  @Output() close = new EventEmitter<void>();
  
  currentMediaIndex = signal(0);
  
  ngOnInit() {
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy() {
    document.body.style.overflow = 'auto';
  }

  currentMedia() {
    if (!this.project?.media || this.project.media.length === 0) {
      return { type: 'image' as const, url: this.project?.coverImage || '' };
    }
    return this.project.media[this.currentMediaIndex()];
  }

  previousMedia() {
    if (!this.project?.media) return;
    const current = this.currentMediaIndex();
    this.currentMediaIndex.set(current === 0 ? this.project.media.length - 1 : current - 1);
  }

  nextMedia() {
    if (!this.project?.media) return;
    const current = this.currentMediaIndex();
    this.currentMediaIndex.set(current === this.project.media.length - 1 ? 0 : current + 1);
  }

  setMediaIndex(index: number) {
    this.currentMediaIndex.set(index);
  }

  onClose() {
    this.close.emit();
  }

  getTypeLabel(): string {
    const labels = {
      fullstack: 'Full-Stack',
      mobile: 'Mobile',
      web: 'Web'
    };
    return labels[this.project?.type || 'web'];
  }

  getStatusBadgeClass(): string {
    const base = 'px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-bold flex items-center gap-1 sm:gap-2 border';
    const classes = {
      deployed: `${base} bg-green-500/20 text-green-400 border-green-500/50`,
      production: `${base} bg-green-500/20 text-green-400 border-green-500/50`,
      development: `${base} bg-orange-500/20 text-orange-400 border-orange-500/50`
    };
    return classes[this.project?.status || 'production'];
  }

  getStatusIcon(): string {
    return this.project?.status === 'development' ? '🟡' : '🟢';
  }

  getStatusLabelFull(): string {
    const labels = {
      deployed: 'DÉPLOYÉ',
      production: 'EN PRODUCTION',
      development: 'EN DÉVELOPPEMENT'
    };
    return labels[this.project?.status || 'production'];
  }

  getMetricsArray() {
    if (!this.project) return [];
    return Object.entries(this.project.metrics).map(([key, value]) => ({ key, value }));
  }
}