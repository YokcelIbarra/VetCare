export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  isActive: boolean;
}

export interface CreateService {
  name: string;
  description: string;
  price: number;
}

export interface UpdateService {
  name: string;
  description: string;
  price: number;
}
