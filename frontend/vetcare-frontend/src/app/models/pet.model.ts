export enum PetType {
  Dog = 0,
  Cat = 1,
  Bird = 2,
  Rabbit = 3,
  Other = 4
}

export interface Pet {
  id: number;
  name: string;
  petType: PetType;
  breed: string;
  birthDate: string;
  weight: number;
  ownerId: number;
  ownerFullName?: string;
  isActive: boolean;
}

export interface CreatePet {
  name: string;
  petType: PetType;
  breed: string;
  birthDate: string;
  weight: number;
  ownerId: number;
}

export interface UpdatePet {
  name: string;
  petType: PetType;
  breed: string;
  birthDate: string;
  weight: number;
  ownerId: number;
}
