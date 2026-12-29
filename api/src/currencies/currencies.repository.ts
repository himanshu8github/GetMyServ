import { CurrencyEntity } from "./currency.entity.js";

export abstract class CurrenciesRepository {
  abstract findActive(): Promise<CurrencyEntity[]>;
}
