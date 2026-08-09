using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Exceptions;
using OptimoAnalytics.Api.Repositories;

namespace OptimoAnalytics.Api.Services;

public sealed class FacilityService(
    IFacilityRepository facilityRepository,
    IEventRepository eventRepository) : IFacilityService
{
    public async Task<FacilityResponseDto> GetByIdAsync(
        int facilityId,
        CancellationToken cancellationToken = default)
    {
        var facility = await GetFacilityOrThrowAsync(facilityId, cancellationToken);
        return facility.ToDto();
    }

    public async Task<IReadOnlyList<EventResponseDto>> GetEventsAsync(
        int facilityId,
        CancellationToken cancellationToken = default)
    {
        await GetFacilityOrThrowAsync(facilityId, cancellationToken);
        var events = await eventRepository.GetByFacilityIdAsync(facilityId, cancellationToken);
        return events.Select(eventItem => eventItem.ToDto()).ToList();
    }

    private async Task<Models.Facility> GetFacilityOrThrowAsync(
        int facilityId,
        CancellationToken cancellationToken)
    {
        return await facilityRepository.GetByIdAsync(facilityId, cancellationToken)
            ?? throw new ApiNotFoundException($"Facility with ID {facilityId} was not found.");
    }
}
