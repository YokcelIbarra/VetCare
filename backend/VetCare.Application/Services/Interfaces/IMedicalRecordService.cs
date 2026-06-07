using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Interfaces;

public interface IMedicalRecordService
{
    Task<IEnumerable<MedicalRecord>> GetAllAsync();
    Task<MedicalRecord?> GetByIdAsync(int id);
    Task<MedicalRecord> CreateAsync(MedicalRecord entity);
    Task UpdateAsync(int id, MedicalRecord entity);
    Task DeleteAsync(int id);
    Task<IEnumerable<MedicalRecord>> GetRecordsByPetIdAsync(int petId);
}
