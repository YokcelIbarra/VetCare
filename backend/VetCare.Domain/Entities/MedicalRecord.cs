using VetCare.Domain.Common;

namespace VetCare.Domain.Entities;

public class MedicalRecord : BaseEntity
{
    public DateTime RecordDate { get; set; }
    public string Diagnosis { get; set; } = string.Empty;
    public string Treatment { get; set; } = string.Empty;
    public string Observations { get; set; } = string.Empty;
    public int PetId { get; set; }

    public Pet Pet { get; set; } = null!;
}
