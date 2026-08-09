using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public interface IVenueRepository
{
    Task<IReadOnlyList<Venue>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Venue?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
}
