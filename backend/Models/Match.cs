namespace RentWatch.Models;

public record Match(
    int WatchProfileId,
    int UserId,
    int ListingId,
    string Address,
    string Area,
    int Rent,
    int Rooms,
    string? Url);