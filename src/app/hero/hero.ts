import { Component, signal } from '@angular/core';


interface CodeLine {
  text: string;
  type: 'import' | 'class' | 'method' | 'comment' | 'annotation';
  indent: number;
}

interface BuildStep {
  text: string;
  status: 'running' | 'success' | 'info';
  delay: number;
}

interface Metric {
  value: string;
  label: string;
  prefix: string;
}
 
@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {

  
metrics = signal<Metric[]>([
  { value: '8+', label: 'Projets déployés', prefix: 'COUNT:' },
  { value: '10+', label: 'Technologies', prefix: 'STACK:' },
  { value: '20+', label: 'Devs formés', prefix: 'IMPACT:' }
]);

  codeEditor = signal<CodeLine[]>([
    { text: 'import { Injectable } from "@angular/core";', type: 'import', indent: 0 },
    { text: 'import { Observable } from "rxjs";', type: 'import', indent: 0 },
    { text: '', type: 'comment', indent: 0 },
    { text: '@Injectable({ providedIn: "root" })', type: 'annotation', indent: 0 },
    { text: 'export class ProjectService {', type: 'class', indent: 0 },
    { text: '', type: 'comment', indent: 0 },
    { text: 'constructor(private http: HttpClient) {}', type: 'method', indent: 1 },
    { text: '', type: 'comment', indent: 0 },
    { text: 'deployToProduction(project: Project): Observable<DeployResult> {', type: 'method', indent: 1 },
    { text: 'return this.http.post<DeployResult>(', type: 'method', indent: 2 },
    { text: '`${API_URL}/deploy`,', type: 'method', indent: 3 },
    { text: '{ project, environment: "production" }', type: 'method', indent: 3 },
    { text: ');', type: 'method', indent: 2 },
    { text: '}', type: 'method', indent: 1 },
    { text: '}', type: 'class', indent: 0 },
  ]);

  buildSteps = signal<Array<BuildStep & {visible: boolean}>>([
    { text: '> Building application...', status: 'info', delay: 0, visible: false },
    { text: '⟳ Compiling TypeScript...', status: 'running', delay: 0.3, visible: false },
    { text: '✓ TypeScript compiled successfully', status: 'success', delay: 0.8, visible: false },
    { text: '⟳ Bundling with Webpack...', status: 'running', delay: 1.2, visible: false },
    { text: '✓ Bundle created: main.js (234 KB)', status: 'success', delay: 1.8, visible: false },
    { text: '⟳ Optimizing assets...', status: 'running', delay: 2.2, visible: false },
    { text: '✓ Assets optimized', status: 'success', delay: 2.6, visible: false },
    { text: '⟳ Deploying to AWS...', status: 'running', delay: 3, visible: false },
    { text: '✓ Deployed to production', status: 'success', delay: 3.8, visible: false },
  ]);

  buildComplete = signal(false);

  cursorPosition = signal({ top: 24 + (14 * 20), left: 100 + (20 * 8) });

  floatingSnippets = signal([
    { code: 'const result = await api.deploy();', x: 10, y: 20, duration: 8, delay: 0 },
    { code: '@RestController', x: 80, y: 30, duration: 10, delay: 1 },
    { code: 'docker build -t app:latest', x: 15, y: 70, duration: 12, delay: 2 },
    { code: 'git push origin main', x: 75, y: 60, duration: 9, delay: 1.5 },
    { code: 'SELECT * FROM users', x: 25, y: 50, duration: 11, delay: 0.5 },
  ]);

  ngOnInit() {
    // Animate build steps
    setTimeout(() => {
      this.buildSteps().forEach((step, index) => {
        setTimeout(() => {
          this.buildSteps.update(steps => {
            const newSteps = [...steps];
            newSteps[index].visible = true;
            return newSteps;
          });
        }, step.delay * 1000);
      });

      // Show success after all steps
      setTimeout(() => {
        this.buildComplete.set(true);
      }, 4500);
    }, 1000);

    // Animate cursor
    setInterval(() => {
      const randomLine = Math.floor(Math.random() * 15);
      const randomCol = Math.floor(Math.random() * 60);
      this.cursorPosition.set({
        top: 24 + 48 + (randomLine * 20),
        left: 100 + (randomCol * 8)
      });
    }, 3000);
  }

  getCodeColor(type: string): string {
    const colors: Record<string, string> = {
      import: 'text-purple-400',
      class: 'text-yellow-300',
      method: 'text-blue-300',
      comment: 'text-gray-600',
      annotation: 'text-green-400'
    };
    return colors[type] || 'text-gray-400';
  }

  getTerminalColor(status: string): string {
    const colors: Record<string, string> = {
      running: 'text-yellow-400',
      success: 'text-green-400',
      info: 'text-gray-400'
    };
    return colors[status] || 'text-gray-400';
  }
}