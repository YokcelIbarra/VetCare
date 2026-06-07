using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Interfaces;

public interface IServiceService
{
    Task<IEnumerable<Service>> GetAllAsync();
    Task<Service?> GetByIdAsync(int id);
    Task<Service> CreateAsync(Service entity);
    Task UpdateAsync(int id, Service entity);
    Task DeleteAsync(int id);
}
