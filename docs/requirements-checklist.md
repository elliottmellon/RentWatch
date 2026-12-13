# Requirements checklist

Every requirement from the Project and Exam Guide, and what in RentWatch covers it. Tick a box when it is built and merged to `main`.

## Database (PostgreSQL)

| Done | Requirement | Covered by | Owner |
|---|---|---|---|
| ✅ | Schema with several related tables | `app_user`, `provider`, `listing`, `watch_profile` | Elliott |
| ✅ | Primary keys and foreign keys | Every table has an `id` key; `listing` and `watch_profile` link to `provider` and `app_user` | Elliott |
| ✅ | At least 10 test records | `seed.sql`: 22 rows, including 13 listings | Elliott |

## Backend (C# Web API)

| Done | Requirement | Covered by | Owner |
|---|---|---|---|
| ✅ | CRUD for at least two entities | `ListingController` and `WatchProfileController` | Niklas |
| ✅ | Correct use of GET, POST, PUT, DELETE | Endpoints in `api-contract.md` | Niklas |
| ✅ | Bad data answers `400`, not a crash | Validation attributes, area check, `PostgresException` caught | Niklas |

## Frontend (Angular)

| Done | Requirement | Covered by | Owner |
|---|---|---|---|
| ✅ | At least four components | `listing-list`, `listing-detail`, `watch-profile-list`, `watch-profile-form`, `match-list` | Rose |
| ✅ | Services that call the backend | `ListingService`, `WatchProfileService`, `MatchService`, `ProviderService` | Rose |
| ✅ | A form with two-way data binding | `watch-profile-form` (`[(ngModel)]` on area, provider, max rent, min rooms) | Rose |
| ✅ | Basic validation on form fields | Max rent above 0, rooms 1 to 6, area and provider required; Save disabled until valid | Rose |

## Future work (not part of the submission)

| Done | Item | Covered by | Owner |
|---|---|---|---|
| ✅ | Save query that inserts new and updates known listings, ready for a scraper | `database/save_listing.sql` | Elliott |
| ☐ | Scraper that reads Kereby's live listings | Not built: listings come from `seed.sql` | |

## Report (max 10 pages + 5-page appendix)

| Done | Requirement | Owner |
|---|---|---|
| ☐ | Abstract, max 150 words | All |
| ☐ | Introduction: the idea | All |
| ☐ | Design choices: database | Elliott |
| ☐ | Design choices: backend | Rose and Niklas |
| ☐ | Design choices: frontend | Rose and Niklas |
| ☐ | Project management | All |
| ☐ | Testing | All |
| ☐ | At least one code snippet we are proud of, and why | All |
| ☐ | Appendix: screenshots, E-R diagram | All |

## Submission and exam

| Done | Requirement |
|---|---|
| ☐ | Zip of all code, including `schema.sql` and `seed.sql` |
| ☐ | Zip has no `node_modules`, `bin`, `obj` or other large folders (aim for 5 to 15 MB) |
| ☐ | Each of us can run the app on our own laptop and demo it |
| ☐ | Each of us can explain every part, not only our own: the oral exam is individual |
