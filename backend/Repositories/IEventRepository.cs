using EventModel = OptimoAnalytics.Api.Models.Event;

namespace OptimoAnalytics.Api.Repositories;

public interface IEventRepository
{
    Task<IReadOnlyList<EventModel>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<EventModel>> GetByFacilityIdAsync(int facilityId, CancellationToken cancellationToken = default);
    Task<EventModel?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
}
