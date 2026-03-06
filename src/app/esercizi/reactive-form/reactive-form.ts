import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  // Definizione del form con i validatori richiesti
  contactForm = new FormGroup({
    oggetto: new FormControl('', Validators.required),
    messaggio: new FormControl('', [
      Validators.required,
      Validators.minLength(10)
    ]),
    urgenza: new FormControl('bassa', Validators.required)
  });

  // Variabile per memorizzare i dati dopo il submit
  datiInviati: any = null;

  onSubmit() {
    if (this.contactForm.valid) {
      // Assegniamo i valori del form alla variabile per mostrarli in pagina
      this.datiInviati = this.contactForm.value;
    }
  }
}