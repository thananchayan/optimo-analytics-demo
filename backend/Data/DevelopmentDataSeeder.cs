using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Data;

public sealed class DevelopmentDataSeeder(
    AppDbContext dbContext,
    ILogger<DevelopmentDataSeeder> logger)
{
    public async Task SeedAsync(CancellationToken cancellationToken = default)
    {
        var sampleVenueExists = await dbContext.Venues.AnyAsync(
            venue => venue.Name == "Grand Hall" || venue.Name == "City Arena",
            cancellationToken);

        if (sampleVenueExists)
        {
            logger.LogInformation("Development seed data already exists; seeding was skipped.");
            return;
        }

        var grandHall = new Venue
        {
            Name = "Grand Hall",
            Description = "A central venue for conferences, exhibitions, and private celebrations.",
            Address = "125 Lakeview Avenue, Colombo 03",
            Facilities =
            [
                new Facility
                {
                    Name = "Conference Hall",
                    Description = "A modern auditorium with presentation facilities and flexible seating.",
                    Events =
                    [
                        new Event
                        {
                            Name = "Tech Conference 2026",
                            Description = "A full-day technology conference featuring industry speakers and product demonstrations.",
                            StartDateTime = new DateTime(2026, 10, 15, 9, 0, 0),
                            EndDateTime = new DateTime(2026, 10, 15, 18, 0, 0),
                            Packages =
                            [
                                new Package
                                {
                                    Name = "Standard Package",
                                    Description = "Conference admission, session access, and refreshments.",
                                    Price = 50m
                                },
                                new Package
                                {
                                    Name = "Premium Package",
                                    Description = "Standard access plus reserved seating, lunch, and a speaker networking session.",
                                    Price = 100m
                                }
                            ]
                        },
                        new Event
                        {
                            Name = "Startup Meetup",
                            Description = "An evening meetup for founders, investors, and startup professionals.",
                            StartDateTime = new DateTime(2026, 9, 5, 17, 30, 0),
                            EndDateTime = new DateTime(2026, 9, 5, 21, 0, 0),
                            Packages =
                            [
                                new Package
                                {
                                    Name = "General Admission",
                                    Description = "Meetup entry and access to the founder panel.",
                                    Price = 20m
                                },
                                new Package
                                {
                                    Name = "Networking Plus",
                                    Description = "General admission plus the hosted networking reception.",
                                    Price = 40m
                                }
                            ]
                        }
                    ]
                },
                new Facility
                {
                    Name = "Wedding Hall",
                    Description = "An elegant banquet hall designed for weddings and formal celebrations.",
                    Events =
                    [
                        new Event
                        {
                            Name = "Wedding Expo",
                            Description = "A showcase of wedding planners, decorators, photographers, and caterers.",
                            StartDateTime = new DateTime(2026, 11, 21, 10, 0, 0),
                            EndDateTime = new DateTime(2026, 11, 22, 18, 0, 0),
                            Packages =
                            [
                                new Package
                                {
                                    Name = "Visitor Pass",
                                    Description = "Single-day expo admission with access to all vendor areas.",
                                    Price = 25m
                                },
                                new Package
                                {
                                    Name = "VIP Couple Pass",
                                    Description = "Two-day admission for two people, priority sessions, and a consultation lounge.",
                                    Price = 75m
                                }
                            ]
                        }
                    ]
                }
            ]
        };

        var cityArena = new Venue
        {
            Name = "City Arena",
            Description = "A multi-purpose sports and entertainment venue for indoor and outdoor events.",
            Address = "48 Stadium Road, Colombo 07",
            Facilities =
            [
                new Facility
                {
                    Name = "Indoor Court",
                    Description = "A climate-controlled indoor court with tiered spectator seating.",
                    Events =
                    [
                        new Event
                        {
                            Name = "Basketball Championship",
                            Description = "A regional basketball championship featuring leading club teams.",
                            StartDateTime = new DateTime(2026, 12, 12, 14, 0, 0),
                            EndDateTime = new DateTime(2026, 12, 12, 20, 0, 0),
                            Packages =
                            [
                                new Package
                                {
                                    Name = "General Admission",
                                    Description = "Standard spectator seating for the championship games.",
                                    Price = 30m
                                },
                                new Package
                                {
                                    Name = "Courtside Package",
                                    Description = "Courtside seating with access to the hospitality area.",
                                    Price = 80m
                                }
                            ]
                        }
                    ]
                },
                new Facility
                {
                    Name = "Outdoor Ground",
                    Description = "A large open-air ground suitable for concerts, festivals, and field events.",
                    Events =
                    [
                        new Event
                        {
                            Name = "Music Festival",
                            Description = "An open-air festival with local and international live music acts.",
                            StartDateTime = new DateTime(2026, 12, 30, 15, 0, 0),
                            EndDateTime = new DateTime(2026, 12, 31, 23, 30, 0),
                            Packages =
                            [
                                new Package
                                {
                                    Name = "Day Pass",
                                    Description = "General festival admission for one selected day.",
                                    Price = 60m
                                },
                                new Package
                                {
                                    Name = "Festival VIP Package",
                                    Description = "Two-day admission with a dedicated viewing area and hospitality access.",
                                    Price = 150m
                                }
                            ]
                        }
                    ]
                }
            ]
        };

        dbContext.Venues.AddRange(grandHall, cityArena);
        await dbContext.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Development seed data was added successfully.");
    }
}
