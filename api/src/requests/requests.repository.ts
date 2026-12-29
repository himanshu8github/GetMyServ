import { CreateRequestDto } from "./create-request.dto.js";
import { RequestCategory } from "./request-category.js";
import { RequestEntity } from "./request.entity.js";

export abstract class RequestsRepository {
  abstract findAll(category?: RequestCategory): Promise<RequestEntity[]>;
  abstract create(input: CreateRequestDto): Promise<RequestEntity>;
}
