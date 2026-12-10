# RentWatch overview

How the parts of RentWatch fit together. `overview.png` is the same drawing as an image for the report.

```mermaid
flowchart LR
    seed["seed.sql<br/>13 test listings"]
    db[("PostgreSQL<br/>4 tables + 1 view<br/>(Elliott)")]
    api["C#35; Web API<br/>Npgsql<br/>(Niklas)"]
    ui["Angular frontend<br/>(Rose)"]
    user(["Student"])
    future["Future: Kereby scraper<br/>uses save_listing.sql"]

    seed -- "fills" --> db
    api -- "SQL queries" --> db
    ui -- "HTTP requests<br/>GET, POST, PUT, DELETE" --> api
    user -- "uses" --> ui
    future -. "not built" .-> db
```

## The parts

| Part | Job | Owner |
|---|---|---|
| PostgreSQL | Stores users, providers, listings and watch profiles. The `match_candidate` view works out which listings fit which profiles | Elliott |
| C# Web API | Gives the frontend CRUD endpoints for listings and watch profiles, and returns each user's matches | Niklas |
| Angular frontend | Lets students browse listings, create and edit watch profiles, and see their matches | Rose |

Listings come from `seed.sql`. A scraper that reads Kereby's live listings is the natural next step: the database is already prepared for it, with `external_id` on `listing` and the tested `save_listing.sql` query.

See `er-diagram.md` for the database design.
