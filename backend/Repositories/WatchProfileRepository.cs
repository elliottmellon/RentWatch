using Npgsql;
using NpgsqlTypes;
using RentWatch.Models;

namespace RentWatch.Repositories;

public class WatchProfileRepository
{
    private readonly string _connectionString;

    public WatchProfileRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("RentWatchDb")
            ?? throw new InvalidOperationException(
                "The RentWatchDb connection string is missing.");
    }

    public async Task<List<WatchProfile>> GetWatchProfilesByUserAsync(int userId)
    {
        var profiles = new List<WatchProfile>();

        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = """
            SELECT wp.id, wp.user_id, wp.provider_id, p.name AS provider_name,
                   wp.area, wp.max_rent, wp.min_rooms
            FROM watch_profile wp
            JOIN provider p ON p.id = wp.provider_id
            WHERE wp.user_id = @userId
            ORDER BY wp.id;
            """;

        await using var command = new NpgsqlCommand(sql, connection);
        command.Parameters.Add("userId", NpgsqlDbType.Integer).Value = userId;

        await using var reader = await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            profiles.Add(new WatchProfile(
                reader.GetInt32(0),
                reader.GetInt32(1),
                reader.GetInt32(2),
                reader.GetString(3),
                reader.GetString(4),
                reader.GetInt32(5),
                reader.GetInt32(6)));
        }

        return profiles;
    }

    public async Task<List<WatchProfile>> GetWatchProfilesAsync()
    {
        var profiles = new List<WatchProfile>();

        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = """
            SELECT wp.id, wp.user_id, wp.provider_id, p.name AS provider_name,
                   wp.area, wp.max_rent, wp.min_rooms
            FROM watch_profile wp
            JOIN provider p ON p.id = wp.provider_id
            ORDER BY wp.id;
            """;

        await using var command = new NpgsqlCommand(sql, connection);

        await using var reader = await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            profiles.Add(new WatchProfile(
                reader.GetInt32(0),
                reader.GetInt32(1),
                reader.GetInt32(2),
                reader.GetString(3),
                reader.GetString(4),
                reader.GetInt32(5),
                reader.GetInt32(6)));
        }

        return profiles;
    }

    public async Task<WatchProfile?> GetWatchProfileByIdAsync(int id)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = """
        SELECT wp.id, wp.user_id, wp.provider_id, p.name AS provider_name,
               wp.area, wp.max_rent, wp.min_rooms
        FROM watch_profile wp
        JOIN provider p ON p.id = wp.provider_id
        WHERE wp.id = @id;
        """;

    await using var command = new NpgsqlCommand(sql, connection);
    command.Parameters.Add("id", NpgsqlDbType.Integer).Value = id;

    await using var reader = await command.ExecuteReaderAsync();

    if (!await reader.ReadAsync())
    {
        return null;
    }

    return new WatchProfile(
        reader.GetInt32(0),
        reader.GetInt32(1),
        reader.GetInt32(2),
        reader.GetString(3),
        reader.GetString(4),
        reader.GetInt32(5),
        reader.GetInt32(6));
}

    public async Task CreateWatchProfileAsync(CreateWatchProfileRequest request)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = """
        INSERT INTO watch_profile (user_id, provider_id, area, max_rent, min_rooms)
        VALUES (@userId, @providerId, @area, @maxRent, @minRooms);
        """;

    await using var command = new NpgsqlCommand(sql, connection);

    command.Parameters.Add("userId", NpgsqlDbType.Integer).Value = request.UserId;
    command.Parameters.Add("providerId", NpgsqlDbType.Integer).Value = request.ProviderId;
    command.Parameters.Add("area", NpgsqlDbType.Text).Value = request.Area;
    command.Parameters.Add("maxRent", NpgsqlDbType.Integer).Value = request.MaxRent;
    command.Parameters.Add("minRooms", NpgsqlDbType.Integer).Value = request.MinRooms;

    await command.ExecuteNonQueryAsync();
}

public async Task<bool> DeleteWatchProfileAsync(int id)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = "DELETE FROM watch_profile WHERE id = @id;";

    await using var command = new NpgsqlCommand(sql, connection);
    command.Parameters.Add("id", NpgsqlDbType.Integer).Value = id;

    int rowsDeleted = await command.ExecuteNonQueryAsync();
    return rowsDeleted > 0;
}

public async Task<bool> UpdateWatchProfileAsync(UpdateWatchProfileRequest request)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = """
        UPDATE watch_profile
        SET user_id = @userId,
            provider_id = @providerId,
            area = @area,
            max_rent = @maxRent,
            min_rooms = @minRooms
        WHERE id = @id;
        """;

    await using var command = new NpgsqlCommand(sql, connection);
    command.Parameters.Add("id", NpgsqlDbType.Integer).Value = request.Id;
    command.Parameters.Add("userId", NpgsqlDbType.Integer).Value = request.UserId;
    command.Parameters.Add("providerId", NpgsqlDbType.Integer).Value = request.ProviderId;
    command.Parameters.Add("area", NpgsqlDbType.Text).Value = request.Area;
    command.Parameters.Add("maxRent", NpgsqlDbType.Integer).Value = request.MaxRent;
    command.Parameters.Add("minRooms", NpgsqlDbType.Integer).Value = request.MinRooms;

    int rowsUpdated = await command.ExecuteNonQueryAsync();
    return rowsUpdated > 0;
}

}