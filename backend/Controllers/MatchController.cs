using Microsoft.AspNetCore.Mvc;
using RentWatch.Models;
using RentWatch.Repositories;

namespace RentWatch.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MatchController : ControllerBase
{
    private readonly MatchRepository _repository;

    public MatchController(MatchRepository repository)
    {
        _repository = repository;
    }

    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetMatchesByUser([FromRoute] int userId)
    {
        List<Match> matches = await _repository.GetMatchesByUserAsync(userId);
        return Ok(matches);
    }
}