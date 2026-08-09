using Microsoft.EntityFrameworkCore;
using OptimoAnalytics.Api.Data;
using OptimoAnalytics.Api.Models;

namespace OptimoAnalytics.Api.Repositories;

public sealed class BookingRepository(AppDbContext dbContext) : IBookingRepository
{
    public Task<Booking?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return dbContext.Bookings
            .AsNoTracking()
            .Include(booking => booking.Package)
            .FirstOrDefaultAsync(booking => booking.Id == id, cancellationToken);
    }

    public Task<Booking?> GetByIdForUpdateAsync(int id, CancellationToken cancellationToken = default)
    {
        return dbContext.Bookings
            .Include(booking => booking.Package)
            .FirstOrDefaultAsync(booking => booking.Id == id, cancellationToken);
    }

    public async Task AddAsync(Booking booking, CancellationToken cancellationToken = default)
    {
        await dbContext.Bookings.AddAsync(booking, cancellationToken);
        await dbContext.SaveChangesAsync(cancellationToken);
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
