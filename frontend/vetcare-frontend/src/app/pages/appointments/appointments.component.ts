import { DatePipe, NgFor, NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppointmentsService } from '../../core/services/appointments.service';
import { PetsService } from '../../core/services/pets.service';
import { VeterinariansService } from '../../core/services/veterinarians.service';
import { Appointment, AppointmentStatus, CreateAppointment, UpdateAppointment } from '../../models/appointment.model';
import { Pet } from '../../models/pet.model';
import { Veterinarian } from '../../models/veterinarian.model';

type AppointmentForm = CreateAppointment & { status: AppointmentStatus };

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [DatePipe, FormsModule, NgFor, NgIf],
  template: `
    <section class="page appointments-page">
      <header class="page-header">
        <div>
          <h1>Gestión de citas</h1>
          <p>Administra agenda, estado y relación entre mascotas y veterinarios.</p>
        </div>
      </header>

      <div *ngIf="successMessage" class="message success">{{ successMessage }}</div>
      <div *ngIf="errorMessage" class="message error">{{ errorMessage }}</div>

      <form class="appointment-form" #appointmentForm="ngForm" (ngSubmit)="saveAppointment()">
        <h2>{{ selectedAppointmentId ? 'Editar cita' : 'Crear cita' }}</h2>

        <div class="form-grid">
          <label>
            Fecha y hora
            <input type="datetime-local" name="appointmentDate" [(ngModel)]="form.appointmentDate" required />
          </label>

          <label>
            Mascota
            <select name="petId" [(ngModel)]="form.petId" required>
              <option [ngValue]="0">Seleccione una mascota</option>
              <option *ngFor="let pet of pets" [ngValue]="pet.id">{{ pet.name }}</option>
            </select>
          </label>

          <label>
            Veterinario
            <select name="veterinarianId" [(ngModel)]="form.veterinarianId" required>
              <option [ngValue]="0">Seleccione un veterinario</option>
              <option *ngFor="let veterinarian of veterinarians" [ngValue]="veterinarian.id">
                {{ veterinarian.firstName }} {{ veterinarian.lastName }}
              </option>
            </select>
          </label>

          <label *ngIf="selectedAppointmentId">
            Estado
            <select name="status" [(ngModel)]="form.status" required>
              <option *ngFor="let status of statusOptions" [ngValue]="status.value">{{ status.label }}</option>
            </select>
          </label>

          <label class="full">
            Motivo
            <input type="text" name="reason" [(ngModel)]="form.reason" required />
          </label>

          <label class="full">
            Notas
            <textarea name="notes" rows="3" [(ngModel)]="form.notes"></textarea>
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="isSaving || appointmentForm.invalid || form.petId === 0 || form.veterinarianId === 0">
            {{ selectedAppointmentId ? 'Actualizar cita' : 'Crear cita' }}
          </button>
          <button type="button" class="secondary" (click)="resetForm()" [disabled]="isSaving">Cancelar</button>
        </div>
      </form>

      <div class="table-panel">
        <div class="table-header">
          <h2>Citas registradas</h2>
          <div class="filters">
            <select [(ngModel)]="selectedPetFilter" name="selectedPetFilter">
              <option [ngValue]="0">Filtrar por mascota</option>
              <option *ngFor="let pet of pets" [ngValue]="pet.id">{{ pet.name }}</option>
            </select>
            <button type="button" class="secondary" (click)="filterByPet()" [disabled]="selectedPetFilter === 0 || isLoading">
              Filtrar mascota
            </button>

            <select [(ngModel)]="selectedVeterinarianFilter" name="selectedVeterinarianFilter">
              <option [ngValue]="0">Filtrar por veterinario</option>
              <option *ngFor="let veterinarian of veterinarians" [ngValue]="veterinarian.id">
                {{ veterinarian.firstName }} {{ veterinarian.lastName }}
              </option>
            </select>
            <button type="button" class="secondary" (click)="filterByVeterinarian()" [disabled]="selectedVeterinarianFilter === 0 || isLoading">
              Filtrar veterinario
            </button>

            <button type="button" class="secondary" (click)="showAllAppointments()" [disabled]="isLoading">
              Ver todas
            </button>
          </div>
        </div>

        <p *ngIf="isLoading">Cargando citas...</p>

        <table *ngIf="!isLoading && appointments.length > 0">
          <thead>
            <tr>
              <th>Id</th>
              <th>Fecha y hora</th>
              <th>Mascota</th>
              <th>Veterinario</th>
              <th>Motivo</th>
              <th>Estado</th>
              <th>Notas</th>
              <th>Servicios</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let appointment of appointments">
              <td>{{ appointment.id }}</td>
              <td>{{ appointment.appointmentDate | date: 'yyyy-MM-dd HH:mm' }}</td>
              <td>{{ appointment.petName || getPetName(appointment.petId) }}</td>
              <td>{{ appointment.veterinarianFullName || getVeterinarianFullName(appointment.veterinarianId) }}</td>
              <td>{{ appointment.reason }}</td>
              <td>{{ getStatusLabel(appointment.status) }}</td>
              <td>{{ appointment.notes }}</td>
              <td>{{ appointment.services && appointment.services.length ? appointment.services.join(', ') : 'Sin servicios' }}</td>
              <td class="actions">
                <button type="button" class="secondary" (click)="editAppointment(appointment)">Editar</button>
                <button type="button" class="success-button" (click)="completeAppointment(appointment)">Completar</button>
                <button type="button" class="warning" (click)="cancelAppointment(appointment)">Cancelar cita</button>
                <button type="button" class="danger" (click)="deleteAppointment(appointment)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>

        <p *ngIf="!isLoading && appointments.length === 0">No hay citas activas registradas.</p>
      </div>
    </section>
  `,
  styles: [`
    .appointments-page { display: grid; gap: 20px; }
    .page-header { align-items: center; display: flex; justify-content: space-between; }
    .message { border-radius: 6px; padding: 12px 14px; }
    .success { background: #e7f8ee; border: 1px solid #9bd8b4; color: #1c6b3c; }
    .error { background: #fdeaea; border: 1px solid #efaaaa; color: #9b1c1c; }
    .appointment-form, .table-panel { background: #ffffff; border: 1px solid #d8e2dc; border-radius: 8px; padding: 18px; }
    .appointment-form h2, .table-panel h2 { font-size: 18px; margin: 0 0 14px; }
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
    button.success-button { background: #157347; }
    button.warning { background: #b7791f; }
    button.danger { background: #b42318; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border-bottom: 1px solid #edf2ef; padding: 10px; text-align: left; vertical-align: top; }
    th { color: #52625f; font-size: 13px; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; min-width: 330px; }
    @media (max-width: 980px) {
      .form-grid { grid-template-columns: 1fr; }
      .table-header { align-items: stretch; flex-direction: column; }
      .filters { justify-content: flex-start; }
      table { display: block; overflow-x: auto; }
    }
  `]
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  pets: Pet[] = [];
  veterinarians: Veterinarian[] = [];
  selectedAppointmentId: number | null = null;
  selectedPetFilter = 0;
  selectedVeterinarianFilter = 0;
  activeFilter: 'all' | 'pet' | 'veterinarian' = 'all';
  isLoading = false;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  readonly statusOptions = [
    { value: AppointmentStatus.Scheduled, label: 'Programada' },
    { value: AppointmentStatus.Completed, label: 'Completada' },
    { value: AppointmentStatus.Cancelled, label: 'Cancelada' }
  ];

  form: AppointmentForm = this.createEmptyForm();

  constructor(
    private readonly appointmentsService: AppointmentsService,
    private readonly petsService: PetsService,
    private readonly veterinariansService: VeterinariansService
  ) {}

  ngOnInit(): void {
    this.loadPets();
    this.loadVeterinarians();
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.activeFilter = 'all';
    this.isLoading = true;
    this.errorMessage = '';

    this.appointmentsService.getAll().subscribe({
      next: appointments => {
        this.appointments = appointments;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar las citas.');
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

  loadVeterinarians(): void {
    this.veterinariansService.getAll().subscribe({
      next: veterinarians => this.veterinarians = veterinarians,
      error: error => this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar los veterinarios.')
    });
  }

  saveAppointment(): void {
    this.clearMessages();
    this.isSaving = true;

    if (this.selectedAppointmentId) {
      this.updateAppointment(this.selectedAppointmentId, this.toUpdateAppointment());
      return;
    }

    this.appointmentsService.create(this.toCreateAppointment()).subscribe({
      next: () => {
        this.successMessage = 'Cita creada correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo crear la cita.')
    });
  }

  editAppointment(appointment: Appointment): void {
    this.clearMessages();
    this.selectedAppointmentId = appointment.id;
    this.form = {
      appointmentDate: this.toDatetimeLocal(appointment.appointmentDate),
      reason: appointment.reason,
      notes: appointment.notes,
      petId: appointment.petId,
      veterinarianId: appointment.veterinarianId,
      status: Number(appointment.status) as AppointmentStatus
    };
  }

  completeAppointment(appointment: Appointment): void {
    this.clearMessages();

    this.appointmentsService.complete(appointment.id).subscribe({
      next: () => {
        this.successMessage = 'Cita completada correctamente.';
        this.reloadCurrentList();
      },
      error: error => this.errorMessage = this.getErrorMessage(error, 'No se pudo completar la cita.')
    });
  }

  cancelAppointment(appointment: Appointment): void {
    this.clearMessages();

    this.appointmentsService.cancel(appointment.id).subscribe({
      next: () => {
        this.successMessage = 'Cita cancelada correctamente.';
        this.reloadCurrentList();
      },
      error: error => this.errorMessage = this.getErrorMessage(error, 'No se pudo cancelar la cita.')
    });
  }

  deleteAppointment(appointment: Appointment): void {
    if (!window.confirm(`¿Eliminar la cita #${appointment.id}?`)) {
      return;
    }

    this.clearMessages();

    this.appointmentsService.delete(appointment.id).subscribe({
      next: () => {
        this.successMessage = 'Cita eliminada correctamente.';
        this.reloadCurrentList();
      },
      error: error => this.errorMessage = this.getErrorMessage(error, 'No se pudo eliminar la cita.')
    });
  }

  filterByPet(): void {
    if (this.selectedPetFilter === 0) {
      return;
    }

    this.activeFilter = 'pet';
    this.selectedVeterinarianFilter = 0;
    this.isLoading = true;
    this.clearMessages();

    this.appointmentsService.getByPetId(this.selectedPetFilter).subscribe({
      next: appointments => {
        this.appointments = appointments;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron filtrar las citas por mascota.');
        this.isLoading = false;
      }
    });
  }

  filterByVeterinarian(): void {
    if (this.selectedVeterinarianFilter === 0) {
      return;
    }

    this.activeFilter = 'veterinarian';
    this.selectedPetFilter = 0;
    this.isLoading = true;
    this.clearMessages();

    this.appointmentsService.getByVeterinarianId(this.selectedVeterinarianFilter).subscribe({
      next: appointments => {
        this.appointments = appointments;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron filtrar las citas por veterinario.');
        this.isLoading = false;
      }
    });
  }

  showAllAppointments(): void {
    this.selectedPetFilter = 0;
    this.selectedVeterinarianFilter = 0;
    this.loadAppointments();
  }

  resetForm(): void {
    this.selectedAppointmentId = null;
    this.form = this.createEmptyForm();
    this.clearMessages();
  }

  getPetName(petId: number): string {
    return this.pets.find(pet => pet.id === petId)?.name ?? 'Mascota';
  }

  getVeterinarianFullName(veterinarianId: number): string {
    const veterinarian = this.veterinarians.find(currentVeterinarian => currentVeterinarian.id === veterinarianId);
    return veterinarian ? `${veterinarian.firstName} ${veterinarian.lastName}` : 'Veterinario';
  }

  getStatusLabel(status: AppointmentStatus): string {
    return this.statusOptions.find(option => option.value === Number(status))?.label ?? 'Programada';
  }

  private updateAppointment(id: number, data: UpdateAppointment): void {
    this.appointmentsService.update(id, data).subscribe({
      next: () => {
        this.successMessage = 'Cita actualizada correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo actualizar la cita.')
    });
  }

  private afterSave(): void {
    this.isSaving = false;
    this.selectedAppointmentId = null;
    this.form = this.createEmptyForm();
    this.reloadCurrentList();
  }

  private reloadCurrentList(): void {
    if (this.activeFilter === 'pet' && this.selectedPetFilter > 0) {
      this.filterByPet();
      return;
    }

    if (this.activeFilter === 'veterinarian' && this.selectedVeterinarianFilter > 0) {
      this.filterByVeterinarian();
      return;
    }

    this.loadAppointments();
  }

  private toCreateAppointment(): CreateAppointment {
    return {
      appointmentDate: this.form.appointmentDate,
      reason: this.form.reason,
      notes: this.form.notes,
      petId: this.form.petId,
      veterinarianId: this.form.veterinarianId
    };
  }

  private toUpdateAppointment(): UpdateAppointment {
    return {
      appointmentDate: this.form.appointmentDate,
      reason: this.form.reason,
      notes: this.form.notes,
      petId: this.form.petId,
      veterinarianId: this.form.veterinarianId,
      status: Number(this.form.status) as AppointmentStatus
    };
  }

  private toDatetimeLocal(value: string): string {
    if (!value) {
      return '';
    }

    const date = new Date(value);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().slice(0, 16);
  }

  private handleSaveError(error: unknown, fallbackMessage: string): void {
    this.errorMessage = this.getErrorMessage(error, fallbackMessage);
    this.isSaving = false;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private createEmptyForm(): AppointmentForm {
    return {
      appointmentDate: '',
      reason: '',
      notes: '',
      petId: 0,
      veterinarianId: 0,
      status: AppointmentStatus.Scheduled
    };
  }

  private getErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    return fallbackMessage;
  }
}
