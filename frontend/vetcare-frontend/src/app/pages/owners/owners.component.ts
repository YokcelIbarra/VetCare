import { NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { OwnersService } from '../../core/services/owners.service';
import { CreateOwner, Owner, UpdateOwner } from '../../models/owner.model';

@Component({
  selector: 'app-owners',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  template: `
    <section class="page owners-page">
      <header class="page-header">
        <div>
          <h1>Gestión de dueños</h1>
          <p>Administra los dueños registrados en VetCare.</p>
        </div>
      </header>

      <div *ngIf="successMessage" class="message success">{{ successMessage }}</div>
      <div *ngIf="errorMessage" class="message error">{{ errorMessage }}</div>

      <form class="owner-form" #ownerForm="ngForm" (ngSubmit)="saveOwner()">
        <h2>{{ selectedOwnerId ? 'Editar dueño' : 'Crear dueño' }}</h2>

        <div class="form-grid">
          <label>
            Nombre
            <input
              type="text"
              name="firstName"
              [(ngModel)]="form.firstName"
              required
            />
          </label>

          <label>
            Apellido
            <input
              type="text"
              name="lastName"
              [(ngModel)]="form.lastName"
              required
            />
          </label>

          <label>
            Teléfono
            <input
              type="tel"
              name="phone"
              [(ngModel)]="form.phone"
              required
            />
          </label>

          <label>
            Correo
            <input
              type="email"
              name="email"
              [(ngModel)]="form.email"
              required
            />
          </label>

          <label class="full">
            Dirección
            <input
              type="text"
              name="address"
              [(ngModel)]="form.address"
              required
            />
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="isSaving || ownerForm.invalid">
            {{ selectedOwnerId ? 'Actualizar dueño' : 'Crear dueño' }}
          </button>
          <button type="button" class="secondary" (click)="resetForm()" [disabled]="isSaving">
            Cancelar
          </button>
        </div>
      </form>

      <div class="table-panel">
        <div class="table-header">
          <h2>Dueños registrados</h2>
          <button type="button" class="secondary" (click)="loadOwners()" [disabled]="isLoading">
            Recargar
          </button>
        </div>

        <p *ngIf="isLoading">Cargando dueños...</p>

        <table *ngIf="!isLoading && owners.length > 0">
          <thead>
            <tr>
              <th>Id</th>
              <th>Nombre completo</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let owner of owners">
              <td>{{ owner.id }}</td>
              <td>{{ owner.firstName }} {{ owner.lastName }}</td>
              <td>{{ owner.phone }}</td>
              <td>{{ owner.email }}</td>
              <td>{{ owner.address }}</td>
              <td class="actions">
                <button type="button" class="secondary" (click)="editOwner(owner)">Editar</button>
                <button type="button" class="danger" (click)="deleteOwner(owner)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>

        <p *ngIf="!isLoading && owners.length === 0">No hay dueños activos registrados.</p>
      </div>
    </section>
  `,
  styles: [`
    .owners-page {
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

    .owner-form,
    .table-panel {
      background: #ffffff;
      border: 1px solid #d8e2dc;
      border-radius: 8px;
      padding: 18px;
    }

    .owner-form h2,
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
export class OwnersComponent implements OnInit {
  owners: Owner[] = [];
  selectedOwnerId: number | null = null;
  isLoading = false;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  form: CreateOwner = this.createEmptyForm();

  constructor(private readonly ownersService: OwnersService) {}

  ngOnInit(): void {
    this.loadOwners();
  }

  loadOwners(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.ownersService.getAll().subscribe({
      next: owners => {
        this.owners = owners;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar los dueños.');
        this.isLoading = false;
      }
    });
  }

  saveOwner(): void {
    this.clearMessages();
    this.isSaving = true;

    if (this.selectedOwnerId) {
      this.updateOwner(this.selectedOwnerId, this.form);
      return;
    }

    this.ownersService.create(this.form).subscribe({
      next: () => {
        this.successMessage = 'Dueño creado correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo crear el dueño.')
    });
  }

  editOwner(owner: Owner): void {
    this.clearMessages();
    this.selectedOwnerId = owner.id;
    this.form = {
      firstName: owner.firstName,
      lastName: owner.lastName,
      phone: owner.phone,
      email: owner.email,
      address: owner.address
    };
  }

  deleteOwner(owner: Owner): void {
    if (!window.confirm(`¿Eliminar a ${owner.firstName} ${owner.lastName}?`)) {
      return;
    }

    this.clearMessages();

    this.ownersService.delete(owner.id).subscribe({
      next: () => {
        this.successMessage = 'Dueño eliminado correctamente.';
        this.loadOwners();
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudo eliminar el dueño.');
      }
    });
  }

  resetForm(): void {
    this.selectedOwnerId = null;
    this.form = this.createEmptyForm();
    this.clearMessages();
  }

  private updateOwner(id: number, data: UpdateOwner): void {
    this.ownersService.update(id, data).subscribe({
      next: () => {
        this.successMessage = 'Dueño actualizado correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo actualizar el dueño.')
    });
  }

  private afterSave(): void {
    this.isSaving = false;
    this.selectedOwnerId = null;
    this.form = this.createEmptyForm();
    this.loadOwners();
  }

  private handleSaveError(error: unknown, fallbackMessage: string): void {
    this.errorMessage = this.getErrorMessage(error, fallbackMessage);
    this.isSaving = false;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private createEmptyForm(): CreateOwner {
    return {
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      address: ''
    };
  }

  private getErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    return fallbackMessage;
  }
}
