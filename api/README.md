# Request a Quote API

The API is built with NestJS, TypeScript, TypeORM, and MySQL. Requests and quotes are separate tables. The request list includes a `quoteCount` relation count.

## Setup

From `api`, install dependencies and configure the database:

```powershell
npm install
Copy-Item .env.example .env
mysql -h 127.0.0.1 -P 3306 -u root -e "CREATE DATABASE IF NOT EXISTS mini_blinkit"
npm run migration:run
npm run start:dev
```

If `api/.env` already exists, keep it and confirm its database values instead of copying over it. The API listens on port 3001 by default and allows the UI origin at `http://localhost:3000`.

## Endpoints

- `GET /health` checks that the API is responding.
- `GET /requests` lists requests and includes each request's `quoteCount`.
- `GET /requests?category=Events` filters the list by category.
- `POST /requests` creates a request.

Example request body:

```json
{
  "title": "Deep clean for a 2-bedroom apartment",
  "category": "Home services",
  "budget": 650,
  "city": "Dubai Marina"
}
```

The API validates request fields and returns a `400` response with validation messages for invalid input.

## Migrations and checks

Create a migration after changing entities:

```powershell
npm run migration:generate -- src/database/migrations/DescribeYourChange
```

Apply or roll back migrations:

```powershell
npm run migration:run
npm run migration:revert
```

Run the unit tests, linter, and production build:

```powershell
npm test
npm run lint
npm run build
```
