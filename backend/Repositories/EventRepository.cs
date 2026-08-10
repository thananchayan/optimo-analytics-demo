using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Data;
using EventModel = OptimoAnalytics.Api.Models.Event;

namespace OptimoAnalytics.Api.Repositories;

public sealed class EventRepository(AppDbContext dbContext) : IEventRepository
{
    public async Task<IReadOnlyList<EventModel>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await dbContext.Events
            .AsNoTracking()
            .Include(eventItem => eventItem.Facility)
            .OrderBy(eventItem => eventItem.StartDateTime)
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<EventModel>> GetByFacilityIdAsync(
        int facilityId,
        CancellationToken cancellationToken = default)
    {
        return await dbContext.Events
            .AsNoTracking()
            .Include(eventItem => eventItem.Facility)
            .Where(eventItem => eventItem.FacilityId == facilityId)
            .OrderBy(eventItem => eventItem.StartDateTime)
            .ToListAsync(cancellationToken);
    }

    public Task<EventModel?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return dbContext.Events
            .AsNoTracking()
            .Include(eventItem => eventItem.Facility)
            .FirstOrDefaultAsync(eventItem => eventItem.Id == id, cancellationToken);
    }
}
