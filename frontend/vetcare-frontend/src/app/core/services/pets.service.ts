import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { CreatePet, Pet, UpdatePet } from '../../models/pet.model';

@Injectable({ providedIn: 'root' })
export class PetsService {
  private readonly url = `${API_BASE_URL}/Pets`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Pet[]> {
    return this.http.get<Pet[]>(this.url);
  }

  getById(id: number): Observable<Pet> {
    return this.http.get<Pet>(`${this.url}/${id}`);
  }

  create(data: CreatePet): Observable<Pet> {
    return this.http.post<Pet>(this.url, data);
  }

  update(id: number, data: UpdatePet): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  getByOwnerId(ownerId: number): Observable<Pet[]> {
    return this.http.get<Pet[]>(`${this.url}/owner/${ownerId}`);
  }
}
