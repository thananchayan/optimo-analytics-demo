namespace OptimoAnalytics.Api.Models;

public class Event
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime StartDateTime { get; set; }
    public DateTime EndDateTime { get; set; }
    public int FacilityId { get; set; }

    public Facility Facility { get; set; } = null!;
    public ICollection<Package> Packages { get; set; } = [];
}
