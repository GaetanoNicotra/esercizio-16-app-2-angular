import { Component } from '@angular/core';

@Component({
  selector: 'app-studenti-list-component',
  imports: [],
  templateUrl: './studenti-list-component.html',
  styleUrl: './studenti-list-component.css',
})
export class StudentiListComponent {
  // definisco l'array
  students = [
    { name: 'Giulia', grade: 8, present: true },
    { name: 'Marco', grade: 5, present: false },
    { name: 'Sofia', grade: 10, present: true },
    { name: 'Luca', grade: 6, present: true },
    { name: 'Anna', grade: 4, present: false },
  ];
}
