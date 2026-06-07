import { NgFor, NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VeterinariansService } from '../../core/services/veterinarians.service';
import { CreateVeterinarian, UpdateVeterinarian, Veterinarian } from '../../models/veterinarian.model';

@Component({
  selector: 'app-veterinarians',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  template: `
    <section class="page veterinarians-page">
      <header class="page-header">
        <div>
          <h1>Gestión de veterinarios</h1>
          <p>Administra los veterinarios registrados en VetCare.</p>
        </div>
      </header>

      <div *ngIf="successMessage" class="message success">{{ successMessage }}</div>
      <div *ngIf="errorMessage" class="message error">{{ errorMessage }}</div>

      <form class="veterinarian-form" #veterinarianForm="ngForm" (ngSubmit)="saveVeterinarian()">
        <h2>{{ selectedVeterinarianId ? 'Editar veterinario' : 'Crear veterinario' }}</h2>

        <div class="form-grid">
          <label>
            Nombre
            <input type="text" name="firstName" [(ngModel)]="form.firstName" required />
          </label>

          <label>
            Apellido
            <input type="text" name="lastName" [(ngModel)]="form.lastName" required />
          </label>

          <label>
            Especialidad
            <input type="text" name="specialty" [(ngModel)]="form.specialty" required />
          </label>

          <label>
            Teléfono
            <input type="tel" name="phone" [(ngModel)]="form.phone" required />
          </label>

          <label class="full">
            Correo
            <input type="email" name="email" [(ngModel)]="form.email" required />
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="isSaving || veterinarianForm.invalid">
            {{ selectedVeterinarianId ? 'Actualizar veterinario' : 'Crear veterinario' }}
          </button>
          <button type="button" class="secondary" (click)="resetForm()" [disabled]="isSaving">
            Cancelar
          </button>
        </div>
      </form>

      <div class="table-panel">
        <div class="table-header">
          <h2>Veterinarios registrados</h2>
          <button type="button" class="secondary" (click)="loadVeterinarians()" [disabled]="isLoading">
            Recargar
          </button>
        </div>

        <p *ngIf="isLoading">Cargando veterinarios...</p>

        <table *ngIf="!isLoading && veterinarians.length > 0">
          <thead>
            <tr>
              <th>Id</th>
              <th>Nombre completo</th>
              <th>Especialidad</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let veterinarian of veterinarians">
              <td>{{ veterinarian.id }}</td>
              <td>{{ veterinarian.firstName }} {{ veterinarian.lastName }}</td>
              <td>{{ veterinarian.specialty }}</td>
              <td>{{ veterinarian.phone }}</td>
              <td>{{ veterinarian.email }}</td>
              <td class="actions">
                <button type="button" class="secondary" (click)="editVeterinarian(veterinarian)">Editar</button>
                <button type="button" class="danger" (click)="deleteVeterinarian(veterinarian)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>

        <p *ngIf="!isLoading && veterinarians.length === 0">No hay veterinarios activos registrados.</p>
      </div>
    </section>
  `,
  styles: [`
    .veterinarians-page {
      display: grid;
      gap: 20px;
    }

    .page-header {
      align-items: center;
      display: flex;
      justify-content: space-between;
    }

    .message {
      border-radius: 6px;
      padding: 12px 14px;
    }

    .success {
      background: #e7f8ee;
      border: 1px solid #9bd8b4;
      color: #1c6b3c;
    }

    .error {
      background: #fdeaea;
      border: 1px solid #efaaaa;
      color: #9b1c1c;
    }

    .veterinarian-form,
    .table-panel {
      background: #ffffff;
      border: 1px solid #d8e2dc;
      border-radius: 8px;
      padding: 18px;
    }

    .veterinarian-form h2,
    .table-panel h2 {
      font-size: 18px;
      margin: 0 0 14px;
    }

    .form-grid {
      display: grid;
      gap: 14px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    label {
      color: #334e4a;
      display: grid;
      font-size: 14px;
      gap: 6px;
    }

    label.full {
      grid-column: 1 / -1;
    }

    input {
      border: 1px solid #b8c7c2;
      border-radius: 6px;
      font: inherit;
      padding: 10px;
      width: 100%;
    }

    .form-actions,
    .table-header {
      align-items: center;
      display: flex;
      gap: 10px;
      justify-content: space-between;
      margin-top: 16px;
    }

    button {
      background: #176b5d;
      border: 0;
      border-radius: 6px;
      color: #ffffff;
      cursor: pointer;
      font: inherit;
      padding: 9px 12px;
      white-space: nowrap;
    }

    button:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    button.secondary {
      background: #e4f3ef;
      color: #0f5c50;
    }

    button.danger {
      background: #b42318;
    }

    table {
      border-collapse: collapse;
      width: 100%;
    }

    th,
    td {
      border-bottom: 1px solid #edf2ef;
      padding: 10px;
      text-align: left;
      vertical-align: top;
    }

    th {
      color: #52625f;
      font-size: 13px;
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    @media (max-width: 760px) {
      .form-grid {
        grid-template-columns: 1fr;
      }

      table {
        display: block;
        overflow-x: auto;
      }
    }
  `]
})
export class VeterinariansComponent implements OnInit {
  veterinarians: Veterinarian[] = [];
  selectedVeterinarianId: number | null = null;
  isLoading = false;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  form: CreateVeterinarian = this.createEmptyForm();

