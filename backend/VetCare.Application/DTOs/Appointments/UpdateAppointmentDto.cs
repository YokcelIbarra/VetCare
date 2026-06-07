using VetCare.Domain.Enums;

namespace VetCare.Application.DTOs.Appointments;

public class UpdateAppointmentDto
{
    public DateTime AppointmentDate { get; set; }
    public string Reason { get; set; } = string.Empty;
    public AppointmentStatus Status { get; set; }
    public string Notes { get; set; } = string.Empty;
    public int PetId { get; set; }
    public int VeterinarianId { get; set; }
}
