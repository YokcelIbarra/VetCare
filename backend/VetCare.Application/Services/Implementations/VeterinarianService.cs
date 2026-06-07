using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Implementations;

public class VeterinarianService : IVeterinarianService
{
    private readonly IVeterinarianRepository _veterinarianRepository;

    public VeterinarianService(IVeterinarianRepository veterinarianRepository)
    {
        _veterinarianRepository = veterinarianRepository;
    }

    public Task<IEnumerable<Veterinarian>> GetAllAsync()
    {
        return _veterinarianRepository.GetAllAsync();
    }

    public Task<Veterinarian?> GetByIdAsync(int id)
    {
        return _veterinarianRepository.GetByIdAsync(id);
    }

    public async Task<Veterinarian> CreateAsync(Veterinarian entity)
    {
        ValidateVeterinarian(entity);
        return await _veterinarianRepository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, Veterinarian entity)
    {
        var existingVeterinarian = await GetExistingVeterinarianAsync(id);

        ValidateVeterinarian(entity);

        existingVeterinarian.FirstName = entity.FirstName;
        existingVeterinarian.LastName = entity.LastName;
        existingVeterinarian.Specialty = entity.Specialty;
        existingVeterinarian.Phone = entity.Phone;
        existingVeterinarian.Email = entity.Email;

        await _veterinarianRepository.UpdateAsync(existingVeterinarian);
    }

    public Task DeleteAsync(int id)
    {
        return _veterinarianRepository.DeleteAsync(id);
    }

    private async Task<Veterinarian> GetExistingVeterinarianAsync(int id)
    {
        return await _veterinarianRepository.GetByIdAsync(id)
            ?? throw new InvalidOperationException("El veterinario no existe.");
    }

    private static void ValidateVeterinarian(Veterinarian veterinarian)
    {
        if (string.IsNullOrWhiteSpace(veterinarian.FirstName))
        {
            throw new ArgumentException("El nombre del veterinario es obligatorio.");
        }

        if (string.IsNullOrWhiteSpace(veterinarian.LastName))
        {
            throw new ArgumentException("El apellido del veterinario es obligatorio.");
        }

        if (string.IsNullOrWhiteSpace(veterinarian.Specialty))
        {
            throw new ArgumentException("La especialidad del veterinario es obligatoria.");
        }

        if (string.IsNullOrWhiteSpace(veterinarian.Email) || !veterinarian.Email.Contains('@'))
        {
            throw new ArgumentException("El correo del veterinario es obligatorio y debe contener '@'.");
        }
    }
}
