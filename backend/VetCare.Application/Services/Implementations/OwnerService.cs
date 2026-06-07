using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Implementations;

public class OwnerService : IOwnerService
{
    private readonly IOwnerRepository _ownerRepository;

    public OwnerService(IOwnerRepository ownerRepository)
    {
        _ownerRepository = ownerRepository;
    }

    public Task<IEnumerable<Owner>> GetAllAsync()
    {
        return _ownerRepository.GetAllAsync();
    }

    public Task<Owner?> GetByIdAsync(int id)
    {
        return _ownerRepository.GetByIdAsync(id);
    }

    public async Task<Owner> CreateAsync(Owner entity)
    {
        ValidateOwner(entity);
        return await _ownerRepository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, Owner entity)
    {
        var existingOwner = await GetExistingOwnerAsync(id);

        ValidateOwner(entity);

        existingOwner.FirstName = entity.FirstName;
        existingOwner.LastName = entity.LastName;
        existingOwner.Phone = entity.Phone;
        existingOwner.Email = entity.Email;
        existingOwner.Address = entity.Address;

        await _ownerRepository.UpdateAsync(existingOwner);
    }

    public Task DeleteAsync(int id)
    {
        return _ownerRepository.DeleteAsync(id);
    }

    private async Task<Owner> GetExistingOwnerAsync(int id)
    {
        return await _ownerRepository.GetByIdAsync(id)
            ?? throw new InvalidOperationException("El propietario no existe.");
    }

    private static void ValidateOwner(Owner owner)
    {
        if (string.IsNullOrWhiteSpace(owner.FirstName))
        {
            throw new ArgumentException("El nombre del propietario es obligatorio.");
        }

        if (string.IsNullOrWhiteSpace(owner.LastName))
        {
            throw new ArgumentException("El apellido del propietario es obligatorio.");
        }

        if (string.IsNullOrWhiteSpace(owner.Phone))
        {
            throw new ArgumentException("El telefono del propietario es obligatorio.");
        }

        if (string.IsNullOrWhiteSpace(owner.Email) || !owner.Email.Contains('@'))
        {
            throw new ArgumentException("El correo del propietario es obligatorio y debe contener '@'.");
        }
    }
}
