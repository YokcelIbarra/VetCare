using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Interfaces;

public interface IPetRepository : IGenericRepository<Pet>
{
    Task<IEnumerable<Pet>> GetPetsByOwnerIdAsync(int ownerId);
}
