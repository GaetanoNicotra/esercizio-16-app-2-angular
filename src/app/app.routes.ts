import { Routes } from '@angular/router';
import { HomeComponent } from './pagine/home-component/home-component';
import { ProjectsComponent } from './pagine/projects-component/projects-component';

export const routes: Routes = [
    { path: "home", component: HomeComponent },
    { path: "projects", component: ProjectsComponent },
    { path: "projects/:id", component: ProjectsComponent },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: "**", redirectTo: "/home" }
];
