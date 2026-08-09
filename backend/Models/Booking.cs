namespace OptimoAnalytics.Api.Models;

public class Booking
{
    public int Id { get; set; }
    public string BookingReference { get; set; } = string.Empty;
    public int PackageId { get; set; }
    public int Quantity { get; set; }
    public decimal TotalAmount { get; set; }
    public DateTime BookingDate { get; set; }
    public BookingStatus BookingStatus { get; set; }

    public Package Package { get; set; } = null!;
}
