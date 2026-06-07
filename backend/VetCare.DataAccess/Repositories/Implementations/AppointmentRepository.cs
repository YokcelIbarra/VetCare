using Microsoft.EntityFrameworkCore;
using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Implementations;

public class AppointmentRepository : GenericRepository<Appointment>, IAppointmentRepository
{
    public AppointmentRepository(VetCareDbContext context)
        : base(context)
    {
    }

    public override async Task<IEnumerable<Appointment>> GetAllAsync()
    {
        return await AppointmentsWithDetails()
            .Where(appointment => appointment.IsActive)
            .ToListAsync();
    }

    public override async Task<Appointment?> GetByIdAsync(int id)
    {
        return await AppointmentsWithDetails()
            .FirstOrDefaultAsync(appointment => appointment.Id == id && appointment.IsActive);
    }

    public async Task<IEnumerable<Appointment>> GetAppointmentsByPetIdAsync(int petId)
    {
        return await AppointmentsWithDetails()
            .Where(appointment => appointment.PetId == petId && appointment.IsActive)
            .ToListAsync();
    }

    public async Task<IEnumerable<Appointment>> GetAppointmentsByVeterinarianIdAsync(int veterinarianId)
    {
        return await AppointmentsWithDetails()
            .Where(appointment => appointment.VeterinarianId == veterinarianId && appointment.IsActive)
            .ToListAsync();
    }

    private IQueryable<Appointment> AppointmentsWithDetails()
    {
        return DbSet
            .Include(appointment => appointment.Pet)
            .Include(appointment => appointment.Veterinarian)
            .Include(appointment => appointment.AppointmentServices)
            .ThenInclude(appointmentService => appointmentService.Service);
    }
}
