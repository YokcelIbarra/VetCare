import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes, withHashLocation } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { OwnersComponent } from './pages/owners/owners.component';
import { PetsComponent } from './pages/pets/pets.component';
import { VeterinariansComponent } from './pages/veterinarians/veterinarians.component';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { MedicalRecordsComponent } from './pages/medical-records/medical-records.component';
import { ServicesComponent } from './pages/services/services.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'owners', component: OwnersComponent },
  { path: 'pets', component: PetsComponent },
  { path: 'veterinarians', component: VeterinariansComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'medical-records', component: MedicalRecordsComponent },
  { path: 'services', component: ServicesComponent },
  { path: '**', redirectTo: '' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideRouter(routes, withHashLocation())
  ]
};
