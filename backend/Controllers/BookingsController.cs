using Microsoft.AspNetCore.Mvc;
using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Services;

namespace OptimoAnalytics.Api.Controllers;

[ApiController]
[Route("api/bookings")]
public sealed class BookingsController(IBookingService bookingService) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType<BookingResponseDto>(StatusCodes.Status201Created)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<BookingResponseDto>> Create(
        [FromBody] CreateBookingRequestDto request,
        CancellationToken cancellationToken)
    {
        var booking = await bookingService.CreateAsync(request, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { bookingId = booking.Id }, booking);
    }

    [HttpGet("{bookingId:int}")]
    [ProducesResponseType<BookingResponseDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<BookingResponseDto>> GetById(
        int bookingId,
        CancellationToken cancellationToken)
    {
        var booking = await bookingService.GetByIdAsync(bookingId, cancellationToken);
        return Ok(booking);
    }

    [HttpPost("{bookingId:int}/pay")]
    [ProducesResponseType<BookingResponseDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<BookingResponseDto>> Pay(
        int bookingId,
        CancellationToken cancellationToken)
    {
        var booking = await bookingService.PayAsync(bookingId, cancellationToken);
        return Ok(booking);
    }
}
