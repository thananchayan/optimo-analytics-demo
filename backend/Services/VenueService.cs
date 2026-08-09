using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Exceptions;
using OptimoAnalytics.Api.Repositories;

namespace OptimoAnalytics.Api.Services;

public sealed class VenueService(
    IVenueRepository venueRepository,
    IFacilityRepository facilityRepository) : IVenueService
{
    public async Task<IReadOnlyList<VenueResponseDto>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        var venues = await venueRepository.GetAllAsync(cancellationToken);
        return venues.Select(venue => venue.ToDto()).ToList();
    }

    public async Task<VenueResponseDto> GetByIdAsync(
        int venueId,
        CancellationToken cancellationToken = default)
    {
        var venue = await GetVenueOrThrowAsync(venueId, cancellationToken);
        return venue.ToDto();
    }

    public async Task<IReadOnlyList<FacilityResponseDto>> GetFacilitiesAsync(
        int venueId,
        CancellationToken cancellationToken = default)
    {
        await GetVenueOrThrowAsync(venueId, cancellationToken);
        var facilities = await facilityRepository.GetByVenueIdAsync(venueId, cancellationToken);
        return facilities.Select(facility => facility.ToDto()).ToList();
    }

    private async Task<Models.Venue> GetVenueOrThrowAsync(
        int venueId,
        CancellationToken cancellationToken)
    {
        return await venueRepository.GetByIdAsync(venueId, cancellationToken)
            ?? throw new ApiNotFoundException($"Venue with ID {venueId} was not found.");
    }
}
