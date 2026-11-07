# Library catalog data layer

This starter scaffolds a minimal NestJS API and Prisma data layer for a library catalog using PostgreSQL. It includes users and roles, genres, books, and an optional review relationship. The app entry point is `api/src/main.ts`; `PrismaModule` provides `PrismaService` throughout the Nest application.

## Requirements

- Node.js version supported by Prisma ORM 7
- pnpm
- A hosted PostgreSQL database, for example a Neon project

## Configure and run

Run the commands below from the repository root:

```bash
pnpm install
```

Copy `api/.env.example` to `api/.env` and set `DATABASE_URL` to your PostgreSQL connection string. The example is configured for a local PostgreSQL server; for a hosted database, use the connection string provided by your host. Keep `api/.env` private and out of Git.

Generate Prisma Client and create/apply the development migration:

```bash
pnpm db:generate
pnpm db:migrate --name catalog
```

The migration command is included for you to run against your hosted PostgreSQL database. It has not been run as part of this scaffold. After the migration succeeds, seed the catalog and start the NestJS API:

```bash
pnpm db:seed
pnpm start:dev
```

The API listens on port `3000` by default. Set `PORT` in `api/.env` to change it.

Seed the database with four genres and sixteen books:

```bash
pnpm db:seed
```

The seed script uses `upsert`, so it can be run repeatedly without duplicating the genre or book rows. It uses deterministic placeholder ISBN values for this sample catalog; replace them with real ISBNs before using the data in a real library.

The Prisma Client generator writes generated code to `api/src/generated/prisma`; that folder is build output and should not be committed. Commit migration files created under `api/prisma/migrations/`.

## Schema Decisions

`Book` references `Genre` through the required `genreId` foreign key and Prisma relation. A genre is shared data: many books can belong to one genre, and storing it once avoids repeating names across book rows. The relation lets PostgreSQL enforce referential integrity, and the `Genre.books` collection makes the reverse relationship available in Prisma queries. `onDelete: Restrict` prevents deleting a genre while books still use it; reassign those books first.

`User.role` is a `Role` enum with `PATRON` as the default and `LIBRARIAN` for catalog staff. `Review` is the optional stretch relation: each review belongs to one book and one user, ratings are represented as integers, and the compound unique constraint allows at most one review per user per book.

One difference from a document database is that related genres are modeled as normalized rows joined by a foreign key, rather than embedding a genre object in every book document. This reduces duplicated genre data and gives PostgreSQL explicit referential integrity.

## Hosted database migration note

This workspace does not contain your database credentials, so add the connection string and run the migration and seed commands yourself. Prisma ORM 7 uses the datasource URL in `prisma.config.ts`, requires a generated output path, and uses a PostgreSQL driver adapter for Prisma Client. See the official [Prisma schema and Client generation docs](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/generating-prisma-client), [Prisma PostgreSQL connector](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/postgresql), and [seeding guide](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding).
