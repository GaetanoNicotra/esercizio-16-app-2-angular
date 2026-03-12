import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../esercizi/products/product-card/product-card';
import { StudentiListComponent } from '../../esercizi/studenti-list-component/studenti-list-component';
import { TemplateDrivenForm } from '../../esercizi/template-driven-form/template-driven-form';
import { ReactiveForm } from '../../esercizi/reactive-form/reactive-form';
import { TrafficLightComponent } from '../../esercizi/traffic-light-component/traffic-light-component';
import { PriceComponent } from '../../esercizi/price-component/price-component';
import { UsersComponent } from '../../users-component/users-component';

@Component({
  selector: 'app-home-component',
  imports: [RouterLink, ProductCard, StudentiListComponent, TemplateDrivenForm, ReactiveForm, TrafficLightComponent, PriceComponent, UsersComponent],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent { }
