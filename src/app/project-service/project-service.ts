import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // Questo rende il service disponibile in tutta l'app
})
export class ProjectService {
  private projects = [
    { id: '1', nome: 'Sito E-commerce', descrizione: 'Un fantastico negozio online.' },
    { id: '2', nome: 'App Meteo', descrizione: 'Previsioni accurate ogni giorno.' },
    { id: '3', nome: 'Portfolio', descrizione: 'La vetrina dei miei lavori.' }
  ];

  // Metodo per avere tutta la lista
  getProjects() {
    return this.projects;
  }

  // Metodo per cercare un progetto specifico tramite ID
  getProject(id: string) {
    return this.projects.find(p => p.id === id);
  }
}