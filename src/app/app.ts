import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from "./hero/hero";
import { Projects } from "./projects/projects";
import { Journey } from "./journey/journey";
import { Contact } from "./contact/contact";
import { Stack } from "./stack/stack";
import { Navigation } from "./navigation/navigation";
import { ParticlesBg } from "./particles-bg/particles-bg";
 
 
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, Projects, Journey, Contact, Stack, Navigation, ParticlesBg],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio-rufin');
 
}
