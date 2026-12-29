import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RequestEntity } from "./request.entity.js";
import { RequestsController } from "./requests.controller.js";
import { RequestsRepository } from "./requests.repository.js";
import { RequestsService } from "./requests.service.js";
import { TypeOrmRequestsRepository } from "./typeorm-requests.repository.js";

@Module({
  imports: [TypeOrmModule.forFeature([RequestEntity])],
  controllers: [RequestsController],
  providers: [
    RequestsService,
    {
      provide: RequestsRepository,
      useClass: TypeOrmRequestsRepository,
    },
  ],
})
export class RequestsModule {}
