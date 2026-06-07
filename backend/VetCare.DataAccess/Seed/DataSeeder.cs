using VetCare.DataAccess.Context;
using VetCare.Domain.Entities;
using VetCare.Domain.Enums;

namespace VetCare.DataAccess.Seed;

public static class DataSeeder
{
    public static void Seed(VetCareDbContext context)
    {
        if (context.Owners.Any())
        {
            return;
        }

        var createdAt = DateTime.UtcNow;

        var owner1 = new Owner
        {
            FirstName = "Laura",
            LastName = "Gomez",
            Phone = "3001234567",
            Email = "laura.gomez@example.com",
            Address = "Calle 10 # 20-30",
            CreatedAt = createdAt,
            IsActive = true
        };

        var owner2 = new Owner
        {
            FirstName = "Carlos",
            LastName = "Ramirez",
            Phone = "3017654321",
            Email = "carlos.ramirez@example.com",
            Address = "Carrera 7 # 15-22",
            CreatedAt = createdAt,
            IsActive = true
        };

        var owner3 = new Owner
        {
            FirstName = "Ana",
            LastName = "Martinez",
            Phone = "3029876543",
            Email = "ana.martinez@example.com",
            Address = "Avenida Central # 45-18",
            CreatedAt = createdAt,
            IsActive = true
        };

        var pet1 = new Pet
        {
            Name = "Firulais",
            PetType = PetType.Dog,
            Breed = "Labrador",
            BirthDate = new DateTime(2020, 4, 12),
            Weight = 28.50m,
            Owner = owner1,
            CreatedAt = createdAt,
            IsActive = true
        };

        var pet2 = new Pet
        {
            Name = "Michi",
            PetType = PetType.Cat,
            Breed = "Criollo",
            BirthDate = new DateTime(2021, 8, 5),
            Weight = 4.20m,
            Owner = owner1,
            CreatedAt = createdAt,
            IsActive = true
        };

        var pet3 = new Pet
        {
            Name = "Luna",
            PetType = PetType.Dog,
            Breed = "Beagle",
            BirthDate = new DateTime(2019, 2, 20),
            Weight = 11.80m,
            Owner = owner2,
            CreatedAt = createdAt,
            IsActive = true
        };

        var pet4 = new Pet
        {
            Name = "Nube",
            PetType = PetType.Rabbit,
            Breed = "Mini Lop",
            BirthDate = new DateTime(2022, 11, 2),
            Weight = 2.10m,
            Owner = owner3,
            CreatedAt = createdAt,
            IsActive = true
        };

        var pet5 = new Pet
        {
            Name = "Piolin",
            PetType = PetType.Bird,
            Breed = "Canario",
            BirthDate = new DateTime(2023, 1, 15),
            Weight = 0.08m,
            Owner = owner3,
            CreatedAt = createdAt,
            IsActive = true
        };

        var veterinarian1 = new Veterinarian
        {
            FirstName = "Maria",
            LastName = "Fernandez",
            Specialty = "Medicina general",
            Phone = "3101112233",
            Email = "maria.fernandez@vetcare.com",
            CreatedAt = createdAt,
            IsActive = true
        };

        var veterinarian2 = new Veterinarian
        {
            FirstName = "Andres",
            LastName = "Lopez",
            Specialty = "Cirugia",
            Phone = "3112223344",
            Email = "andres.lopez@vetcare.com",
            CreatedAt = createdAt,
            IsActive = true
        };

        var veterinarian3 = new Veterinarian
        {
            FirstName = "Sofia",
            LastName = "Torres",
            Specialty = "Dermatologia",
            Phone = "3123334455",
            Email = "sofia.torres@vetcare.com",
            CreatedAt = createdAt,
            IsActive = true
        };

        var service1 = new Service
        {
            Name = "Consulta general",
            Description = "Revision basica de salud",
            Price = 60000m,
            CreatedAt = createdAt,
            IsActive = true
        };

        var service2 = new Service
        {
            Name = "Vacunacion",
            Description = "Aplicacion de vacuna segun plan medico",
            Price = 45000m,
            CreatedAt = createdAt,
            IsActive = true
        };

        var service3 = new Service
        {
            Name = "Desparasitacion",
            Description = "Tratamiento antiparasitario",
            Price = 35000m,
            CreatedAt = createdAt,
            IsActive = true
        };

        var service4 = new Service
        {
            Name = "Peluqueria",
            Description = "Bano y corte basico",
            Price = 50000m,
            CreatedAt = createdAt,
            IsActive = true
        };

        var service5 = new Service
        {
            Name = "Control dermatologico",
            Description = "Evaluacion de piel y pelaje",
            Price = 70000m,
            CreatedAt = createdAt,
            IsActive = true
        };

        var appointment1 = new Appointment
        {
            AppointmentDate = new DateTime(2026, 6, 10, 9, 0, 0),
            Reason = "Chequeo anual",
            Status = AppointmentStatus.Scheduled,
            Notes = "Traer carnet de vacunas",
            Pet = pet1,
            Veterinarian = veterinarian1,
            CreatedAt = createdAt,
            IsActive = true
        };

        var appointment2 = new Appointment
        {
            AppointmentDate = new DateTime(2026, 6, 11, 10, 30, 0),
            Reason = "Vacunacion pendiente",
            Status = AppointmentStatus.Scheduled,
            Notes = "Paciente tranquilo",
            Pet = pet2,
            Veterinarian = veterinarian1,
            CreatedAt = createdAt,
            IsActive = true
        };

        var appointment3 = new Appointment
        {
            AppointmentDate = new DateTime(2026, 6, 12, 14, 0, 0),
            Reason = "Revision de piel",
            Status = AppointmentStatus.Scheduled,
            Notes = "Presenta irritacion leve",
            Pet = pet3,
            Veterinarian = veterinarian3,
            CreatedAt = createdAt,
            IsActive = true
        };

        var appointment4 = new Appointment
        {
            AppointmentDate = new DateTime(2026, 6, 13, 16, 0, 0),
            Reason = "Control postoperatorio",
            Status = AppointmentStatus.Completed,
            Notes = "Evolucion favorable",
            Pet = pet4,
            Veterinarian = veterinarian2,
            CreatedAt = createdAt,
            IsActive = true
        };

        var medicalRecord1 = new MedicalRecord
        {
            RecordDate = new DateTime(2026, 5, 20),
            Diagnosis = "Buen estado general",
            Treatment = "Continuar alimentacion habitual",
            Observations = "Peso estable",
            Pet = pet1,
            CreatedAt = createdAt,
            IsActive = true
        };

        var medicalRecord2 = new MedicalRecord
        {
            RecordDate = new DateTime(2026, 5, 22),
            Diagnosis = "Parasitos intestinales",
            Treatment = "Desparasitante oral",
            Observations = "Control en 30 dias",
            Pet = pet2,
            CreatedAt = createdAt,
            IsActive = true
        };

        var medicalRecord3 = new MedicalRecord
        {
            RecordDate = new DateTime(2026, 5, 28),
            Diagnosis = "Dermatitis leve",
            Treatment = "Shampoo medicado",
            Observations = "Evitar humedad",
            Pet = pet3,
            CreatedAt = createdAt,
            IsActive = true
        };

        var appointmentServices = new List<AppointmentService>
        {
            new()
            {
                Appointment = appointment1,
                Service = service1,
                CreatedAt = createdAt,
                IsActive = true
            },
            new()
            {
                Appointment = appointment1,
                Service = service3,
                CreatedAt = createdAt,
                IsActive = true
            },
            new()
            {
                Appointment = appointment2,
                Service = service2,
                CreatedAt = createdAt,
                IsActive = true
            },
            new()
            {
                Appointment = appointment3,
                Service = service5,
                CreatedAt = createdAt,
                IsActive = true
            },
            new()
            {
                Appointment = appointment4,
                Service = service1,
                CreatedAt = createdAt,
                IsActive = true
            },
            new()
            {
                Appointment = appointment4,
                Service = service4,
                CreatedAt = createdAt,
                IsActive = true
            }
        };

        context.Owners.AddRange(owner1, owner2, owner3);
        context.Pets.AddRange(pet1, pet2, pet3, pet4, pet5);
        context.Veterinarians.AddRange(veterinarian1, veterinarian2, veterinarian3);
        context.Services.AddRange(service1, service2, service3, service4, service5);
        context.Appointments.AddRange(appointment1, appointment2, appointment3, appointment4);
        context.MedicalRecords.AddRange(medicalRecord1, medicalRecord2, medicalRecord3);
        context.AppointmentServices.AddRange(appointmentServices);

        context.SaveChanges();
    }
}
