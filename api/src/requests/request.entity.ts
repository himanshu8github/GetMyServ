import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type ValueTransformer,
} from "typeorm";
import { QuoteEntity } from "../quotes/quote.entity.js";
import type { CurrencyCode } from "../currencies/currency-code.js";
import type { RequestCategory } from "./request-category.js";

const decimalNumberTransformer: ValueTransformer = {
  to(value: number) {
    return value;
  },
  from(value: number | string) {
    return Number(value);
  },
};

@Entity({ name: "requests" })
export class RequestEntity {
  @PrimaryGeneratedColumn({ type: "int", unsigned: true })
  id!: number;

  @Column({ type: "varchar", length: 150 })
  title!: string;

  @Column({ type: "varchar", length: 40 })
  category!: RequestCategory;

  @Column({
    type: "decimal",
    precision: 10,
    scale: 2,
    transformer: decimalNumberTransformer,
  })
  budget!: number;

  @Column({ type: "varchar", length: 100 })
  city!: string;

  @Column({ type: "char", length: 3, default: "AED" })
  currencyCode!: CurrencyCode;

  @CreateDateColumn({ type: "datetime" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "datetime" })
  updatedAt!: Date;

  @OneToMany(() => QuoteEntity, (quote) => quote.request)
  quotes!: QuoteEntity[];

  quoteCount?: number;
}
