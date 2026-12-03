using Npgsql;
using RentWatch.Models;

namespace RentWatch.Repositories;

public class AppUserRepository
{
    private readonly string _connectionString;

    public AppUserRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("RentWatchDb")
            ?? throw new InvalidOperationException(
                "The RentWatchDb connection string is missing.");
    }

    public async Task<List<AppUser>> GetAppUsersAsync()
    {
        var users = new List<AppUser>();

        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = "SELECT id, name, email FROM app_user ORDER BY name";
        await using var command = new NpgsqlCommand(sql, connection);
        await using var reader = await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            users.Add(new AppUser(
                reader.GetInt32(0),
                reader.GetString(1),
                reader.GetString(2)));
        }

        return users;
    }
}