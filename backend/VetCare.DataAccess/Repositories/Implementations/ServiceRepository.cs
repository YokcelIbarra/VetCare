using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Implementations;

public class ServiceRepository : GenericRepository<Service>, IServiceRepository
{
    public ServiceRepository(VetCareDbContext context)
        : base(context)
    {
    }
}
