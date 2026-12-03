using Microsoft.AspNetCore.Mvc;
using Npgsql;
using RentWatch.Models;
using RentWatch.Repositories;

namespace RentWatch.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ListingController : ControllerBase
{
    private readonly ListingRepository _repository;

    public ListingController(ListingRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<IActionResult> GetListings()
    {
        return Ok(await _repository.GetListingsAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetListingById([FromRoute] int id)
    {
        Listing? listing = await _repository.GetListingByIdAsync(id);

        if (listing is null)
        {
            return NotFound();
        }

        return Ok(listing);
    }

    private static readonly HashSet<string> AllowedAreas = new(StringComparer.Ordinal)
{
    "Frederiksberg", "Nørrebro", "Østerbro", "Vesterbro",
    "Amager", "Indre By", "Valby", "Hellerup"
};

[HttpPost]
public async Task<IActionResult> CreateListing([FromBody] SaveListingRequest request)
{
    request.Area = request.Area.Trim();

    if (!AllowedAreas.Contains(request.Area))
    {
        return BadRequest(new { message = "Select a supported area." });
    }

    try
    {
        await _repository.CreateListingAsync(request);
        return Ok();
    }
    catch (PostgresException ex) when (
        ex.SqlState == PostgresErrorCodes.ForeignKeyViolation)
    {
        return BadRequest(new { message = "The selected provider does not exist." });
    }
}

[HttpPut]
public async Task<IActionResult> UpdateListing([FromBody] UpdateListingRequest request)
{
    request.Area = request.Area.Trim();

    if (!AllowedAreas.Contains(request.Area))
    {
        return BadRequest(new { message = "Select a supported area." });
    }

    try
    {
        bool updated = await _repository.UpdateListingAsync(request);

        if (!updated)
        {
            return NotFound();
        }

        return Ok();
    }
    catch (PostgresException ex) when (
        ex.SqlState == PostgresErrorCodes.ForeignKeyViolation)
    {
        return BadRequest(new { message = "The selected provider does not exist." });
    }
}

[HttpDelete("{id}")]
public async Task<IActionResult> DeleteListing([FromRoute] int id)
{
    bool deleted = await _repository.DeleteListingAsync(id);

    if (!deleted)
    {
        return NotFound();
    }

    return NoContent();
}

}