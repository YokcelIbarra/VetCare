namespace VetCare.Application.DTOs.MedicalRecords;

public class UpdateMedicalRecordDto
{
    public DateTime RecordDate { get; set; }
    public string Diagnosis { get; set; } = string.Empty;
    public string Treatment { get; set; } = string.Empty;
    public string Observations { get; set; } = string.Empty;
    public int PetId { get; set; }
}
