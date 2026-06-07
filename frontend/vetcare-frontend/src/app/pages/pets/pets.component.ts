import { DatePipe, NgFor, NgIf } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OwnersService } from '../../core/services/owners.service';
import { PetsService } from '../../core/services/pets.service';
import { Owner } from '../../models/owner.model';
import { CreatePet, Pet, PetType, UpdatePet } from '../../models/pet.model';

@Component({
  selector: 'app-pets',
  standalone: true,
  imports: [DatePipe, FormsModule, NgFor, NgIf],
  template: `
    <section class="page pets-page">
      <header class="page-header">
        <div>
          <h1>Gestión de mascotas</h1>
          <p>Administra las mascotas y su relación con los dueños.</p>
        </div>
      </header>

      <div *ngIf="successMessage" class="message success">{{ successMessage }}</div>
      <div *ngIf="errorMessage" class="message error">{{ errorMessage }}</div>

      <form class="pet-form" #petForm="ngForm" (ngSubmit)="savePet()">
        <h2>{{ selectedPetId ? 'Editar mascota' : 'Crear mascota' }}</h2>

        <div class="form-grid">
          <label>
            Nombre
            <input type="text" name="name" [(ngModel)]="form.name" required />
          </label>

          <label>
            Tipo de mascota
            <select name="petType" [(ngModel)]="form.petType" required>
              <option *ngFor="let option of petTypeOptions" [ngValue]="option.value">
                {{ option.label }}
              </option>
            </select>
          </label>

          <label>
            Raza
            <input type="text" name="breed" [(ngModel)]="form.breed" required />
          </label>

          <label>
            Fecha de nacimiento
            <input type="date" name="birthDate" [(ngModel)]="form.birthDate" required />
          </label>

          <label>
            Peso
            <input type="number" name="weight" [(ngModel)]="form.weight" min="0.01" step="0.01" required />
          </label>

          <label>
            Dueño
            <select name="ownerId" [(ngModel)]="form.ownerId" required>
              <option [ngValue]="0">Seleccione un dueño</option>
              <option *ngFor="let owner of owners" [ngValue]="owner.id">
                {{ owner.firstName }} {{ owner.lastName }}
              </option>
            </select>
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="isSaving || petForm.invalid || form.ownerId === 0">
            {{ selectedPetId ? 'Actualizar mascota' : 'Crear mascota' }}
          </button>
          <button type="button" class="secondary" (click)="resetForm()" [disabled]="isSaving">
            Cancelar
          </button>
        </div>
      </form>

      <div class="table-panel">
        <div class="table-header">
          <h2>Mascotas registradas</h2>
          <div class="filters">
            <select [(ngModel)]="selectedOwnerFilter" name="selectedOwnerFilter">
              <option [ngValue]="0">Filtrar por dueño</option>
              <option *ngFor="let owner of owners" [ngValue]="owner.id">
                {{ owner.firstName }} {{ owner.lastName }}
              </option>
            </select>
            <button type="button" class="secondary" (click)="filterByOwner()" [disabled]="selectedOwnerFilter === 0 || isLoading">
              Filtrar
            </button>
            <button type="button" class="secondary" (click)="showAllPets()" [disabled]="isLoading">
              Ver todas
            </button>
          </div>
        </div>

        <p *ngIf="isLoading">Cargando mascotas...</p>

        <table *ngIf="!isLoading && pets.length > 0">
          <thead>
            <tr>
              <th>Id</th>
              <th>Nombre</th>
              <th>Tipo de mascota</th>
              <th>Raza</th>
              <th>Fecha de nacimiento</th>
              <th>Peso</th>
              <th>Dueño</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let pet of pets">
              <td>{{ pet.id }}</td>
              <td>{{ pet.name }}</td>
              <td>{{ getPetTypeLabel(pet.petType) }}</td>
              <td>{{ pet.breed }}</td>
              <td>{{ pet.birthDate | date: 'yyyy-MM-dd' }}</td>
              <td>{{ pet.weight }} kg</td>
              <td>{{ pet.ownerFullName || getOwnerFullName(pet.ownerId) }}</td>
              <td class="actions">
                <button type="button" class="secondary" (click)="editPet(pet)">Editar</button>
                <button type="button" class="danger" (click)="deletePet(pet)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>

        <p *ngIf="!isLoading && pets.length === 0">No hay mascotas activas registradas.</p>
      </div>
    </section>
  `,
  styles: [`
    .pets-page {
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

    .pet-form,
    .table-panel {
      background: #ffffff;
      border: 1px solid #d8e2dc;
      border-radius: 8px;
      padding: 18px;
    }

    .pet-form h2,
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

    input,
    select {
      border: 1px solid #b8c7c2;
      border-radius: 6px;
      font: inherit;
      padding: 10px;
      width: 100%;
    }

    .form-actions,
    .table-header,
    .filters {
      align-items: center;
      display: flex;
      gap: 10px;
    }

    .form-actions,
    .table-header {
      justify-content: space-between;
      margin-top: 16px;
    }

    .filters {
      flex-wrap: wrap;
      justify-content: flex-end;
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

    @media (max-width: 860px) {
      .form-grid {
        grid-template-columns: 1fr;
      }

      .table-header {
        align-items: stretch;
        flex-direction: column;
      }

      .filters {
        justify-content: flex-start;
      }

      table {
        display: block;
        overflow-x: auto;
      }
    }
  `]
})
export class PetsComponent implements OnInit {
  pets: Pet[] = [];
  owners: Owner[] = [];
  selectedPetId: number | null = null;
  selectedOwnerFilter = 0;
  isLoading = false;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  readonly petTypeOptions = [
    { value: PetType.Dog, label: 'Perro' },
    { value: PetType.Cat, label: 'Gato' },
    { value: PetType.Bird, label: 'Ave' },
    { value: PetType.Rabbit, label: 'Conejo' },
    { value: PetType.Other, label: 'Otro' }
  ];

