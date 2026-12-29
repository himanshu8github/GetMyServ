import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { CreateRequestDto } from "./create-request.dto.js";
import { ListRequestsQueryDto } from "./list-requests-query.dto.js";
import { RequestsService } from "./requests.service.js";

@Controller("requests")
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Get()
  findAll(@Query() query: ListRequestsQueryDto) {
    return this.requestsService.findAll(query);
  }

  @Post()
  create(@Body() input: CreateRequestDto) {
    return this.requestsService.create(input);
  }
}
