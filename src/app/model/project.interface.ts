// src/app/features/projects/models/project.interface.ts

export interface ProjectMedia {
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  caption?: string;
}

export interface ProjectDescription {
  pitch: string;
  challenge: string;
  solution: string;
  impact: string;
}

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  status: 'deployed' | 'production' | 'development';
  type: 'fullstack' | 'mobile' | 'web';
  stack: string[];
  coverImage: string;
  media?: ProjectMedia[];
  description: ProjectDescription;
  metrics: Record<string, string>;
  testimonial?: ProjectTestimonial;
  features: string[];
  technicalHighlights: string[];
  link?: string;
  github?: string;
  featured: boolean;
  year: string;
  duration: string;
}

export interface ProjectFilter {
  id: string;
  label: string;
  count: number;
  icon: string;
}