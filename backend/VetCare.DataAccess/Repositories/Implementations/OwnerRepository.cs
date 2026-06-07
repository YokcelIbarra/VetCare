using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Implementations;

public class OwnerRepository : GenericRepository<Owner>, IOwnerRepository
{
    public OwnerRepository(VetCareDbContext context)
        : base(context)
    {
    }
}
