import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-traffic-light-component',
  standalone: true,
  imports: [NgClass],
  templateUrl: './traffic-light-component.html',
  styleUrl: './traffic-light-component.css',
})
export class TrafficLightComponent {

  valoreIniziale = signal('rosso');

  valoreAggiornato() {
    if (this.valoreIniziale() === 'rosso') {
      this.valoreIniziale.set('verde')
    } else if (this.valoreIniziale() === 'verde') {
      this.valoreIniziale.set('giallo')
    } else {
      this.valoreIniziale.set('rosso')
    }

  }

}
