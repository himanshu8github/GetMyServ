import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateRequestDto } from "./create-request.dto.js";
import { RequestCategory } from "./request-category.js";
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

  findAll(category?: RequestCategory): Promise<RequestEntity[]> {
    const query = this.repository
      .createQueryBuilder("request")
      .loadRelationCountAndMap("request.quoteCount", "request.quotes")
      .orderBy("request.createdAt", "DESC");

    if (category) {
      query.andWhere("request.category = :category", { category });
    }

    return query.getMany();
  }

  async create(input: CreateRequestDto): Promise<RequestEntity> {
    const request = this.repository.create(input);
    request.quoteCount = 0;
    return this.repository.save(request);
  }
}
