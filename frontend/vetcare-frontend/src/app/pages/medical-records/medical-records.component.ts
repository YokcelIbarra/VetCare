import { DatePipe, NgFor, NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MedicalRecordsService } from '../../core/services/medical-records.service';
import { PetsService } from '../../core/services/pets.service';
import { CreateMedicalRecord, MedicalRecord, UpdateMedicalRecord } from '../../models/medical-record.model';
import { Pet } from '../../models/pet.model';

type MedicalRecordForm = CreateMedicalRecord;

@Component({
  selector: 'app-medical-records',
  standalone: true,
  imports: [DatePipe, FormsModule, NgFor, NgIf],
  template: `
    <section class="page medical-records-page">
      <header class="page-header">
        <div>
          <h1>Historias médicas</h1>
          <p>Registra diagnósticos, tratamientos y observaciones por mascota.</p>
        </div>
      </header>

      <div *ngIf="successMessage" class="message success">{{ successMessage }}</div>
      <div *ngIf="errorMessage" class="message error">{{ errorMessage }}</div>

      <form class="record-form" #recordForm="ngForm" (ngSubmit)="saveRecord()">
        <h2>{{ selectedRecordId ? 'Editar historia médica' : 'Crear historia médica' }}</h2>

        <div class="form-grid">
          <label>
            Fecha
            <input type="date" name="recordDate" [(ngModel)]="form.recordDate" required />
          </label>

          <label>
            Mascota
            <select name="petId" [(ngModel)]="form.petId" required>
              <option [ngValue]="0">Seleccione una mascota</option>
              <option *ngFor="let pet of pets" [ngValue]="pet.id">{{ pet.name }}</option>
            </select>
          </label>

          <label>
            Diagnóstico
            <input type="text" name="diagnosis" [(ngModel)]="form.diagnosis" required />
          </label>

          <label>
            Tratamiento
            <input type="text" name="treatment" [(ngModel)]="form.treatment" required />
          </label>

          <label class="full">
            Observaciones
            <textarea name="observations" rows="3" [(ngModel)]="form.observations"></textarea>
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="isSaving || recordForm.invalid || form.petId === 0">
            {{ selectedRecordId ? 'Actualizar historia médica' : 'Crear historia médica' }}
          </button>
          <button type="button" class="secondary" (click)="resetForm()" [disabled]="isSaving">Cancelar</button>
        </div>
      </form>

      <div class="table-panel">
        <div class="table-header">
          <h2>Historias registradas</h2>
          <div class="filters">
            <select [(ngModel)]="selectedPetFilter" name="selectedPetFilter">
              <option [ngValue]="0">Filtrar por mascota</option>
              <option *ngFor="let pet of pets" [ngValue]="pet.id">{{ pet.name }}</option>
            </select>
            <button type="button" class="secondary" (click)="filterByPet()" [disabled]="selectedPetFilter === 0 || isLoading">
              Filtrar
            </button>
            <button type="button" class="secondary" (click)="showAllRecords()" [disabled]="isLoading">
              Ver todas
            </button>
          </div>
        </div>

        <p *ngIf="isLoading">Cargando historias médicas...</p>

        <table *ngIf="!isLoading && medicalRecords.length > 0">
          <thead>
            <tr>
              <th>Id</th>
              <th>Fecha</th>
              <th>Mascota</th>
              <th>Diagnóstico</th>
              <th>Tratamiento</th>
              <th>Observaciones</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let record of medicalRecords">
              <td>{{ record.id }}</td>
              <td>{{ record.recordDate | date: 'yyyy-MM-dd' }}</td>
              <td>{{ record.petName || getPetName(record.petId) }}</td>
              <td>{{ record.diagnosis }}</td>
              <td>{{ record.treatment }}</td>
              <td>{{ record.observations }}</td>
              <td class="actions">
                <button type="button" class="secondary" (click)="editRecord(record)">Editar</button>
                <button type="button" class="danger" (click)="deleteRecord(record)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>

        <p *ngIf="!isLoading && medicalRecords.length === 0">No hay historias médicas activas registradas.</p>
      </div>
    </section>
  `,
  styles: [`
    .medical-records-page { display: grid; gap: 20px; }
    .page-header { align-items: center; display: flex; justify-content: space-between; }
    .message { border-radius: 6px; padding: 12px 14px; }
    .success { background: #e7f8ee; border: 1px solid #9bd8b4; color: #1c6b3c; }
    .error { background: #fdeaea; border: 1px solid #efaaaa; color: #9b1c1c; }
    .record-form, .table-panel { background: #ffffff; border: 1px solid #d8e2dc; border-radius: 8px; padding: 18px; }
    .record-form h2, .table-panel h2 { font-size: 18px; margin: 0 0 14px; }
    .form-grid { display: grid; gap: 14px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
    label { color: #334e4a; display: grid; font-size: 14px; gap: 6px; }
    label.full { grid-column: 1 / -1; }
    input, select, textarea { border: 1px solid #b8c7c2; border-radius: 6px; font: inherit; padding: 10px; width: 100%; }
    textarea { resize: vertical; }
    .form-actions, .table-header, .filters { align-items: center; display: flex; gap: 10px; }
    .form-actions, .table-header { justify-content: space-between; margin-top: 16px; }
    .filters { flex-wrap: wrap; justify-content: flex-end; }
    button { background: #176b5d; border: 0; border-radius: 6px; color: #ffffff; cursor: pointer; font: inherit; padding: 9px 12px; white-space: nowrap; }
    button:disabled { cursor: not-allowed; opacity: 0.6; }
    button.secondary { background: #e4f3ef; color: #0f5c50; }
    button.danger { background: #b42318; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border-bottom: 1px solid #edf2ef; padding: 10px; text-align: left; vertical-align: top; }
    th { color: #52625f; font-size: 13px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; min-width: 150px; }
    @media (max-width: 840px) {
      .form-grid { grid-template-columns: 1fr; }
      .table-header { align-items: stretch; flex-direction: column; }
      .filters { justify-content: flex-start; }
      table { display: block; overflow-x: auto; }
    }
  `]
})
export class MedicalRecordsComponent implements OnInit {
  medicalRecords: MedicalRecord[] = [];
  pets: Pet[] = [];
  selectedRecordId: number | null = null;
  selectedPetFilter = 0;
  activeFilter: 'all' | 'pet' = 'all';
  isLoading = false;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  form: MedicalRecordForm = this.createEmptyForm();

