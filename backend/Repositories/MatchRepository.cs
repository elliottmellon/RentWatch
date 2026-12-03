using Npgsql;
using NpgsqlTypes;
using RentWatch.Models;

namespace RentWatch.Repositories;

public class MatchRepository
{
    private readonly string _connectionString;

    public MatchRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("RentWatchDb")
            ?? throw new InvalidOperationException("Database connection string is missing.");
    }

    public async Task<List<Match>> GetMatchesByUserAsync(int userId)
    {
        var matches = new List<Match>();

        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = """
            SELECT watch_profile_id, user_id, listing_id, address, area, rent, rooms, url
            FROM match_candidate
            WHERE user_id = @userId
            ORDER BY rent;
            """;

        await using var command = new NpgsqlCommand(sql, connection);
        command.Parameters.Add("userId", NpgsqlDbType.Integer).Value = userId;

        await using var reader = await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            matches.Add(new Match(
                reader.GetInt32(0),
                reader.GetInt32(1),
                reader.GetInt32(2),
                reader.GetString(3),
                reader.GetString(4),
                reader.GetInt32(5),
                reader.GetInt32(6),
                reader.IsDBNull(7) ? null : reader.GetString(7)));
        }

        return matches;
    }
}