using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Data;
using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public sealed class VenueRepository(AppDbContext dbContext) : IVenueRepository
{
    public async Task<IReadOnlyList<Venue>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Venues
            .AsNoTracking()
            .OrderBy(venue => venue.Name)
            .ToListAsync(cancellationToken);
    }

    public Task<Venue?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return dbContext.Venues
            .AsNoTracking()
            .FirstOrDefaultAsync(venue => venue.Id == id, cancellationToken);
    }
}
