import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Routes } from '@angular/router';


import { Home } from './home/home';
import { About } from './about/about';
import { Courses } from './courses/courses';
import { Admissions } from './admissions/admissions';
import { Contact } from './contact/contact';


export const routes: Routes = [

{path : ' ', component: Home },
{path : ' ', component : About},
{path  : ' ', component : Courses},
{path : ' ', component : Admissions},
{path : ' ', component : Contact},

] 




@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-first-project');
}
