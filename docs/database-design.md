# Database Design

## Entity hierarchy

```text
Venue
+-- Facility
    +-- Event
        +-- Package
            +-- Booking
```

Each level has a one-to-many relationship with the level beneath it. A parent can have many children, while each child belongs to exactly one parent.

## Entities and primary keys

Every entity uses an integer `Id` property as its primary key. Entity Framework Core recognizes these keys through its standard naming convention.

| Entity | Primary key | Other fields |
| --- | --- | --- |
| Venue | `Id` | `Name`, `Description`, `Address` |
| Facility | `Id` | `Name`, `Description`, `VenueId` |
| Event | `Id` | `Name`, `Description`, `StartDateTime`, `EndDateTime`, `FacilityId` |
| Package | `Id` | `Name`, `Description`, `Price`, `EventId` |
| Booking | `Id` | `BookingReference`, `PackageId`, `Quantity`, `TotalAmount`, `BookingDate`, `BookingStatus` |

`Price` and `TotalAmount` use SQL precision `(18, 2)`. `BookingStatus` is a C# enum with `Pending`, `Paid`, and `Cancelled` values. EF Core stores enum values as integers by convention.

## Foreign keys

| Child entity | Foreign key | References |
| --- | --- | --- |
| Facility | `VenueId` | `Venue.Id` |
| Event | `FacilityId` | `Facility.Id` |
| Package | `EventId` | `Event.Id` |
| Booking | `PackageId` | `Package.Id` |

The foreign-key properties are non-nullable integers, so every child is required to have a parent.

## One-to-many relationships

- One `Venue` has many `Facilities`; each `Facility` belongs to one `Venue`.
- One `Facility` has many `Events`; each `Event` belongs to one `Facility`.
- One `Event` has many `Packages`; each `Package` belongs to one `Event`.
- One `Package` has many `Bookings`; each `Booking` belongs to one `Package`.

The relationships are configured explicitly in `AppDbContext`. Cascade delete is configured along the hierarchy, meaning that when a parent is eventually deleted from the database, its dependent records are also deleted.

## Current database state

The `InitialCreate` migration has been generated and applied to the local SQL Server development database named `OptimoAnalyticsDemo`. SQL Server catalog queries verified the five application tables, all four foreign-key constraints, and the EF Core migration-history entry.

The shared connection string in `appsettings.json` remains a placeholder. The local SQL Server connection is kept in `appsettings.Development.json` and uses Windows integrated authentication without a stored username or password.

Development startup also adds an idempotent sample hierarchy containing two venues, four facilities, five events, and ten packages. The seeder checks for its sample venue names first, so it does not insert the dataset repeatedly.
