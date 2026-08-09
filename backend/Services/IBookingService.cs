using OptimoAnalytics.Api.DTOs;

namespace OptimoAnalytics.Api.Services;

public interface IBookingService
{
    Task<BookingResponseDto> CreateAsync(
        CreateBookingRequestDto request,
        CancellationToken cancellationToken = default);
    Task<BookingResponseDto> GetByIdAsync(int bookingId, CancellationToken cancellationToken = default);
    Task<BookingResponseDto> PayAsync(int bookingId, CancellationToken cancellationToken = default);
}
