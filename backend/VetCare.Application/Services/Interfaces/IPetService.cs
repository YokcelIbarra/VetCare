using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Interfaces;

public interface IPetService
{
    Task<IEnumerable<Pet>> GetAllAsync();
    Task<Pet?> GetByIdAsync(int id);
    Task<Pet> CreateAsync(Pet entity);
    Task UpdateAsync(int id, Pet entity);
    Task DeleteAsync(int id);
    Task<IEnumerable<Pet>> GetPetsByOwnerIdAsync(int ownerId);
}
