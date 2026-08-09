using OptimoAnalytics.Api.DTOs;

namespace OptimoAnalytics.Api.Services;

public interface IVenueService
{
    Task<IReadOnlyList<VenueResponseDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<VenueResponseDto> GetByIdAsync(int venueId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<FacilityResponseDto>> GetFacilitiesAsync(
        int venueId,
        CancellationToken cancellationToken = default);
}
