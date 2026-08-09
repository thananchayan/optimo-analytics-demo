namespace OptimoAnalytics.Api.Models;

public class Facility
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int VenueId { get; set; }

    public Venue Venue { get; set; } = null!;
    public ICollection<Event> Events { get; set; } = [];
}
