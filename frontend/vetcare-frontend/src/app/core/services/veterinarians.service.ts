import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { CreateVeterinarian, UpdateVeterinarian, Veterinarian } from '../../models/veterinarian.model';

@Injectable({ providedIn: 'root' })
export class VeterinariansService {
  private readonly url = `${API_BASE_URL}/Veterinarians`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Veterinarian[]> {
    return this.http.get<Veterinarian[]>(this.url);
  }

  getById(id: number): Observable<Veterinarian> {
    return this.http.get<Veterinarian>(`${this.url}/${id}`);
  }

  create(data: CreateVeterinarian): Observable<Veterinarian> {
    return this.http.post<Veterinarian>(this.url, data);
  }

  update(id: number, data: UpdateVeterinarian): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
