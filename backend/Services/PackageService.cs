using OptimoAnalytics.Api.DTOs;
using OptimoAnalytics.Api.Exceptions;
using OptimoAnalytics.Api.Repositories;

namespace OptimoAnalytics.Api.Services;

public sealed class PackageService(IPackageRepository packageRepository) : IPackageService
{
    public async Task<PackageResponseDto> GetByIdAsync(
        int packageId,
        CancellationToken cancellationToken = default)
    {
        var package = await packageRepository.GetByIdAsync(packageId, cancellationToken)
            ?? throw new ApiNotFoundException($"Package with ID {packageId} was not found.");

        return package.ToDto();
    }
}
