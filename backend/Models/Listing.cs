namespace RentWatch.Models;

public record Listing(
    int Id,
    int ProviderId,
    string ProviderName,
    string Address,
    string Area,
    int Rent,
    int Rooms,
    int? SizeM2,
    string Status,
    string ExternalId,
    string? Url,
    DateTime PostedAt);