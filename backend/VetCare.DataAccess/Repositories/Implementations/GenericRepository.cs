using Microsoft.EntityFrameworkCore;
using VetCare.DataAccess.Context;
using VetCare.DataAccess.Repositories.Interfaces;
using VetCare.Domain.Common;

namespace VetCare.DataAccess.Repositories.Implementations;

public class GenericRepository<T> : IGenericRepository<T>
    where T : BaseEntity
{
    protected readonly VetCareDbContext Context;
    protected readonly DbSet<T> DbSet;

    public GenericRepository(VetCareDbContext context)
    {
        Context = context;
        DbSet = context.Set<T>();
    }

    public virtual async Task<IEnumerable<T>> GetAllAsync()
    {
        return await DbSet
            .Where(entity => entity.IsActive)
            .ToListAsync();
    }

    public virtual async Task<T?> GetByIdAsync(int id)
    {
        return await DbSet
            .FirstOrDefaultAsync(entity => entity.Id == id && entity.IsActive);
    }

    public virtual async Task<T> AddAsync(T entity)
    {
        entity.CreatedAt = DateTime.UtcNow;
        entity.IsActive = true;

        await DbSet.AddAsync(entity);
        await Context.SaveChangesAsync();

        return entity;
    }

    public virtual async Task UpdateAsync(T entity)
    {
        entity.UpdatedAt = DateTime.UtcNow;

        DbSet.Update(entity);
        await Context.SaveChangesAsync();
    }

    public virtual async Task DeleteAsync(int id)
    {
        var entity = await GetByIdAsync(id);

        if (entity is null)
        {
            return;
        }

        entity.IsActive = false;
        entity.UpdatedAt = DateTime.UtcNow;

        DbSet.Update(entity);
        await Context.SaveChangesAsync();
    }

    public virtual async Task<bool> ExistsAsync(int id)
    {
        return await DbSet
            .AnyAsync(entity => entity.Id == id && entity.IsActive);
    }
}
