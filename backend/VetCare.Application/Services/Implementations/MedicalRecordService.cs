using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Implementations;

public class MedicalRecordService : IMedicalRecordService
{
    private readonly IMedicalRecordRepository _medicalRecordRepository;
    private readonly IPetRepository _petRepository;

    public MedicalRecordService(IMedicalRecordRepository medicalRecordRepository, IPetRepository petRepository)
    {
        _medicalRecordRepository = medicalRecordRepository;
        _petRepository = petRepository;
    }

    public Task<IEnumerable<MedicalRecord>> GetAllAsync()
    {
        return _medicalRecordRepository.GetAllAsync();
    }

    public Task<MedicalRecord?> GetByIdAsync(int id)
    {
        return _medicalRecordRepository.GetByIdAsync(id);
    }

    public async Task<MedicalRecord> CreateAsync(MedicalRecord entity)
    {
        await ValidateMedicalRecordAsync(entity);
        return await _medicalRecordRepository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, MedicalRecord entity)
    {
        var existingMedicalRecord = await GetExistingMedicalRecordAsync(id);

        await ValidateMedicalRecordAsync(entity);

        existingMedicalRecord.RecordDate = entity.RecordDate;
        existingMedicalRecord.Diagnosis = entity.Diagnosis;
        existingMedicalRecord.Treatment = entity.Treatment;
        existingMedicalRecord.Observations = entity.Observations;
        existingMedicalRecord.PetId = entity.PetId;

        await _medicalRecordRepository.UpdateAsync(existingMedicalRecord);
    }

    public Task DeleteAsync(int id)
    {
        return _medicalRecordRepository.DeleteAsync(id);
    }

    public Task<IEnumerable<MedicalRecord>> GetRecordsByPetIdAsync(int petId)
    {
        return _medicalRecordRepository.GetRecordsByPetIdAsync(petId);
    }

    private async Task<MedicalRecord> GetExistingMedicalRecordAsync(int id)
    {
        return await _medicalRecordRepository.GetByIdAsync(id)
            ?? throw new InvalidOperationException("La historia medica no existe.");
    }

    private async Task ValidateMedicalRecordAsync(MedicalRecord medicalRecord)
    {
        if (!await _petRepository.ExistsAsync(medicalRecord.PetId))
        {
            throw new InvalidOperationException("La mascota indicada no existe.");
        }

        if (string.IsNullOrWhiteSpace(medicalRecord.Diagnosis))
        {
            throw new ArgumentException("El diagnostico es obligatorio.");
        }

        if (string.IsNullOrWhiteSpace(medicalRecord.Treatment))
        {
            throw new ArgumentException("El tratamiento es obligatorio.");
        }

        if (medicalRecord.RecordDate.Date > DateTime.UtcNow.Date)
        {
            throw new ArgumentException("La fecha de la historia medica no puede ser futura.");
        }
    }
}
