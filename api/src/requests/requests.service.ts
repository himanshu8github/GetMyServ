import { Injectable } from "@nestjs/common";
import { CreateRequestDto } from "./create-request.dto.js";
import { ListRequestsQueryDto } from "./list-requests-query.dto.js";
import { RequestsRepository } from "./requests.repository.js";

@Injectable()
export class RequestsService {
  constructor(private readonly requestsRepository: RequestsRepository) {}

  findAll(query: ListRequestsQueryDto) {
    return this.requestsRepository.findAll(query.category);
  }

  create(input: CreateRequestDto) {
    return this.requestsRepository.create(input);
  }
}
