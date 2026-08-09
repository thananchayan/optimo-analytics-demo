using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Exceptions;
using OptimoAnalytics.Api.Models;
using OptimoAnalytics.Api.Repositories;

namespace OptimoAnalytics.Api.Services;

public sealed class BookingService(
    IBookingRepository bookingRepository,
    IPackageRepository packageRepository) : IBookingService
{
    public async Task<BookingResponseDto> CreateAsync(
        CreateBookingRequestDto request,
        CancellationToken cancellationToken = default)
    {
        if (request.Quantity <= 0)
        {
            throw new ApiValidationException("Quantity must be greater than zero.");
        }

        var package = await packageRepository.GetByIdAsync(request.PackageId, cancellationToken)
            ?? throw new ApiNotFoundException($"Package with ID {request.PackageId} was not found.");

        var booking = new Booking
        {
            BookingReference = GenerateBookingReference(),
            PackageId = package.Id,
            Quantity = request.Quantity,
            TotalAmount = package.Price * request.Quantity,
            BookingDate = DateTime.UtcNow,
            BookingStatus = BookingStatus.Pending
        };

        await bookingRepository.AddAsync(booking, cancellationToken);
        return booking.ToDto(package);
    }

    public async Task<BookingResponseDto> GetByIdAsync(
        int bookingId,
        CancellationToken cancellationToken = default)
    {
        var booking = await bookingRepository.GetByIdAsync(bookingId, cancellationToken)
            ?? throw new ApiNotFoundException($"Booking with ID {bookingId} was not found.");

        return booking.ToDto();
    }

    public async Task<BookingResponseDto> PayAsync(
        int bookingId,
        CancellationToken cancellationToken = default)
    {
        var booking = await bookingRepository.GetByIdForUpdateAsync(bookingId, cancellationToken)
            ?? throw new ApiNotFoundException($"Booking with ID {bookingId} was not found.");

        if (booking.BookingStatus == BookingStatus.Paid)
        {
            throw new ApiConflictException("This booking has already been paid.");
        }

        if (booking.BookingStatus != BookingStatus.Pending)
        {
            throw new ApiConflictException("Only pending bookings can be paid.");
        }

        booking.BookingStatus = BookingStatus.Paid;
        await bookingRepository.SaveChangesAsync(cancellationToken);

        return booking.ToDto();
    }

    private static string GenerateBookingReference()
    {
        var uniquePart = Guid.NewGuid().ToString("N")[..8].ToUpperInvariant();
        return $"OPT-{DateTime.UtcNow:yyyyMMdd}-{uniquePart}";
    }
}
