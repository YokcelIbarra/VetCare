using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Interfaces;

public interface IVeterinarianService
{
    Task<IEnumerable<Veterinarian>> GetAllAsync();
    Task<Veterinarian?> GetByIdAsync(int id);
    Task<Veterinarian> CreateAsync(Veterinarian entity);
    Task UpdateAsync(int id, Veterinarian entity);
    Task DeleteAsync(int id);
}
