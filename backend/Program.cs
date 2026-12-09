using Npgsql;
using RentWatch.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddControllers();
builder.Services.AddScoped<ProviderRepository>();
builder.Services.AddScoped<AppUserRepository>();
builder.Services.AddScoped<WatchProfileRepository>();
builder.Services.AddScoped<MatchRepository>();
builder.Services.AddScoped<ListingRepository>();

// Let the Angular dev server (ng serve) call this API from the browser.
builder.Services.AddCors(options =>
    options.AddPolicy("Angular", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();

    app.MapGet("/", async (IConfiguration configuration) =>
{
    var connectionString = configuration.GetConnectionString("RentWatchDb")
        ?? throw new InvalidOperationException("RentWatchDb is missing from configuration.");

    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync();

    await using var command = new NpgsqlCommand("SELECT 1", connection);
    var result = await command.ExecuteScalarAsync();

    return Results.Ok(new { status = "connected", result });
});
}

app.UseCors("Angular");
app.UseHttpsRedirection();
app.MapControllers();
app.Run();


