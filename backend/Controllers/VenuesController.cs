using Microsoft.AspNetCore.Mvc;
using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Services;

namespace OptimoAnalytics.Api.Controllers;

[ApiController]
[Route("api/venues")]
public sealed class VenuesController(IVenueService venueService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<VenueResponseDto>>(StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<VenueResponseDto>>> GetAll(
        CancellationToken cancellationToken)
    {
        var venues = await venueService.GetAllAsync(cancellationToken);
        return Ok(venues);
    }

    [HttpGet("{venueId:int}")]
    [ProducesResponseType<VenueResponseDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<VenueResponseDto>> GetById(
        int venueId,
        CancellationToken cancellationToken)
    {
        var venue = await venueService.GetByIdAsync(venueId, cancellationToken);
        return Ok(venue);
    }

    [HttpGet("{venueId:int}/facilities")]
    [ProducesResponseType<IReadOnlyList<FacilityResponseDto>>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IReadOnlyList<FacilityResponseDto>>> GetFacilities(
        int venueId,
        CancellationToken cancellationToken)
    {
        var facilities = await venueService.GetFacilitiesAsync(venueId, cancellationToken);
        return Ok(facilities);
    }
}
