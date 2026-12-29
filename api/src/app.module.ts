import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { QuoteEntity } from "./quotes/quote.entity.js";
import { CurrenciesModule } from "./currencies/currencies.module.js";
import { CurrencyEntity } from "./currencies/currency.entity.js";
import { RequestEntity } from "./requests/request.entity.js";
import { RequestsModule } from "./requests/requests.module.js";
import { AppController } from "./app.controller.js";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "mysql" as const,
        host: config.getOrThrow<string>("DB_HOST"),
        port: Number(config.getOrThrow<string>("DB_PORT")),
        username: config.getOrThrow<string>("DB_USERNAME"),
        password: config.getOrThrow<string>("DB_PASSWORD"),
        database: config.getOrThrow<string>("DB_DATABASE"),
        entities: [RequestEntity, QuoteEntity, CurrencyEntity],
        synchronize: false,
      }),
    }),
    RequestsModule,
    CurrenciesModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
