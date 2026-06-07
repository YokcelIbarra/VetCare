using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Implementations;

public class VeterinarianRepository : GenericRepository<Veterinarian>, IVeterinarianRepository
{
    public VeterinarianRepository(VetCareDbContext context)
        : base(context)
    {
    }
}
