namespace OptimoAnalytics.Api.DTOs;

public sealed class CreateBookingRequestDto
{
    public int PackageId { get; init; }
    public int Quantity { get; init; }
}
