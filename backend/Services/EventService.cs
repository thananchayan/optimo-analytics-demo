using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Exceptions;
using OptimoAnalytics.Api.Repositories;
using EventModel = OptimoAnalytics.Api.Models.Event;

namespace OptimoAnalytics.Api.Services;

public sealed class EventService(
    IEventRepository eventRepository,
    IPackageRepository packageRepository) : IEventService
{
    public async Task<EventResponseDto> GetByIdAsync(
        int eventId,
        CancellationToken cancellationToken = default)
    {
        var eventItem = await GetEventOrThrowAsync(eventId, cancellationToken);
        return eventItem.ToDto();
    }

    public async Task<IReadOnlyList<PackageResponseDto>> GetPackagesAsync(
        int eventId,
        CancellationToken cancellationToken = default)
    {
        await GetEventOrThrowAsync(eventId, cancellationToken);
        var packages = await packageRepository.GetByEventIdAsync(eventId, cancellationToken);
        return packages.Select(package => package.ToDto()).ToList();
    }

    private async Task<EventModel> GetEventOrThrowAsync(
        int eventId,
        CancellationToken cancellationToken)
    {
        return await eventRepository.GetByIdAsync(eventId, cancellationToken)
            ?? throw new ApiNotFoundException($"Event with ID {eventId} was not found.");
    }
}
