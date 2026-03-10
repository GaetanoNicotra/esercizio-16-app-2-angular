import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductCard } from './esercizi/products/product-card/product-card';
import { StudentiListComponent } from './esercizi/studenti-list-component/studenti-list-component';
import { TemplateDrivenForm } from './esercizi/template-driven-form/template-driven-form';
import { ReactiveForm } from './esercizi/reactive-form/reactive-form';
import { TrafficLightComponent } from './esercizi/traffic-light-component/traffic-light-component';
import { PriceComponent } from './esercizi/price-component/price-component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductCard, StudentiListComponent, TemplateDrivenForm, ReactiveForm, TrafficLightComponent, PriceComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-2-angular');
}
