import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { CreateOwner, Owner, UpdateOwner } from '../../models/owner.model';

@Injectable({ providedIn: 'root' })
export class OwnersService {
  private readonly url = `${API_BASE_URL}/Owners`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Owner[]> {
    return this.http.get<Owner[]>(this.url);
  }

  getById(id: number): Observable<Owner> {
    return this.http.get<Owner>(`${this.url}/${id}`);
  }

  create(data: CreateOwner): Observable<Owner> {
    return this.http.post<Owner>(this.url, data);
  }

  update(id: number, data: UpdateOwner): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
