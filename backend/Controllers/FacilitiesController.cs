using Microsoft.AspNetCore.Mvc;
using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Services;

namespace OptimoAnalytics.Api.Controllers;

[ApiController]
[Route("api/facilities")]
public sealed class FacilitiesController(IFacilityService facilityService) : ControllerBase
{
    [HttpGet("{facilityId:int}")]
    [ProducesResponseType<FacilityResponseDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<FacilityResponseDto>> GetById(
        int facilityId,
        CancellationToken cancellationToken)
    {
        var facility = await facilityService.GetByIdAsync(facilityId, cancellationToken);
        return Ok(facility);
    }

    [HttpGet("{facilityId:int}/events")]
    [ProducesResponseType<IReadOnlyList<EventResponseDto>>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IReadOnlyList<EventResponseDto>>> GetEvents(
        int facilityId,
        CancellationToken cancellationToken)
    {
        var events = await facilityService.GetEventsAsync(facilityId, cancellationToken);
        return Ok(events);
    }
}