  constructor(
    private readonly medicalRecordsService: MedicalRecordsService,
    private readonly petsService: PetsService
  ) {}

  ngOnInit(): void {
    this.loadPets();
    this.loadRecords();
  }

  loadRecords(): void {
    this.activeFilter = 'all';
    this.isLoading = true;
    this.errorMessage = '';

    this.medicalRecordsService.getAll().subscribe({
      next: records => {
        this.medicalRecords = records;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar las historias médicas.');
        this.isLoading = false;
      }
    });
  }

  loadPets(): void {
    this.petsService.getAll().subscribe({
      next: pets => this.pets = pets,
      error: error => this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar las mascotas.')
    });
  }

  saveRecord(): void {
    this.clearMessages();
    this.isSaving = true;

    if (this.selectedRecordId) {
      this.updateRecord(this.selectedRecordId, this.toUpdateRecord());
      return;
    }

    this.medicalRecordsService.create(this.toCreateRecord()).subscribe({
      next: () => {
        this.successMessage = 'Historia médica creada correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo crear la historia médica.')
    });
  }

  editRecord(record: MedicalRecord): void {
    this.clearMessages();
    this.selectedRecordId = record.id;
    this.form = {
      recordDate: this.toDateInput(record.recordDate),
      diagnosis: record.diagnosis,
      treatment: record.treatment,
      observations: record.observations,
      petId: record.petId
    };
  }

  deleteRecord(record: MedicalRecord): void {
    if (!window.confirm(`¿Eliminar la historia médica #${record.id}?`)) {
      return;
    }

    this.clearMessages();

    this.medicalRecordsService.delete(record.id).subscribe({
      next: () => {
        this.successMessage = 'Historia médica eliminada correctamente.';
        this.reloadCurrentList();
      },
      error: error => this.errorMessage = this.getErrorMessage(error, 'No se pudo eliminar la historia médica.')
    });
  }

  filterByPet(): void {
    if (this.selectedPetFilter === 0) {
      return;
    }

    this.activeFilter = 'pet';
    this.isLoading = true;
    this.clearMessages();

    this.medicalRecordsService.getByPetId(this.selectedPetFilter).subscribe({
      next: records => {
        this.medicalRecords = records;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron filtrar las historias por mascota.');
        this.isLoading = false;
      }
    });
  }

  showAllRecords(): void {
    this.selectedPetFilter = 0;
    this.loadRecords();
  }

  resetForm(): void {
    this.selectedRecordId = null;
    this.form = this.createEmptyForm();
    this.clearMessages();
  }

  getPetName(petId: number): string {
    return this.pets.find(pet => pet.id === petId)?.name ?? 'Mascota';
  }

  private updateRecord(id: number, data: UpdateMedicalRecord): void {
    this.medicalRecordsService.update(id, data).subscribe({
      next: () => {
        this.successMessage = 'Historia médica actualizada correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo actualizar la historia médica.')
    });
  }

  private afterSave(): void {
    this.isSaving = false;
    this.selectedRecordId = null;
    this.form = this.createEmptyForm();
    this.reloadCurrentList();
  }

  private reloadCurrentList(): void {
    if (this.activeFilter === 'pet' && this.selectedPetFilter > 0) {
      this.filterByPet();
      return;
    }

    this.loadRecords();
  }

  private toCreateRecord(): CreateMedicalRecord {
    return {
      recordDate: this.form.recordDate,
      diagnosis: this.form.diagnosis,
      treatment: this.form.treatment,
      observations: this.form.observations,
      petId: this.form.petId
    };
  }

  private toUpdateRecord(): UpdateMedicalRecord {
    return {
      recordDate: this.form.recordDate,
      diagnosis: this.form.diagnosis,
      treatment: this.form.treatment,
      observations: this.form.observations,
      petId: this.form.petId
    };
  }

  private toDateInput(value: string): string {
    if (!value) {
      return '';
    }

    const date = new Date(value);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 10);
  }

  private handleSaveError(error: unknown, fallbackMessage: string): void {
    this.errorMessage = this.getErrorMessage(error, fallbackMessage);
    this.isSaving = false;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private createEmptyForm(): MedicalRecordForm {
    return {
      recordDate: '',
      diagnosis: '',
      treatment: '',
      observations: '',
      petId: 0
    };
  }

  private getErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    return fallbackMessage;
  }
}
