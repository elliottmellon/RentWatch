using Microsoft.AspNetCore.Mvc;
using RentWatch.Models;
using RentWatch.Repositories;

namespace RentWatch.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AppUserController : ControllerBase
{
    private readonly AppUserRepository _repository;

    public AppUserController(AppUserRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<ActionResult<List<AppUser>>> GetAppUsers()
    {
        var users = await _repository.GetAppUsersAsync();
        return Ok(users);
    }
}