import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-price-component',
  imports: [],
  templateUrl: './price-component.html',
  styleUrl: './price-component.css',
})
export class PriceComponent {
  prezzoNetto = signal(100);

  aliquotaIva = signal(22);

  prezzoLordo = computed(() => this.prezzoNetto() * (1 + this.aliquotaIva() / 100));

  // Metodo per aggiornare il segnale dall'input
  updatePrezzo(event: Event) {
    const input = event.target as HTMLInputElement;
    this.prezzoNetto.set(Number(input.value));
  }
}
