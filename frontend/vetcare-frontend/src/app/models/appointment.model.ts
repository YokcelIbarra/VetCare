export enum AppointmentStatus {
  Scheduled = 0,
  Completed = 1,
  Cancelled = 2
}

export interface Appointment {
  id: number;
  appointmentDate: string;
  reason: string;
  status: AppointmentStatus;
  notes: string;
  petId: number;
  petName?: string;
  veterinarianId: number;
  veterinarianFullName?: string;
  services: string[];
  isActive: boolean;
}

export interface CreateAppointment {
  appointmentDate: string;
  reason: string;
  notes: string;
  petId: number;
  veterinarianId: number;
}

export interface UpdateAppointment {
  appointmentDate: string;
  reason: string;
  status: AppointmentStatus;
  notes: string;
  petId: number;
  veterinarianId: number;
}
