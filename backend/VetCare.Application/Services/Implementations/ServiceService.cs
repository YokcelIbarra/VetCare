using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Implementations;

public class ServiceService : IServiceService
{
    private readonly IServiceRepository _serviceRepository;

    public ServiceService(IServiceRepository serviceRepository)
    {
        _serviceRepository = serviceRepository;
    }

    public Task<IEnumerable<Service>> GetAllAsync()
    {
        return _serviceRepository.GetAllAsync();
    }

    public Task<Service?> GetByIdAsync(int id)
    {
        return _serviceRepository.GetByIdAsync(id);
    }

    public async Task<Service> CreateAsync(Service entity)
    {
        ValidateService(entity);
        return await _serviceRepository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, Service entity)
    {
        var existingService = await GetExistingServiceAsync(id);

        ValidateService(entity);

        existingService.Name = entity.Name;
        existingService.Description = entity.Description;
        existingService.Price = entity.Price;

        await _serviceRepository.UpdateAsync(existingService);
    }

    public Task DeleteAsync(int id)
    {
        return _serviceRepository.DeleteAsync(id);
    }

    private async Task<Service> GetExistingServiceAsync(int id)
    {
        return await _serviceRepository.GetByIdAsync(id)
            ?? throw new InvalidOperationException("El servicio veterinario no existe.");
    }

    private static void ValidateService(Service service)
    {
        if (string.IsNullOrWhiteSpace(service.Name))
        {
            throw new ArgumentException("El nombre del servicio es obligatorio.");
        }

        if (service.Price < 0)
        {
            throw new ArgumentException("El precio del servicio no puede ser menor que cero.");
        }
    }
}
