import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { CreateMedicalRecord, MedicalRecord, UpdateMedicalRecord } from '../../models/medical-record.model';

@Injectable({ providedIn: 'root' })
export class MedicalRecordsService {
  private readonly url = `${API_BASE_URL}/MedicalRecords`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(this.url);
  }

  getById(id: number): Observable<MedicalRecord> {
    return this.http.get<MedicalRecord>(`${this.url}/${id}`);
  }

  create(data: CreateMedicalRecord): Observable<MedicalRecord> {
    return this.http.post<MedicalRecord>(this.url, data);
  }

  update(id: number, data: UpdateMedicalRecord): Observable<void> {
    return this.http.put<void>(`${this.url}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  getByPetId(petId: number): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(`${this.url}/pet/${petId}`);
  }
}
