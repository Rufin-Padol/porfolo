import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { Project } from '../model/project.interface';

@Component({
  selector: 'app-project-card',
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
 @Input({ required: true }) project!: Project;
  @Output() viewDetails = new EventEmitter<Project>();
  
  isExpanded = signal(false);

  toggleExpand() {
    this.isExpanded.update(v => !v);
  }

  onViewDetails() {
    this.viewDetails.emit(this.project);
  }

  getStatusBadgeClass(): string {
    const base = 'px-2 py-0.5 rounded-full text-[9px] sm:text-xs font-bold flex items-center gap-1 border';
    const classes = {
      deployed: `${base} bg-green-500/20 text-green-400 border-green-500/50`,
      production: `${base} bg-green-500/20 text-green-400 border-green-500/50`,
      development: `${base} bg-orange-500/20 text-orange-400 border-orange-500/50`
    };
    return classes[this.project.status];
  }

  getStatusIcon(): string {
    return this.project.status === 'development' ? '🟡' : '🟢';
  }

  getStatusLabel(): string {
    const labels = {
      deployed: 'LIVE',
      production: 'PROD',
      development: 'DEV'
    };
    return labels[this.project.status];
  }

  getMetricsArray() {
    return Object.entries(this.project.metrics).map(([key, value]) => ({ key, value }));
  }

  playVideo(event: Event) {
    const video = event.target as HTMLVideoElement;
    video.play().catch(() => {});
  }

  pauseVideo(event: Event) {
    const video = event.target as HTMLVideoElement;
    video.pause();
    video.currentTime = 0;
  }
}