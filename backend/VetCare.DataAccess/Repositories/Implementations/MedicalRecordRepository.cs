using Microsoft.EntityFrameworkCore;
using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Implementations;

public class MedicalRecordRepository : GenericRepository<MedicalRecord>, IMedicalRecordRepository
{
    public MedicalRecordRepository(VetCareDbContext context)
        : base(context)
    {
    }

    public override async Task<IEnumerable<MedicalRecord>> GetAllAsync()
    {
        return await DbSet
            .Include(medicalRecord => medicalRecord.Pet)
            .Where(medicalRecord => medicalRecord.IsActive)
            .ToListAsync();
    }

    public override async Task<MedicalRecord?> GetByIdAsync(int id)
    {
        return await DbSet
            .Include(medicalRecord => medicalRecord.Pet)
            .FirstOrDefaultAsync(medicalRecord => medicalRecord.Id == id && medicalRecord.IsActive);
    }

    public async Task<IEnumerable<MedicalRecord>> GetRecordsByPetIdAsync(int petId)
    {
        return await DbSet
            .Include(medicalRecord => medicalRecord.Pet)
            .Where(medicalRecord => medicalRecord.PetId == petId && medicalRecord.IsActive)
            .ToListAsync();
    }
}
