import { Routes } from '@angular/router';
 import { Home } from './home/home';
 import { About } from './about/about';
 import { Courses } from './courses/courses';
 import { Admissions } from './admissions/admissions';
 import { Contact } from './contact/contact';







export const routes: Routes = [
{path: '', component: Home},
{path: 'about', component: About},
{path: 'courses', component: Courses},
{path: 'admissions', component: Admissions},
{path: 'contact', component: Contact},

];
