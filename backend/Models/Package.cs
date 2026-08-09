namespace OptimoAnalytics.Api.Models;

public class Package
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int EventId { get; set; }

    public Event Event { get; set; } = null!;
    public ICollection<Booking> Bookings { get; set; } = [];
}
