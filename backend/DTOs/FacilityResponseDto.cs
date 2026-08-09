namespace OptimoAnalytics.Api.DTOs;

public sealed class FacilityResponseDto
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public int VenueId { get; init; }
}
