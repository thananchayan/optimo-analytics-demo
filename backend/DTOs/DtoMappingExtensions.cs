using OptimoAnalytics.Api.Models;
using EventModel = OptimoAnalytics.Api.Models.Event;

namespace OptimoAnalytics.Api.DTOs;

public static class DtoMappingExtensions
{
    public static VenueResponseDto ToDto(this Venue venue) => new()
    {
        Id = venue.Id,
        Name = venue.Name,
        Description = venue.Description,
        Address = venue.Address
    };

    public static FacilityResponseDto ToDto(this Facility facility) => new()
    {
        Id = facility.Id,
        Name = facility.Name,
        Description = facility.Description,
        VenueId = facility.VenueId
    };

    public static EventResponseDto ToDto(this EventModel eventItem) => new()
    {
        Id = eventItem.Id,
        Name = eventItem.Name,
        Description = eventItem.Description,
        StartDateTime = eventItem.StartDateTime,
        EndDateTime = eventItem.EndDateTime,
        FacilityId = eventItem.FacilityId,
        VenueId = eventItem.Facility.VenueId
    };

    public static PackageResponseDto ToDto(this Package package) => new()
    {
        Id = package.Id,
        Name = package.Name,
        Description = package.Description,
        Price = package.Price,
        EventId = package.EventId
    };

    public static BookingResponseDto ToDto(this Booking booking) => new()
    {
        Id = booking.Id,
        BookingReference = booking.BookingReference,
        PackageId = booking.PackageId,
        PackageName = booking.Package.Name,
        UnitPrice = booking.Package.Price,
        Quantity = booking.Quantity,
        TotalAmount = booking.TotalAmount,
        BookingDate = booking.BookingDate,
        BookingStatus = booking.BookingStatus.ToString()
    };

    public static BookingResponseDto ToDto(this Booking booking, Package package) => new()
    {
        Id = booking.Id,
        BookingReference = booking.BookingReference,
        PackageId = booking.PackageId,
        PackageName = package.Name,
        UnitPrice = package.Price,
        Quantity = booking.Quantity,
        TotalAmount = booking.TotalAmount,
        BookingDate = booking.BookingDate,
        BookingStatus = booking.BookingStatus.ToString()
    };
}
