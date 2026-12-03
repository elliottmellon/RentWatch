using System.ComponentModel.DataAnnotations;

namespace RentWatch.Models;

public class UpdateWatchProfileRequest
{
    [Range(1, int.MaxValue)]
    public int Id { get; set; }

    [Range(1, int.MaxValue)]
    public int UserId { get; set; }

    [Range(1, int.MaxValue)]
    public int ProviderId { get; set; }

    [Required]
    public string Area { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int MaxRent { get; set; }

    [Range(1, 6)]
    public int MinRooms { get; set; }
}