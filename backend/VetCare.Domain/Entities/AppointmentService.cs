using VetCare.Domain.Common;

namespace VetCare.Domain.Entities;

public class AppointmentService : BaseEntity
{
    public int AppointmentId { get; set; }
    public int ServiceId { get; set; }

    public Appointment Appointment { get; set; } = null!;
    public Service Service { get; set; } = null!;
}
