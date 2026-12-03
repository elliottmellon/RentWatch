using Npgsql;
using RentWatch.Models;

namespace RentWatch.Repositories;

public class ProviderRepository
{
    private readonly string _connectionString;

    public ProviderRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("RentWatchDb")
            ?? throw new InvalidOperationException(
                "The RentWatchDb connection string is missing.");
    }

    public async Task<List<Provider>> GetProvidersAsync()
    {
        var providers = new List<Provider>();

        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = "SELECT id, name, base_url FROM provider ORDER BY name";
        await using var command = new NpgsqlCommand(sql, connection);
        await using var reader = await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            providers.Add(new Provider(
                reader.GetInt32(0),
                reader.GetString(1),
                reader.GetString(2)));
        }

        return providers;
    }
}