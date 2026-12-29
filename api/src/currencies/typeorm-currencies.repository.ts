import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CurrencyEntity } from "./currency.entity.js";
import { CurrenciesRepository } from "./currencies.repository.js";

@Injectable()
export class TypeOrmCurrenciesRepository extends CurrenciesRepository {
  constructor(
    @InjectRepository(CurrencyEntity)
    private readonly repository: Repository<CurrencyEntity>,
  ) {
    super();
  }

  findActive(): Promise<CurrencyEntity[]> {
    return this.repository.find({
      where: { isActive: true },
      order: { code: "ASC" },
    });
  }
}
