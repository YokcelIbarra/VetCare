export interface MedicalRecord {
  id: number;
  recordDate: string;
  diagnosis: string;
  treatment: string;
  observations: string;
  petId: number;
  petName?: string;
  isActive: boolean;
}

export interface CreateMedicalRecord {
  recordDate: string;
  diagnosis: string;
  treatment: string;
  observations: string;
  petId: number;
}

export interface UpdateMedicalRecord {
  recordDate: string;
  diagnosis: string;
  treatment: string;
  observations: string;
  petId: number;
}
