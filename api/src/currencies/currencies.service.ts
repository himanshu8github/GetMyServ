import { Injectable } from "@nestjs/common";
import { CurrenciesRepository } from "./currencies.repository.js";

@Injectable()
export class CurrenciesService {
  constructor(private readonly currenciesRepository: CurrenciesRepository) {}

  findAll() {
    return this.currenciesRepository.findActive();
  }
}
