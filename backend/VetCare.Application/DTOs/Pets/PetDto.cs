using VetCare.Domain.Enums;

namespace VetCare.Application.DTOs.Pets;

public class PetDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public PetType PetType { get; set; }
    public string Breed { get; set; } = string.Empty;
    public DateTime BirthDate { get; set; }
    public decimal Weight { get; set; }
    public int OwnerId { get; set; }
    public string? OwnerFullName { get; set; }
    public bool IsActive { get; set; }
}
