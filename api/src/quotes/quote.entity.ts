import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { RequestEntity } from "../requests/request.entity.js";

@Entity({ name: "quotes" })
export class QuoteEntity {
  @PrimaryGeneratedColumn({ type: "int", unsigned: true })
  id!: number;

  @Column({ type: "varchar", length: 120 })
  providerName!: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  amount!: string;

  @Column({ type: "text", nullable: true })
  message!: string | null;

  @CreateDateColumn({ type: "datetime" })
  createdAt!: Date;

  @ManyToOne(() => RequestEntity, (request) => request.quotes, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "requestId" })
  request!: RequestEntity;
}
