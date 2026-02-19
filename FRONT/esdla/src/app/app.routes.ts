import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PersonajesList } from './pages/personajes-list/personajes-list';
import { LugaresList } from './pages/lugares-list/lugares-list';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'personajes', component: PersonajesList },
    { path: 'lugares', component: LugaresList },
    { path: '**', redirectTo: 'home' } // Redirección por si el usuario escribe mal la URL
];