import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CurrenciesController } from "./currencies.controller.js";
import { CurrencyEntity } from "./currency.entity.js";
import { CurrenciesRepository } from "./currencies.repository.js";
import { CurrenciesService } from "./currencies.service.js";
import { TypeOrmCurrenciesRepository } from "./typeorm-currencies.repository.js";

@Module({
  imports: [TypeOrmModule.forFeature([CurrencyEntity])],
  controllers: [CurrenciesController],
  providers: [
    CurrenciesService,
    {
      provide: CurrenciesRepository,
      useClass: TypeOrmCurrenciesRepository,
    },
  ],
  exports: [CurrenciesService],
})
export class CurrenciesModule {}
