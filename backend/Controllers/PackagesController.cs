using Microsoft.AspNetCore.Mvc;
using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Services;

namespace OptimoAnalytics.Api.Controllers;

[ApiController]
[Route("api/packages")]
public sealed class PackagesController(IPackageService packageService) : ControllerBase
{
    [HttpGet("{packageId:int}")]
    [ProducesResponseType<PackageResponseDto>(StatusCodes.Status200OK)]
    [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<PackageResponseDto>> GetById(
        int packageId,
        CancellationToken cancellationToken)
    {
        var package = await packageService.GetByIdAsync(packageId, cancellationToken);
        return Ok(package);
    }
}
