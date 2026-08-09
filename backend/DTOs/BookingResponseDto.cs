namespace OptimoAnalytics.Api.DTOs;

public sealed class BookingResponseDto
{
    public int Id { get; init; }
    public string BookingReference { get; init; } = string.Empty;
    public int PackageId { get; init; }
    public string PackageName { get; init; } = string.Empty;
    public decimal UnitPrice { get; init; }
    public int Quantity { get; init; }
    public decimal TotalAmount { get; init; }
    public DateTime BookingDate { get; init; }
    public string BookingStatus { get; init; } = string.Empty;
}
