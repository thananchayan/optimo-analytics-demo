using OptimoAnalytics.Api.DTOs;

namespace OptimoAnalytics.Api.Services;

public interface IEventService
{
    Task<EventResponseDto> GetByIdAsync(int eventId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<PackageResponseDto>> GetPackagesAsync(
        int eventId,
        CancellationToken cancellationToken = default);
}
