export interface Veterinarian {
  id: number;
  firstName: string;
  lastName: string;
  specialty: string;
  phone: string;
  email: string;
  isActive: boolean;
}

export interface CreateVeterinarian {
  firstName: string;
  lastName: string;
  specialty: string;
  phone: string;
  email: string;
}

export interface UpdateVeterinarian {
  firstName: string;
  lastName: string;
  specialty: string;
  phone: string;
  email: string;
}
