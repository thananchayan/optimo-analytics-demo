using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Venue> Venues => Set<Venue>();
    public DbSet<Facility> Facilities => Set<Facility>();
    public DbSet<Event> Events => Set<Event>();
    public DbSet<Package> Packages => Set<Package>();
    public DbSet<Booking> Bookings => Set<Booking>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Venue>()
            .HasMany(venue => venue.Facilities)
            .WithOne(facility => facility.Venue)
            .HasForeignKey(facility => facility.VenueId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Facility>()
            .HasMany(facility => facility.Events)
            .WithOne(eventItem => eventItem.Facility)
            .HasForeignKey(eventItem => eventItem.FacilityId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Event>()
            .HasMany(eventItem => eventItem.Packages)
            .WithOne(package => package.Event)
            .HasForeignKey(package => package.EventId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Package>()
            .HasMany(package => package.Bookings)
            .WithOne(booking => booking.Package)
            .HasForeignKey(booking => booking.PackageId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Package>()
            .Property(package => package.Price)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Booking>()
            .Property(booking => booking.TotalAmount)
            .HasPrecision(18, 2);
    }
}
