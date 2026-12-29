# Request a Quote API

The API is built with NestJS, TypeScript, TypeORM, and MySQL. Requests and quotes are separate tables. The request list includes a `quoteCount` relation count.

## Setup

From `api`, install dependencies and configure the database:

```powershell
npm install
Copy-Item .env.example .env
mysql -h 127.0.0.1 -P 3306 -u root -e "CREATE DATABASE IF NOT EXISTS homi"
npm run migration:run
npm run start:dev
```

If `api/.env` already exists, keep it and confirm its database values instead of copying over it. The API listens on port 3001 by default and allows the UI origin at `http://localhost:3000`.

The configured database is `homi`. `api/.env.example` contains local development settings; set `DB_PASSWORD` in your ignored `api/.env` if your MySQL user requires one.

## Endpoints

- `GET /health` checks that the API is responding.
- `GET /requests` lists requests and includes each request's `quoteCount`.
- `GET /requests?category=Events` filters the list by category.
- `POST /requests` creates a request.
- `GET /currencies` lists active currency options from MySQL.

Example request body:

```json
{
  "title": "Deep clean for a 2-bedroom apartment",
  "category": "Home services",
  "budget": 650,
  "currencyCode": "AED",
  "city": "Dubai Marina"
}
```

The API validates request fields and returns a `400` response with validation messages for invalid input.

After applying the initial migrations, run [`sql/currency-setup.sql`](./sql/currency-setup.sql) once in MySQL Workbench. It creates and seeds the `currencies` table and adds the `currencyCode` column and foreign key to `requests`.

## Migrations and checks

Generate a migration after changing entities. The script uses `UpdateSchema` as the output name:

```powershell
npm run migration:generate
```

Apply or roll back migrations:

```powershell
npm run migration:run
npm run migration:revert
```

To insert sample requests and quotes into `homi`, run [`sql/sample-data.sql`](./sql/sample-data.sql) once after applying the migration.

Run the unit tests, linter, and production build:

```powershell
npm test
npm run lint
npm run build
```
