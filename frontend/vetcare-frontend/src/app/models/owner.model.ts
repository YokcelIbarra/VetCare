export interface Owner {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  isActive: boolean;
}

export interface CreateOwner {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
}

export interface UpdateOwner {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
}
