using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Interfaces;

public interface IAppointmentRepository : IGenericRepository<Appointment>
{
    Task<IEnumerable<Appointment>> GetAppointmentsByPetIdAsync(int petId);
    Task<IEnumerable<Appointment>> GetAppointmentsByVeterinarianIdAsync(int veterinarianId);
}
