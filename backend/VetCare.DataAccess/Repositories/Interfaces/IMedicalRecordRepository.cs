using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Interfaces;

public interface IMedicalRecordRepository : IGenericRepository<MedicalRecord>
{
    Task<IEnumerable<MedicalRecord>> GetRecordsByPetIdAsync(int petId);
}
