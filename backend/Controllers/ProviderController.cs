using Microsoft.AspNetCore.Mvc;
using RentWatch.Models;
using RentWatch.Repositories;

namespace RentWatch.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProviderController : ControllerBase
{
    private readonly ProviderRepository _repository;

    public ProviderController(ProviderRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<ActionResult<List<Provider>>> GetProviders()
    {
        var providers = await _repository.GetProvidersAsync();
        return Ok(providers);
    }
}