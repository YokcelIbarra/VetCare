using Microsoft.EntityFrameworkCore;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Context;

public class VetCareDbContext : DbContext
{
    public VetCareDbContext(DbContextOptions<VetCareDbContext> options)
        : base(options)
    {
    }

    public DbSet<Owner> Owners { get; set; }
    public DbSet<Pet> Pets { get; set; }
    public DbSet<Veterinarian> Veterinarians { get; set; }
    public DbSet<Appointment> Appointments { get; set; }
    public DbSet<MedicalRecord> MedicalRecords { get; set; }
    public DbSet<Service> Services { get; set; }
    public DbSet<AppointmentService> AppointmentServices { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Owner>()
            .HasMany(owner => owner.Pets)
            .WithOne(pet => pet.Owner)
            .HasForeignKey(pet => pet.OwnerId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Pet>()
            .HasMany(pet => pet.Appointments)
            .WithOne(appointment => appointment.Pet)
            .HasForeignKey(appointment => appointment.PetId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Veterinarian>()
            .HasMany(veterinarian => veterinarian.Appointments)
            .WithOne(appointment => appointment.Veterinarian)
            .HasForeignKey(appointment => appointment.VeterinarianId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Pet>()
            .HasMany(pet => pet.MedicalRecords)
            .WithOne(medicalRecord => medicalRecord.Pet)
            .HasForeignKey(medicalRecord => medicalRecord.PetId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<AppointmentService>()
            .HasKey(appointmentService => new
            {
                appointmentService.AppointmentId,
                appointmentService.ServiceId
            });

        modelBuilder.Entity<AppointmentService>()
            .HasOne(appointmentService => appointmentService.Appointment)
            .WithMany(appointment => appointment.AppointmentServices)
            .HasForeignKey(appointmentService => appointmentService.AppointmentId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<AppointmentService>()
            .HasOne(appointmentService => appointmentService.Service)
            .WithMany(service => service.AppointmentServices)
            .HasForeignKey(appointmentService => appointmentService.ServiceId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<Pet>()
            .Property(pet => pet.Weight)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Service>()
            .Property(service => service.Price)
            .HasPrecision(10, 2);
    }
}