  form: CreatePet = this.createEmptyForm();

  constructor(
    private readonly petsService: PetsService,
    private readonly ownersService: OwnersService
  ) {}

  ngOnInit(): void {
    this.loadOwners();
    this.loadPets();
  }

  loadPets(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.petsService.getAll().subscribe({
      next: pets => {
        this.pets = pets;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar las mascotas.');
        this.isLoading = false;
      }
    });
  }

  loadOwners(): void {
    this.ownersService.getAll().subscribe({
      next: owners => {
        this.owners = owners;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron cargar los dueños.');
      }
    });
  }

  savePet(): void {
    this.clearMessages();
    this.isSaving = true;

    if (this.selectedPetId) {
      this.updatePet(this.selectedPetId, this.form);
      return;
    }

    this.petsService.create(this.form).subscribe({
      next: () => {
        this.successMessage = 'Mascota creada correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo crear la mascota.')
    });
  }

  editPet(pet: Pet): void {
    this.clearMessages();
    this.selectedPetId = pet.id;
    this.form = {
      name: pet.name,
      petType: Number(pet.petType) as PetType,
      breed: pet.breed,
      birthDate: pet.birthDate.substring(0, 10),
      weight: pet.weight,
      ownerId: pet.ownerId
    };
  }

  deletePet(pet: Pet): void {
    if (!window.confirm(`¿Eliminar a ${pet.name}?`)) {
      return;
    }

    this.clearMessages();

    this.petsService.delete(pet.id).subscribe({
      next: () => {
        this.successMessage = 'Mascota eliminada correctamente.';
        this.reloadCurrentList();
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudo eliminar la mascota.');
      }
    });
  }

  filterByOwner(): void {
    if (this.selectedOwnerFilter === 0) {
      return;
    }

    this.isLoading = true;
    this.clearMessages();

    this.petsService.getByOwnerId(this.selectedOwnerFilter).subscribe({
      next: pets => {
        this.pets = pets;
        this.isLoading = false;
      },
      error: error => {
        this.errorMessage = this.getErrorMessage(error, 'No se pudieron filtrar las mascotas.');
        this.isLoading = false;
      }
    });
  }

  showAllPets(): void {
    this.selectedOwnerFilter = 0;
    this.loadPets();
  }

  resetForm(): void {
    this.selectedPetId = null;
    this.form = this.createEmptyForm();
    this.clearMessages();
  }

  getPetTypeLabel(petType: PetType): string {
    return this.petTypeOptions.find(option => option.value === Number(petType))?.label ?? 'Otro';
  }

  getOwnerFullName(ownerId: number): string {
    const owner = this.owners.find(currentOwner => currentOwner.id === ownerId);
    return owner ? `${owner.firstName} ${owner.lastName}` : 'Sin dueño';
  }

  private updatePet(id: number, data: UpdatePet): void {
    this.petsService.update(id, data).subscribe({
      next: () => {
        this.successMessage = 'Mascota actualizada correctamente.';
        this.afterSave();
      },
      error: error => this.handleSaveError(error, 'No se pudo actualizar la mascota.')
    });
  }

  private afterSave(): void {
    this.isSaving = false;
    this.selectedPetId = null;
    this.form = this.createEmptyForm();
    this.reloadCurrentList();
  }

  private reloadCurrentList(): void {
    if (this.selectedOwnerFilter > 0) {
      this.filterByOwner();
      return;
    }

    this.loadPets();
  }

  private handleSaveError(error: unknown, fallbackMessage: string): void {
    this.errorMessage = this.getErrorMessage(error, fallbackMessage);
    this.isSaving = false;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private createEmptyForm(): CreatePet {
    return {
      name: '',
      petType: PetType.Dog,
      breed: '',
      birthDate: '',
      weight: 0,
      ownerId: 0
    };
  }

  private getErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof HttpErrorResponse && typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    return fallbackMessage;
  }
}
