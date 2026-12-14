# Database scripts

This directory contains Oracle SQL scripts for the Agile Story Pointing Application schema, seed data, sequences, and database grants.

## Database technology

- Oracle Database
- Oracle SQL, including Oracle-specific `NUMBER`, `VARCHAR2`, and sequence syntax
- Oracle JDBC connectivity from the Java application

There is no migration framework or automated database bootstrap in this directory. The scripts need to be reviewed and applied to an Oracle schema by someone authorized to manage that schema.

## Directory contents

| Path | Purpose |
| --- | --- |
| `ddl/` | Table creation and subsequent `ALTER TABLE` statements |
| `dml/` | Initial lookup and user data |
| `sequence/` | Sequence creation scripts for generated identifiers |
| `grants/grants.sql` | Privilege grants, intended to be run by a database administrator |
| `users.sql` | Top-level/older user-table script; overlaps with definitions under `ddl/` |

## Schema entities

| Table | Role |
| --- | --- |
| `USERS` | Registered users and administrators |
| `GAME` | Game owner, name, description, velocity, scale, and pointing state |
| `STORY_DETAIL` | Stories associated with a game, including final point |
| `PARTICIPANTS` | People joining a game and their spectator status |
| `STORY_POINT_TRAN` | Participant votes for stories |
| `POINTING_LKP` | Ordered values available for each pointing scale |

Foreign keys connect games to users, stories to games and owners, and vote transactions to games, participants, and stories.

## Pointing scales

`dml/pointing_lookup.sql` includes lookup values for:

- `FIBONACCI`
- `MODIFIED_FIBONACCI`
- `T_SHIRTS`
- `POWER_TWO`

The values are stored with an explicit sequence/order. The lookup data also includes `?` and `Pass` values where applicable.

## Applying scripts

The files are not guaranteed to be a clean, repeatable migration sequence. Some definitions contain incremental `ALTER TABLE` operations, legacy variants, or statements that may conflict when run on a newly created schema. In particular, `users.sql` at the root and `ddl/users.sql` overlap; do not blindly execute both. Review the SQL against the target Oracle version and schema, then apply the required definitions in dependency order:

1. Create the user and lookup tables.
2. Create participants.
3. Create games after the user table exists.
4. Create stories after games and lookup values exist.
5. Create vote transactions after games, stories, and participants exist.
6. Create the sequences required by the application and insert lookup seed data.

Seed/admin records are present in the SQL files. Review them before use and do not assume that the sample data is suitable for production.

`grants/grants.sql` contains broad privileges. It is an administrator-level script, not a required application startup command; prefer narrowly scoped grants for a real deployment.

## Identifier sequences

Sequence scripts are under `sequence/` and use Oracle `CREATE SEQUENCE` statements. Review the sequence names and starting values against the application code and existing data before creating them, especially when migrating or re-running setup.

## Backend connection

The Spring Boot service uses the Oracle JDBC driver. Configure the connection with `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD`; do not store real credentials in this directory or commit them to source control. See the repository [README](../README.md) and [Java backend README](../java/README.md) for local application setup.
