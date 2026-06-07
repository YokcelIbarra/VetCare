using VetCare.Domain.Enums;

namespace VetCare.Application.DTOs.Appointments;

public class AppointmentDto
{
    public int Id { get; set; }
    public DateTime AppointmentDate { get; set; }
    public string Reason { get; set; } = string.Empty;
    public AppointmentStatus Status { get; set; }
    public string Notes { get; set; } = string.Empty;
    public int PetId { get; set; }
    public string? PetName { get; set; }
    public int VeterinarianId { get; set; }
    public string? VeterinarianFullName { get; set; }
    public List<string> Services { get; set; } = new List<string>();
    public bool IsActive { get; set; }
}
