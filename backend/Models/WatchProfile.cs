namespace RentWatch.Models;

public record WatchProfile(
    int Id,
    int UserId,
    int ProviderId,
    string ProviderName,
    string Area,
    int MaxRent,
    int MinRooms);