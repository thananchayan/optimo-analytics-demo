using OptimoAnalytics.Api.DTOs;

namespace OptimoAnalytics.Api.Services;

public interface IPackageService
{
    Task<PackageResponseDto> GetByIdAsync(int packageId, CancellationToken cancellationToken = default);
}
