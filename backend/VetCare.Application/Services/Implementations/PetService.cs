using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Implementations;

public class PetService : IPetService
{
    private readonly IPetRepository _petRepository;
    private readonly IOwnerRepository _ownerRepository;

    public PetService(IPetRepository petRepository, IOwnerRepository ownerRepository)
    {
        _petRepository = petRepository;
        _ownerRepository = ownerRepository;
    }

    public Task<IEnumerable<Pet>> GetAllAsync()
    {
        return _petRepository.GetAllAsync();
    }

    public Task<Pet?> GetByIdAsync(int id)
    {
        return _petRepository.GetByIdAsync(id);
    }

    public async Task<Pet> CreateAsync(Pet entity)
    {
        await ValidatePetAsync(entity);
        return await _petRepository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, Pet entity)
    {
        var existingPet = await GetExistingPetAsync(id);

        await ValidatePetAsync(entity);

        existingPet.Name = entity.Name;
        existingPet.PetType = entity.PetType;
        existingPet.Breed = entity.Breed;
        existingPet.BirthDate = entity.BirthDate;
        existingPet.Weight = entity.Weight;
        existingPet.OwnerId = entity.OwnerId;

        await _petRepository.UpdateAsync(existingPet);
    }

    public Task DeleteAsync(int id)
    {
        return _petRepository.DeleteAsync(id);
    }

    public Task<IEnumerable<Pet>> GetPetsByOwnerIdAsync(int ownerId)
    {
        return _petRepository.GetPetsByOwnerIdAsync(ownerId);
    }

    private async Task<Pet> GetExistingPetAsync(int id)
    {
        return await _petRepository.GetByIdAsync(id)
            ?? throw new InvalidOperationException("La mascota no existe.");
    }

    private async Task ValidatePetAsync(Pet pet)
    {
        if (string.IsNullOrWhiteSpace(pet.Name))
        {
            throw new ArgumentException("El nombre de la mascota es obligatorio.");
        }

        if (!await _ownerRepository.ExistsAsync(pet.OwnerId))
        {
            throw new InvalidOperationException("El propietario indicado no existe.");
        }

        if (pet.Weight <= 0)
        {
            throw new ArgumentException("El peso de la mascota debe ser mayor que cero.");
        }

        if (pet.BirthDate.Date > DateTime.UtcNow.Date)
        {
            throw new ArgumentException("La fecha de nacimiento de la mascota no puede ser futura.");
        }
    }
}
