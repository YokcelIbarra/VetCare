using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Interfaces;

public interface IOwnerService
{
    Task<IEnumerable<Owner>> GetAllAsync();
    Task<Owner?> GetByIdAsync(int id);
    Task<Owner> CreateAsync(Owner entity);
    Task UpdateAsync(int id, Owner entity);
    Task DeleteAsync(int id);
}
