import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { ServicesService } from '../../core/services/services.service';
import { Service } from '../../models/service.model';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf],
  template: `
    <section class="page">
      <h1>Servicios</h1>
      <p>Listado inicial conectado a la API.</p>

      <ul *ngIf="services$ | async as services">
        <li *ngFor="let service of services">
          {{ service.name }} - {{ service.price | currency: 'COP':'symbol-narrow':'1.0-0' }}
        </li>
      </ul>
    </section>
  `
})
export class ServicesComponent {
  readonly services$: Observable<Service[]> = this.servicesService.getAll();

  constructor(private readonly servicesService: ServicesService) {}
}
