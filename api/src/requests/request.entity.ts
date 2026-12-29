import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { QuoteEntity } from "../quotes/quote.entity.js";
import { RequestCategory } from "./request-category.js";

@Entity({ name: "requests" })
export class RequestEntity {
  @PrimaryGeneratedColumn({ type: "int", unsigned: true })
  id!: number;

  @Column({ type: "varchar", length: 150 })
  title!: string;

  @Column({ type: "varchar", length: 40 })
  category!: RequestCategory;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  budget!: number;

  @Column({ type: "varchar", length: 100 })
  city!: string;

  @CreateDateColumn({ type: "datetime" })
  createdAt!: Date;

  @UpdateDateColumn({ type: "datetime" })
  updatedAt!: Date;

  @OneToMany(() => QuoteEntity, (quote) => quote.request)
  quotes!: QuoteEntity[];

  quoteCount?: number;
}
