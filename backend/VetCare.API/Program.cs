using Microsoft.EntityFrameworkCore;
using VetCare.Application.Mappings;
using VetCare.Application.Services.Interfaces;
using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Implementations;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.DataAccess.Seed;
using ApplicationAppointmentService = VetCare.Application.Services.Implementations.AppointmentService;
using ApplicationMedicalRecordService = VetCare.Application.Services.Implementations.MedicalRecordService;
using ApplicationOwnerService = VetCare.Application.Services.Implementations.OwnerService;
using ApplicationPetService = VetCare.Application.Services.Implementations.PetService;
using ApplicationServiceService = VetCare.Application.Services.Implementations.ServiceService;
using ApplicationVeterinarianService = VetCare.Application.Services.Implementations.VeterinarianService;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("Connection string 'DefaultConnection' was not found.");

builder.Services.AddDbContext<VetCareDbContext>(options =>
    options.UseSqlServer(connectionString));

builder.Services.AddScoped<IOwnerRepository, OwnerRepository>();
builder.Services.AddScoped<IPetRepository, PetRepository>();
builder.Services.AddScoped<IVeterinarianRepository, VeterinarianRepository>();
builder.Services.AddScoped<IAppointmentRepository, AppointmentRepository>();
builder.Services.AddScoped<IMedicalRecordRepository, MedicalRecordRepository>();
builder.Services.AddScoped<IServiceRepository, ServiceRepository>();

builder.Services.AddScoped<IOwnerService, ApplicationOwnerService>();
builder.Services.AddScoped<IPetService, ApplicationPetService>();
builder.Services.AddScoped<IVeterinarianService, ApplicationVeterinarianService>();
builder.Services.AddScoped<IAppointmentService, ApplicationAppointmentService>();
builder.Services.AddScoped<IMedicalRecordService, ApplicationMedicalRecordService>();
builder.Services.AddScoped<IServiceService, ApplicationServiceService>();

builder.Services.AddAutoMapper(configuration =>
{
    configuration.AddProfile<MappingProfile>();
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<VetCareDbContext>();
    DataSeeder.Seed(context);
}

app.UseHttpsRedirection();

app.UseCors("AngularPolicy");

app.MapControllers();

app.Run();
