import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { Appointment, CreateAppointment, UpdateAppointment } from '../../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentsService {
  private readonly url = `${API_BASE_URL}/Appointments`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.url);
  }

  getById(id: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.url}/${id}`);
  }

  create(data: CreateAppointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.url, data);
  }

  update(id: number, data: UpdateAppointment): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  getByPetId(petId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.url}/pet/${petId}`);
  }

  getByVeterinarianId(veterinarianId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.url}/veterinarian/${veterinarianId}`);
  }

  complete(id: number): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}/complete`, {});
  }

  cancel(id: number): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}/cancel`, {});
  }
}
