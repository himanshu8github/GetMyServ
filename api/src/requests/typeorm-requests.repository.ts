import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateRequestDto } from "./create-request.dto.js";
import { QuoteEntity } from "../quotes/quote.entity.js";
import type { RequestCategory } from "./request-category.js";
import { RequestEntity } from "./request.entity.js";
import { RequestsRepository } from "./requests.repository.js";

@Injectable()
export class TypeOrmRequestsRepository extends RequestsRepository {
  constructor(
    @InjectRepository(RequestEntity)
    private readonly repository: Repository<RequestEntity>,
  ) {
    super();
  }

  async findAll(category?: RequestCategory): Promise<RequestEntity[]> {
    const query = this.repository
      .createQueryBuilder("request")
      .addSelect(
        (subquery) =>
          subquery
            .select("COUNT(quote.id)")
            .from(QuoteEntity, "quote")
            .where("quote.requestId = request.id"),
        "quoteCount",
      )
      .orderBy("request.createdAt", "DESC");

    if (category) {
      query.andWhere("request.category = :category", { category });
    }

    const { entities, raw } = await query.getRawAndEntities<{
      quoteCount: number | string;
    }>();

    return entities.map((request, index) => {
      request.quoteCount = Number(raw[index].quoteCount);
      return request;
    });
  }

  async create(input: CreateRequestDto): Promise<RequestEntity> {
    const request = this.repository.create(input);
    request.quoteCount = 0;
    return this.repository.save(request);
  }
}
