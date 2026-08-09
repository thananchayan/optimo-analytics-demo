using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Data;
using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public sealed class PackageRepository(AppDbContext dbContext) : IPackageRepository
{
    public async Task<IReadOnlyList<Package>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Packages
            .AsNoTracking()
            .OrderBy(package => package.Name)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Package>> GetByEventIdAsync(
        int eventId,
        CancellationToken cancellationToken = default)
    {
        return await dbContext.Packages
            .AsNoTracking()
            .Where(package => package.EventId == eventId)
            .OrderBy(package => package.Price)
            .ToListAsync(cancellationToken);
    }

    public Task<Package?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return dbContext.Packages
            .AsNoTracking()
            .FirstOrDefaultAsync(package => package.Id == id, cancellationToken);
    }
}
