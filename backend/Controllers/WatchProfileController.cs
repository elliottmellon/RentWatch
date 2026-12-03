using Microsoft.AspNetCore.Mvc;
using Npgsql;
using RentWatch.Models;
using RentWatch.Repositories;

namespace RentWatch.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WatchProfileController : ControllerBase
{
    private static readonly HashSet<string> AllowedAreas = new(StringComparer.Ordinal)
{
    "Frederiksberg",
    "Nørrebro",
    "Østerbro",
    "Vesterbro",
    "Amager",
    "Indre By",
    "Valby",
    "Hellerup"
};

[HttpPost]
public async Task<IActionResult> CreateWatchProfile(
    [FromBody] CreateWatchProfileRequest request)
{
    request.Area = request.Area.Trim();

    if (!AllowedAreas.Contains(request.Area))
    {
        return BadRequest(new { message = "Select a supported area." });
    }

    try
    {
        await _repository.CreateWatchProfileAsync(request);
        return Ok();
    }
    catch (PostgresException ex) when (
        ex.SqlState == PostgresErrorCodes.ForeignKeyViolation)
    {
        return BadRequest(new { message = "The selected user or provider does not exist." });
    }
}

[HttpDelete("{id}")]
public async Task<IActionResult> DeleteWatchProfile([FromRoute] int id)
{
    bool deleted = await _repository.DeleteWatchProfileAsync(id);

    if (!deleted)
    {
        return NotFound();
    }

    return NoContent();
}

[HttpPut]
public async Task<IActionResult> UpdateWatchProfile(
    [FromBody] UpdateWatchProfileRequest request)
{
    request.Area = request.Area.Trim();

    if (!AllowedAreas.Contains(request.Area))
    {
        return BadRequest(new { message = "Select a supported area." });
    }

    try
    {
        bool updated = await _repository.UpdateWatchProfileAsync(request);

        if (!updated)
        {
            return NotFound();
        }

        return Ok();
    }
    catch (PostgresException ex) when (
        ex.SqlState == PostgresErrorCodes.ForeignKeyViolation)
    {
        return BadRequest(new { message = "The selected user or provider does not exist." });
    }
}

[HttpGet]
public async Task<IActionResult> GetWatchProfiles()
{
    List<WatchProfile> profiles = await _repository.GetWatchProfilesAsync();
    return Ok(profiles);
}

[HttpGet("{id}")]
public async Task<IActionResult> GetWatchProfileById([FromRoute] int id)
{
    WatchProfile? profile = await _repository.GetWatchProfileByIdAsync(id);

    if (profile is null)
    {
        return NotFound();
    }

    return Ok(profile);
}
    private readonly WatchProfileRepository _repository;

    public WatchProfileController(WatchProfileRepository repository)
    {
        _repository = repository;
    }

    [HttpGet("user/{userId}")]
    public async Task<ActionResult<List<WatchProfile>>> GetWatchProfilesByUser(
        [FromRoute] int userId)
    {
        var profiles = await _repository.GetWatchProfilesByUserAsync(userId);
        return Ok(profiles);
    }
}