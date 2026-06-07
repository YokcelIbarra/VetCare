using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;
using VetCare.Domain.Enums;

namespace VetCare.Application.Services.Implementations;

public class AppointmentService : IAppointmentService
{
    private readonly IAppointmentRepository _appointmentRepository;
    private readonly IPetRepository _petRepository;
    private readonly IVeterinarianRepository _veterinarianRepository;

    public AppointmentService(
        IAppointmentRepository appointmentRepository,
        IPetRepository petRepository,
        IVeterinarianRepository veterinarianRepository)
    {
        _appointmentRepository = appointmentRepository;
        _petRepository = petRepository;
        _veterinarianRepository = veterinarianRepository;
    }

    public Task<IEnumerable<Appointment>> GetAllAsync()
    {
        return _appointmentRepository.GetAllAsync();
    }

    public Task<Appointment?> GetByIdAsync(int id)
    {
        return _appointmentRepository.GetByIdAsync(id);
    }

    public async Task<Appointment> CreateAsync(Appointment entity)
    {
        await ValidateAppointmentAsync(entity);
        entity.Status = AppointmentStatus.Scheduled;

        return await _appointmentRepository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, Appointment entity)
    {
        var existingAppointment = await GetExistingAppointmentAsync(id);

        await ValidateAppointmentAsync(entity);

        existingAppointment.AppointmentDate = entity.AppointmentDate;
        existingAppointment.Reason = entity.Reason;
        existingAppointment.Status = entity.Status;
        existingAppointment.Notes = entity.Notes;
        existingAppointment.PetId = entity.PetId;
        existingAppointment.VeterinarianId = entity.VeterinarianId;

        await _appointmentRepository.UpdateAsync(existingAppointment);
    }

    public Task DeleteAsync(int id)
    {
        return _appointmentRepository.DeleteAsync(id);
    }

    public Task<IEnumerable<Appointment>> GetAppointmentsByPetIdAsync(int petId)
    {
        return _appointmentRepository.GetAppointmentsByPetIdAsync(petId);
    }

    public Task<IEnumerable<Appointment>> GetAppointmentsByVeterinarianIdAsync(int veterinarianId)
    {
        return _appointmentRepository.GetAppointmentsByVeterinarianIdAsync(veterinarianId);
    }

    public async Task CompleteAppointmentAsync(int id)
    {
        var appointment = await GetExistingAppointmentAsync(id);
        appointment.Status = AppointmentStatus.Completed;

        await _appointmentRepository.UpdateAsync(appointment);
    }

    public async Task CancelAppointmentAsync(int id)
    {
        var appointment = await GetExistingAppointmentAsync(id);
        appointment.Status = AppointmentStatus.Cancelled;

        await _appointmentRepository.UpdateAsync(appointment);
    }

    private async Task<Appointment> GetExistingAppointmentAsync(int id)
    {
        return await _appointmentRepository.GetByIdAsync(id)
            ?? throw new InvalidOperationException("La cita no existe.");
    }

    private async Task ValidateAppointmentAsync(Appointment appointment)
    {
        if (!await _petRepository.ExistsAsync(appointment.PetId))
        {
            throw new InvalidOperationException("La mascota indicada no existe.");
        }

        if (!await _veterinarianRepository.ExistsAsync(appointment.VeterinarianId))
        {
            throw new InvalidOperationException("El veterinario indicado no existe.");
        }

        if (appointment.AppointmentDate < DateTime.UtcNow.AddDays(-1))
        {
            throw new ArgumentException("La fecha de la cita no puede ser anterior a la fecha actual menos un dia.");
        }

        if (string.IsNullOrWhiteSpace(appointment.Reason))
        {
            throw new ArgumentException("El motivo de la cita es obligatorio.");
        }
    }
}
