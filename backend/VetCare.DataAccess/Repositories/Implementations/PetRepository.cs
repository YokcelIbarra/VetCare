using Microsoft.EntityFrameworkCore;
using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.DataAccess.Repositories.Implementations;

public class PetRepository : GenericRepository<Pet>, IPetRepository
{
    public PetRepository(VetCareDbContext context)
        : base(context)
    {
    }

    public override async Task<IEnumerable<Pet>> GetAllAsync()
    {
        return await DbSet
            .Include(pet => pet.Owner)
            .Where(pet => pet.IsActive)
            .ToListAsync();
    }

    public override async Task<Pet?> GetByIdAsync(int id)
    {
        return await DbSet
            .Include(pet => pet.Owner)
            .FirstOrDefaultAsync(pet => pet.Id == id && pet.IsActive);
    }

    public async Task<IEnumerable<Pet>> GetPetsByOwnerIdAsync(int ownerId)
    {
        return await DbSet
            .Include(pet => pet.Owner)
            .Where(pet => pet.OwnerId == ownerId && pet.IsActive)
            .ToListAsync();
    }
}
