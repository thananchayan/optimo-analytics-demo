using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public interface IFacilityRepository
{
    Task<IReadOnlyList<Facility>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Facility>> GetByVenueIdAsync(int venueId, CancellationToken cancellationToken = default);
    Task<Facility?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
}
