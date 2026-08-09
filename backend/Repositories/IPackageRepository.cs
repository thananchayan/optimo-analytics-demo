using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public interface IPackageRepository
{
    Task<IReadOnlyList<Package>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Package>> GetByEventIdAsync(int eventId, CancellationToken cancellationToken = default);
    Task<Package?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
}