  constructor(private readonly veterinariansService: VeterinariansService) {}

  ngOnInit(): void {
    this.loadVeterinarians();
  }

  loadVeterinarians(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.veterinariansService.getAll().subscribe({
      next: veterinarians => {
        this.veterinarians = veterinarians;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar los veterinarios.');
        this.isLoading = false;
      }
    });
  }

  saveVeterinarian(): void {
    this.clearMessages();
    this.isSaving = true;

    if (this.selectedVeterinarianId) {
      this.updateVeterinarian(this.selectedVeterinarianId, this.form);
      return;
    }

    this.veterinariansService.create(this.form).subscribe({
      next: () => {
        this.successMessage = 'Veterinario creado correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo crear el veterinario.')
    });
  }

  editVeterinarian(veterinarian: Veterinarian): void {
    this.clearMessages();
    this.selectedVeterinarianId = veterinarian.id;
    this.form = {
      firstName: veterinarian.firstName,
      lastName: veterinarian.lastName,
      specialty: veterinarian.specialty,
      phone: veterinarian.phone,
      email: veterinarian.email
    };
  }

  deleteVeterinarian(veterinarian: Veterinarian): void {
    if (!window.confirm(`¿Eliminar a ${veterinarian.firstName} ${veterinarian.lastName}?`)) {
      return;
    }

    this.clearMessages();

    this.veterinariansService.delete(veterinarian.id).subscribe({
      next: () => {
        this.successMessage = 'Veterinario eliminado correctamente.';
        this.loadVeterinarians();
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudo eliminar el veterinario.');
      }
    });
  }

  resetForm(): void {
    this.selectedVeterinarianId = null;
    this.form = this.createEmptyForm();
    this.clearMessages();
  }

  private updateVeterinarian(id: number, data: UpdateVeterinarian): void {
    this.veterinariansService.update(id, data).subscribe({
      next: () => {
        this.successMessage = 'Veterinario actualizado correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo actualizar el veterinario.')
    });
  }

  private afterSave(): void {
    this.isSaving = false;
    this.selectedVeterinarianId = null;
    this.form = this.createEmptyForm();
    this.loadVeterinarians();
  }

  private handleSaveError(error: unknown, fallbackMessage: string): void {
    this.errorMessage = this.getErrorMessage(error, fallbackMessage);
    this.isSaving = false;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private createEmptyForm(): CreateVeterinarian {
    return {
      firstName: '',
      lastName: '',
      specialty: '',
      phone: '',
      email: ''
    };
  }

  private getErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    return fallbackMessage;
  }
}
