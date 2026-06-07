import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { CreateService, Service, UpdateService } from '../../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServicesService {
  private readonly url = `${API_BASE_URL}/Services`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Service[]> {
    return this.http.get<Service[]>(this.url);
  }

  getById(id: number): Observable<Service> {
    return this.http.get<Service>(`${this.url}/${id}`);
  }

  create(data: CreateService): Observable<Service> {
    return this.http.post<Service>(this.url, data);
  }

  update(id: number, data: UpdateService): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
