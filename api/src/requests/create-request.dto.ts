import { Transform, Type } from "class-transformer";
import {
  IsIn,
  IsNumber,
  IsString,
  Length,
  Min,
} from "class-validator";
import { currencyCodes } from "../currencies/currency-code.js";
import { requestCategories } from "./request-category.js";

export class CreateRequestDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @Length(5, 150)
  title!: string;

  @IsIn(requestCategories)
  category!: (typeof requestCategories)[number];

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  budget!: number;

  @Transform(({ value }) =>
    typeof value === "string" ? value.trim().toUpperCase() : value,
  )
  @IsIn(currencyCodes)
  currencyCode!: (typeof currencyCodes)[number];

  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @Length(2, 100)
  city!: string;
}
