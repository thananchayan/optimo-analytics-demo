using Microsoft.AspNetCore.Mvc;
using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Services;

namespace OptimoAnalytics.Api.Controllers;

[ApiController]
[Route("api/events")]
public sealed class EventsController(IEventService eventService) : ControllerBase
{
    [HttpGet("{eventId:int}")]
    [ProducesResponseType<EventResponseDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<EventResponseDto>> GetById(
        int eventId,
        CancellationToken cancellationToken)
    {
        var eventItem = await eventService.GetByIdAsync(eventId, cancellationToken);
        return Ok(eventItem);
    }

    [HttpGet("{eventId:int}/packages")]
    [ProducesResponseType<IReadOnlyList<PackageResponseDto>>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IReadOnlyList<PackageResponseDto>>> GetPackages(
        int eventId,
        CancellationToken cancellationToken)
    {
        var packages = await eventService.GetPackagesAsync(eventId, cancellationToken);
        return Ok(packages);
    }
}
