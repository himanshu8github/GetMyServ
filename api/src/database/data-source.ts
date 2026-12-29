import "dotenv/config";
import { DataSource } from "typeorm";
import { QuoteEntity } from "../quotes/quote.entity.js";
import { CurrencyEntity } from "../currencies/currency.entity.js";
import { RequestEntity } from "../requests/request.entity.js";
import { CreateRequestAndQuoteTables20261229102800 } from "./migrations/20261229102800-create-request-and-quote-tables.js";

function requiredEnvironmentValue(name: string): string {
  const value = process.env[name];
  if (value === undefined) {
    throw new Error(`Missing ${name}. Set it in api/.env before running migrations.`);
  }
  return value;
}

export default new DataSource({
  type: "mysql",
  host: requiredEnvironmentValue("DB_HOST"),
  port: Number(requiredEnvironmentValue("DB_PORT")),
  username: requiredEnvironmentValue("DB_USERNAME"),
  password: requiredEnvironmentValue("DB_PASSWORD"),
  database: requiredEnvironmentValue("DB_DATABASE"),
  entities: [RequestEntity, QuoteEntity, CurrencyEntity],
  migrations: [CreateRequestAndQuoteTables20261229102800],
  synchronize: false,
});
