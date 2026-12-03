using System.ComponentModel.DataAnnotations;

namespace RentWatch.Models;

public class SaveListingRequest
{
    [Range(1, int.MaxValue)]
    public int ProviderId { get; set; }

    [Required]
    public string Address { get; set; } = string.Empty;

    [Required]
    public string Area { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int Rent { get; set; }

    [Range(1, 6)]
    public int Rooms { get; set; }

    [Range(1, int.MaxValue)]
    public int? SizeM2 { get; set; }

    [Required]
    [RegularExpression("^(available|reserved|rented)$")]
    public string Status { get; set; } = string.Empty;

    public string? Url { get; set; }
}

public class UpdateListingRequest : SaveListingRequest
{
    [Range(1, int.MaxValue)]
    public int Id { get; set; }
}