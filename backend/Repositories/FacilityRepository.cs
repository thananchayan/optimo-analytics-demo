using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Data;
using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public sealed class FacilityRepository(AppDbContext dbContext) : IFacilityRepository
{
    public async Task<IReadOnlyList<Facility>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Facilities
            .AsNoTracking()
            .OrderBy(facility => facility.Name)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Facility>> GetByVenueIdAsync(
        int venueId,
        CancellationToken cancellationToken = default)
    {
        return await dbContext.Facilities
            .AsNoTracking()
            .Where(facility => facility.VenueId == venueId)
            .OrderBy(facility => facility.Name)
            .ToListAsync(cancellationToken);
    }

    public Task<Facility?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return dbContext.Facilities
            .AsNoTracking()
            .FirstOrDefaultAsync(facility => facility.Id == id, cancellationToken);
    }
}
