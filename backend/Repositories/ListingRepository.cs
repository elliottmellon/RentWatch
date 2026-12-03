using Npgsql;
using NpgsqlTypes;
using RentWatch.Models;

namespace RentWatch.Repositories;

public class ListingRepository
{
    private readonly string _connectionString;

    private const string ListingSelect = """
        SELECT l.id, l.provider_id, p.name AS provider_name, l.address, l.area,
               l.rent, l.rooms, l.size_m2, l.status, l.external_id, l.url, l.posted_at
        FROM listing l
        JOIN provider p ON p.id = l.provider_id
        """;

    public ListingRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("RentWatchDb")
            ?? throw new InvalidOperationException("The RentWatchDb connection string is missing.");
    }

    public async Task<List<Listing>> GetListingsAsync()
    {
        var listings = new List<Listing>();

        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = ListingSelect + "\nORDER BY l.posted_at DESC;";
        await using var command = new NpgsqlCommand(sql, connection);
        await using var reader = await command.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            listings.Add(ReadListing(reader));
        }

        return listings;
    }

    public async Task<Listing?> GetListingByIdAsync(int id)
    {
        await using var connection = new NpgsqlConnection(_connectionString);
        await connection.OpenAsync();

        const string sql = ListingSelect + "\nWHERE l.id = @id;";
        await using var command = new NpgsqlCommand(sql, connection);
        command.Parameters.Add("id", NpgsqlDbType.Integer).Value = id;

        await using var reader = await command.ExecuteReaderAsync();

        if (!await reader.ReadAsync())
        {
            return null;
        }

        return ReadListing(reader);
    }

    public async Task CreateListingAsync(SaveListingRequest request)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = """
        INSERT INTO listing
            (provider_id, external_id, address, area, rent, rooms, size_m2, status, url)
        VALUES
            (@providerId, 'manual-' || gen_random_uuid(), @address, @area,
             @rent, @rooms, @sizeM2, @status, @url);
        """;

    await using var command = new NpgsqlCommand(sql, connection);
    AddListingParameters(command, request);
    await command.ExecuteNonQueryAsync();
}

public async Task<bool> UpdateListingAsync(UpdateListingRequest request)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = """
        UPDATE listing
        SET provider_id = @providerId, address = @address, area = @area,
            rent = @rent, rooms = @rooms, size_m2 = @sizeM2,
            status = @status, url = @url
        WHERE id = @id;
        """;

    await using var command = new NpgsqlCommand(sql, connection);
    command.Parameters.Add("id", NpgsqlDbType.Integer).Value = request.Id;
    AddListingParameters(command, request);

    return await command.ExecuteNonQueryAsync() > 0;
}

public async Task<bool> DeleteListingAsync(int id)
{
    await using var connection = new NpgsqlConnection(_connectionString);
    await connection.OpenAsync();

    const string sql = "DELETE FROM listing WHERE id = @id;";
    await using var command = new NpgsqlCommand(sql, connection);
    command.Parameters.Add("id", NpgsqlDbType.Integer).Value = id;

    return await command.ExecuteNonQueryAsync() > 0;
}

private static void AddListingParameters(NpgsqlCommand command, SaveListingRequest request)
{
    command.Parameters.Add("providerId", NpgsqlDbType.Integer).Value = request.ProviderId;
    command.Parameters.Add("address", NpgsqlDbType.Text).Value = request.Address.Trim();
    command.Parameters.Add("area", NpgsqlDbType.Text).Value = request.Area;
    command.Parameters.Add("rent", NpgsqlDbType.Integer).Value = request.Rent;
    command.Parameters.Add("rooms", NpgsqlDbType.Integer).Value = request.Rooms;
    command.Parameters.Add("sizeM2", NpgsqlDbType.Integer).Value =
        (object?)request.SizeM2 ?? DBNull.Value;
    command.Parameters.Add("status", NpgsqlDbType.Text).Value = request.Status;
    command.Parameters.Add("url", NpgsqlDbType.Text).Value =
        (object?)request.Url ?? DBNull.Value;
}
    private static Listing ReadListing(NpgsqlDataReader reader)
    {
        return new Listing(
            reader.GetInt32(0),
            reader.GetInt32(1),
            reader.GetString(2),
            reader.GetString(3),
            reader.GetString(4),
            reader.GetInt32(5),
            reader.GetInt32(6),
            reader.IsDBNull(7) ? null : reader.GetInt32(7),
            reader.GetString(8),
            reader.GetString(9),
            reader.IsDBNull(10) ? null : reader.GetString(10),
            reader.GetDateTime(11));
    }
}