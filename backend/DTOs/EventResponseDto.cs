namespace OptimoAnalytics.Api.DTOs;

public sealed class EventResponseDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public DateTime StartDateTime { get; init; }
    public DateTime EndDateTime { get; init; }
    public int FacilityId { get; init; }
    public int VenueId { get; init; }
}
