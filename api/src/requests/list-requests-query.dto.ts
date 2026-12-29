import { IsIn, IsOptional } from "class-validator";
import { requestCategories } from "./request-category.js";

export class ListRequestsQueryDto {
  @IsOptional()
  @IsIn(requestCategories)
  category?: (typeof requestCategories)[number];
}
