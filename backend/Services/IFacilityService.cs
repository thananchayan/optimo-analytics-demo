using OptimoAnalytics.Api.DTOs;

namespace OptimoAnalytics.Api.Services;

public interface IFacilityService
{
    Task<FacilityResponseDto> GetByIdAsync(int facilityId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<EventResponseDto>> GetEventsAsync(
        int facilityId,
        CancellationToken cancellationToken = default);
}
