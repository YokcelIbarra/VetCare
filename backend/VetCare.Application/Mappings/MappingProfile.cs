using AutoMapper;
using VetCare.Application.DTOs.Appointments;
using VetCare.Application.DTOs.MedicalRecords;
using VetCare.Application.DTOs.Owners;
using VetCare.Application.DTOs.Pets;
using VetCare.Application.DTOs.Services;
using VetCare.Application.DTOs.Veterinarians;
using VetCare.Domain.Entities;
using DomainService = VetCare.Domain.Entities.Service;

namespace VetCare.Application.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Owner, OwnerDto>();
        CreateMap<CreateOwnerDto, Owner>();
        CreateMap<UpdateOwnerDto, Owner>();

        CreateMap<Pet, PetDto>()
            .ForMember(
                destination => destination.OwnerFullName,
                options => options.MapFrom(source => source.Owner == null
                    ? null
                    : $"{source.Owner.FirstName} {source.Owner.LastName}"));
        CreateMap<CreatePetDto, Pet>();
        CreateMap<UpdatePetDto, Pet>();

        CreateMap<Veterinarian, VeterinarianDto>();
        CreateMap<CreateVeterinarianDto, Veterinarian>();
        CreateMap<UpdateVeterinarianDto, Veterinarian>();

        CreateMap<Appointment, AppointmentDto>()
            .ForMember(
                destination => destination.PetName,
                options => options.MapFrom(source => source.Pet == null ? null : source.Pet.Name))
            .ForMember(
                destination => destination.VeterinarianFullName,
                options => options.MapFrom(source => source.Veterinarian == null
                    ? null
                    : $"{source.Veterinarian.FirstName} {source.Veterinarian.LastName}"))
            .ForMember(
                destination => destination.Services,
                options => options.MapFrom(source => source.AppointmentServices
                    .Select(appointmentService => appointmentService.Service.Name)
                    .ToList()));
        CreateMap<CreateAppointmentDto, Appointment>();
        CreateMap<UpdateAppointmentDto, Appointment>();

        CreateMap<MedicalRecord, MedicalRecordDto>()
            .ForMember(
                destination => destination.PetName,
                options => options.MapFrom(source => source.Pet == null ? null : source.Pet.Name));
        CreateMap<CreateMedicalRecordDto, MedicalRecord>();
        CreateMap<UpdateMedicalRecordDto, MedicalRecord>();

        CreateMap<DomainService, ServiceDto>();
        CreateMap<CreateServiceDto, DomainService>();
        CreateMap<UpdateServiceDto, DomainService>();
    }
}
