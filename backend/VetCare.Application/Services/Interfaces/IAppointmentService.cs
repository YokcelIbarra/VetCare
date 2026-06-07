using VetCare.Domain.Entities;

namespace VetCare.Application.Services.Interfaces;

public interface IAppointmentService
{
    Task<IEnumerable<Appointment>> GetAllAsync();
    Task<Appointment?> GetByIdAsync(int id);
    Task<Appointment> CreateAsync(Appointment entity);
    Task UpdateAsync(int id, Appointment entity);
    Task DeleteAsync(int id);
    Task<IEnumerable<Appointment>> GetAppointmentsByPetIdAsync(int petId);
    Task<IEnumerable<Appointment>> GetAppointmentsByVeterinarianIdAsync(int veterinarianId);
    Task CompleteAppointmentAsync(int id);
    Task CancelAppointmentAsync(int id);
}
